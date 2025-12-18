import { MongoClient, ObjectId } from 'mongodb';

let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }

  // Verificar que la variable de entorno existe
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno');
  }

  const client = await MongoClient.connect(process.env.MONGODB_URI);

  cachedClient = client;
  return client;
}

export const handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'PUT, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'PUT') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { id, ...actualizaciones } = data;

    if (!id) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'ID de reserva requerido' }),
      };
    }

    // Validar ObjectId
    if (!ObjectId.isValid(id)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'ID de reserva inválido' }),
      };
    }

    // Conectar a MongoDB
    const client = await connectToDatabase();
    const db = client.db('amanoryd');
    const reservas = db.collection('reservas');

    // Verificar que la reserva existe
    const reservaExistente = await reservas.findOne({ _id: new ObjectId(id) });

    if (!reservaExistente) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Reserva no encontrada' }),
      };
    }

    // Si se está cambiando fecha u hora, verificar disponibilidad
    if ((actualizaciones.fecha && actualizaciones.fecha !== reservaExistente.fecha) ||
        (actualizaciones.hora && actualizaciones.hora !== reservaExistente.hora)) {
      
      const nuevaFecha = actualizaciones.fecha || reservaExistente.fecha;
      const nuevaHora = actualizaciones.hora || reservaExistente.hora;

      const conflicto = await reservas.findOne({
        _id: { $ne: new ObjectId(id) },
        fecha: nuevaFecha,
        hora: nuevaHora,
        estado: { $ne: 'cancelada' }
      });

      if (conflicto) {
        return {
          statusCode: 409,
          headers,
          body: JSON.stringify({ error: 'El nuevo horario ya está reservado' }),
        };
      }
    }

    // Preparar actualización
    const datosActualizacion = {
      ...actualizaciones,
      fechaModificacion: new Date().toISOString()
    };

    // No permitir actualizar ciertos campos
    delete datosActualizacion.id;
    delete datosActualizacion._id;
    delete datosActualizacion.fechaCreacion;

    // Actualizar reserva
    // Actualizar reserva
    const reservaActualizada = await reservas.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: datosActualizacion },
      { returnDocument: 'after' }
    );

    if (!reservaActualizada) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Reserva no encontrada' }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: 'Reserva actualizada exitosamente',
        reserva: {
          id: reservaActualizada._id.toString(),
          ...reservaActualizada
        }
      }),
    };

  } catch (error) {
    console.error('Error al actualizar reserva:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error al actualizar la reserva',
        details: error.message
      }),
    };
  }
};

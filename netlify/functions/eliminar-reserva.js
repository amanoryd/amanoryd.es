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
    'Access-Control-Allow-Methods': 'DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'DELETE') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  try {
    const params = event.queryStringParameters || {};
    const id = params.id;
    const permanente = params.permanente === 'true';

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

    if (permanente) {
      // Eliminar permanentemente (solo para admin)
      const resultado = await reservas.deleteOne({ _id: new ObjectId(id) });

      if (resultado.deletedCount === 0) {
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
          message: 'Reserva eliminada permanentemente'
        }),
      };

    } else {
      // Cancelar (cambiar estado)
      // Cancelar (cambiar estado)
      const reservaCancelada = await reservas.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { 
          $set: { 
            estado: 'cancelada',
            fechaModificacion: new Date().toISOString()
          }
        },
        { returnDocument: 'after' }
      );

      if (!reservaCancelada) {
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
          message: 'Reserva cancelada exitosamente',
          reserva: {
            id: reservaCancelada._id.toString(),
            ...reservaCancelada
          }
        }),
      };
    }

  } catch (error) {
    console.error('Error al eliminar/cancelar reserva:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error al procesar la solicitud',
        details: error.message
      }),
    };
  }
};

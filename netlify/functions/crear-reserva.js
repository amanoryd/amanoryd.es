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
  // Configurar CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Manejar preflight request
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  try {
    const data = JSON.parse(event.body);
    
    // Validar datos requeridos
    const { nombre, email, telefono, fecha, hora, servicio, notas } = data;
    
    if (!nombre || !email || !telefono || !fecha || !hora || !servicio) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Faltan datos requeridos' }),
      };
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Email inválido' }),
      };
    }

    // Validar formato de fecha
    const fechaReserva = new Date(fecha);
    if (isNaN(fechaReserva.getTime())) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Fecha inválida' }),
      };
    }

    // Verificar que la fecha no sea en el pasado
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (fechaReserva < hoy) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'No se pueden crear reservas en el pasado' }),
      };
    }

    // Conectar a MongoDB
    const client = await connectToDatabase();
    const db = client.db('amanoryd');
    const reservas = db.collection('reservas');

    // Verificar disponibilidad
    const reservaExistente = await reservas.findOne({
      fecha: fecha,
      hora: hora,
      estado: { $ne: 'cancelada' }
    });

    if (reservaExistente) {
      return {
        statusCode: 409,
        headers,
        body: JSON.stringify({ error: 'El horario ya está reservado' }),
      };
    }

    // Crear la reserva
    const nuevaReserva = {
      nombre,
      email,
      telefono,
      fecha,
      hora,
      servicio,
      notas: notas || '',
      estado: 'pendiente', // pendiente, confirmada, cancelada, completada
      fechaCreacion: new Date().toISOString(),
      fechaModificacion: new Date().toISOString(),
    };

    const resultado = await reservas.insertOne(nuevaReserva);

    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({
        success: true,
        message: 'Reserva creada exitosamente',
        reserva: {
          id: resultado.insertedId,
          ...nuevaReserva
        }
      }),
    };

  } catch (error) {
    console.error('Error al crear reserva:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error al procesar la reserva',
        details: error.message
      }),
    };
  }
};
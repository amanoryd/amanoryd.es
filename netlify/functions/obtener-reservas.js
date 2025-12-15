import { MongoClient } from 'mongodb';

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
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  try {
    const params = event.queryStringParameters || {};
    
    // Conectar a MongoDB
    const client = await connectToDatabase();
    const db = client.db('amanoryd');
    const reservas = db.collection('reservas');

    // Construir filtro de búsqueda
    let filtro = {};

    // Filtrar por fecha
    if (params.fecha) {
      filtro.fecha = params.fecha;
    }

    // Filtrar por rango de fechas
    if (params.fechaInicio && params.fechaFin) {
      filtro.fecha = {
        $gte: params.fechaInicio,
        $lte: params.fechaFin
      };
    }

    // Filtrar por estado
    if (params.estado) {
      filtro.estado = params.estado;
    }

    // Filtrar por email (para que el cliente vea sus reservas)
    if (params.email) {
      filtro.email = params.email;
    }

    // Obtener reservas
    const resultados = await reservas
      .find(filtro)
      .sort({ fecha: 1, hora: 1 })
      .toArray();

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        count: resultados.length,
        reservas: resultados.map(r => ({
          id: r._id.toString(),
          nombre: r.nombre,
          email: r.email,
          telefono: r.telefono,
          fecha: r.fecha,
          hora: r.hora,
          servicio: r.servicio,
          notas: r.notas,
          estado: r.estado,
          fechaCreacion: r.fechaCreacion
        }))
      }),
    };

  } catch (error) {
    console.error('Error al obtener reservas:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error al obtener reservas',
        details: error.message
      }),
    };
  }
};
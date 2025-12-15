const { MongoClient } = require('mongodb');

let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
  // Si ya tenemos conexión, reutilizarla
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Verificar que existe MONGODB_URI
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI no está configurado en las variables de entorno');
  }

  try {
    // Crear nueva conexión
    const client = await MongoClient.connect(process.env.MONGODB_URI);
    const db = client.db('amanoryd');

    // Cachear para siguientes requests
    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
    throw new Error(`No se pudo conectar a la base de datos: ${error.message}`);
  }
}

// Generar horarios disponibles
function generarHorarios(inicio = '09:00', fin = '20:00', intervalo = 30) {
  const horarios = [];
  const [horaInicio, minInicio] = inicio.split(':').map(Number);
  const [horaFin, minFin] = fin.split(':').map(Number);
  
  let minutoActual = horaInicio * 60 + minInicio;
  const minutoFinal = horaFin * 60 + minFin;
  
  while (minutoActual <= minutoFinal - intervalo) {
    const horas = Math.floor(minutoActual / 60);
    const minutos = minutoActual % 60;
    const horario = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
    horarios.push(horario);
    minutoActual += intervalo;
  }
  
  return horarios;
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Manejar preflight CORS
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Solo permitir GET
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  try {
    // Obtener parámetros
    const params = event.queryStringParameters || {};
    const fecha = params.fecha;

    console.log('Consultando disponibilidad para fecha:', fecha);

    // Validar fecha
    if (!fecha) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Fecha requerida' }),
      };
    }

    // Validar formato de fecha
    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!fechaRegex.test(fecha)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Formato de fecha inválido. Use YYYY-MM-DD' }),
      };
    }

    // Conectar a MongoDB
    let connection;
    try {
      connection = await connectToDatabase();
    } catch (dbError) {
      console.error('Error de conexión a BD:', dbError);
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ 
          error: 'Error de conexión a la base de datos',
          details: dbError.message 
        }),
      };
    }

    const { db } = connection;
    const reservas = db.collection('reservas');

    // Obtener reservas del día (excluyendo canceladas)
    let reservasDelDia;
    try {
      reservasDelDia = await reservas
        .find({
          fecha: fecha,
          estado: { $ne: 'cancelada' }
        })
        .toArray();
      
      console.log(`Reservas encontradas para ${fecha}:`, reservasDelDia.length);
    } catch (queryError) {
      console.error('Error en query de MongoDB:', queryError);
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ 
          error: 'Error consultando reservas',
          details: queryError.message 
        }),
      };
    }

    // Generar todos los horarios posibles
    const todosLosHorarios = generarHorarios('09:00', '20:00', 30);

    // Filtrar horarios ocupados
    const horariosOcupados = reservasDelDia.map(r => r.hora);
    const horariosDisponibles = todosLosHorarios.filter(
      h => !horariosOcupados.includes(h)
    );

    // Verificar si la fecha es hoy y filtrar horarios pasados
    let horariosFinales = horariosDisponibles;
    
    try {
      const fechaConsulta = new Date(fecha + 'T00:00:00');
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);

      if (fechaConsulta.getTime() === hoy.getTime()) {
        const ahora = new Date();
        const horaActual = ahora.getHours();
        const minutoActual = ahora.getMinutes();
        const minutoActualTotal = horaActual * 60 + minutoActual;

        horariosFinales = horariosDisponibles.filter(horario => {
          const [h, m] = horario.split(':').map(Number);
          const minutoHorario = h * 60 + m;
          return minutoHorario > minutoActualTotal + 60; // 1 hora de anticipación
        });
        
        console.log(`Fecha es hoy. Filtrados ${horariosDisponibles.length - horariosFinales.length} horarios pasados`);
      }
    } catch (dateError) {
      console.error('Error procesando fechas:', dateError);
      // Continuar con horarios disponibles sin filtrar por hora actual
    }

    console.log(`Horarios disponibles finales: ${horariosFinales.length}`);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        fecha: fecha,
        disponibles: horariosFinales.length,
        horarios: horariosFinales,
        ocupados: horariosOcupados
      }),
    };

  } catch (error) {
    // Error general no capturado
    console.error('Error general en obtener-disponibilidad:', error);
    console.error('Stack trace:', error.stack);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error interno del servidor',
        message: error.message,
        // En desarrollo, incluir más detalles
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
      }),
    };
  }
};
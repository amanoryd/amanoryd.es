const { MongoClient } = require('mongodb');

let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }

  const client = await MongoClient.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  cachedClient = client;
  return client;
}

// Generar horarios disponibles
function generarHorarios(inicio = '11:00', fin = '18:00', intervalo = 60) {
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
    const fecha = params.fecha;

    if (!fecha) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Fecha requerida' }),
      };
    }

    // Conectar a MongoDB
    const client = await connectToDatabase();
    const db = client.db('amanoryd');
    const reservas = db.collection('reservas');

    // Obtener reservas confirmadas para la fecha
    const reservasDelDia = await reservas
      .find({
        fecha: fecha,
        estado: { $ne: 'cancelada' }
      })
      .toArray();

    // Generar todos los horarios posibles
    const todosLosHorarios = generarHorarios('11:00', '18:00', 60);

    // Filtrar horarios ocupados
    const horariosOcupados = reservasDelDia.map(r => r.hora);
    const horariosDisponibles = todosLosHorarios.filter(
      h => !horariosOcupados.includes(h)
    );

    // Verificar si la fecha es hoy y filtrar horarios pasados
    const fechaConsulta = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    let horariosFinales = horariosDisponibles;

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
    }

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
    console.error('Error al obtener disponibilidad:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Error al obtener disponibilidad',
        details: error.message
      }),
    };
  }
};

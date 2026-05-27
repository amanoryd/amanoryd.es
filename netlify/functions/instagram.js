exports.handler = async (event) => {
  // Solo permitir solicitudes GET
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Método no permitido' })
    };
  }

  // Obtener el token desde las variables de entorno de Netlify (seguro, no expuesto en frontend)
  const token = process.env.INSTAGRAM_TOKEN;

  if (!token) {
    console.error('Error: INSTAGRAM_TOKEN no configurado en el servidor');
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error de configuración en el servidor' })
    };
  }

  try {
    const limit = event.queryStringParameters?.limit || '9';
    const instagramUrl = `https://graph.instagram.com/me/media?fields=thumbnail_url,media_url,caption,permalink&limit=${limit}&access_token=${token}`;

    // Node 18+ soporta fetch de forma nativa globalmente en Netlify Functions (que corren Node 20 en este repo)
    const response = await fetch(instagramUrl);

    if (!response.ok) {
      console.error(`Instagram API responded with status: ${response.status}`);
      return {
        statusCode: response.status,
        body: JSON.stringify({ message: 'Error al consultar la API de Instagram' })
      };
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=600'
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error('Error en la función de Instagram proxy:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error interno del servidor' })
    };
  }
};

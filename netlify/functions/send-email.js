const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
  console.log('Función send-email iniciada');
  
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Método no permitido' })
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { name, email, phone, message } = data;

    console.log('Datos recibidos:', { name, email, phone });

    // Verificar variables de entorno
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Faltan variables de entorno');
      throw new Error('Variables de entorno no configuradas correctamente');
    }

    console.log('Configurando SMTP con:', {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      user: process.env.SMTP_USER
    });

    // Configurar transporter con authsmtp.securemail.pro
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: true, // true para puerto 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    console.log('Transporter creado, verificando conexión...');

    // Verificar conexión SMTP
    try {
      await transporter.verify();
      console.log('Conexión SMTP verificada exitosamente');
    } catch (verifyError) {
      console.error('Error al verificar SMTP:', verifyError);
      throw verifyError;
    }

    // Correo de confirmación para el cliente
    const mailOptionsCliente = {
      from: '"Amano Reformas y Decoración" <amanoryd@amanoryd.es>',
      to: email,
      subject: 'Hemos recibido tu mensaje - Amano Reformas',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #2c3e50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background-color: #f9f9f9; padding: 30px; border-radius: 0 0 5px 5px; }
            .info-box { background-color: white; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; color: #777; font-size: 12px; padding: 20px; }
            .button { background-color: #3498db; color: white !important; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">¡Gracias por contactarnos!</h1>
            </div>
            <div class="content">
              <p>Hola <strong>${name}</strong>,</p>
              <p>Hemos recibido tu mensaje correctamente y nos pondremos en contacto contigo lo antes posible.</p>
              
              <h3 style="color: #2c3e50; margin-top: 30px;">📋 Resumen de tu consulta:</h3>
              <div class="info-box">
                <p style="margin: 5px 0;"><strong>Nombre:</strong> ${name}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
                <p style="margin: 5px 0;"><strong>Teléfono:</strong> ${phone}</p>
                <p style="margin: 15px 0 5px 0;"><strong>Mensaje:</strong></p>
                <p style="margin: 5px 0; white-space: pre-wrap;">${message}</p>
              </div>
              
              <p>Nuestro horario de atención es de <strong>lunes a viernes, mañanas de 9:00 a 14:00, tardes de 16:00 a 19:00</strong>.</p>
              <p>Responderemos tu consulta en un plazo máximo de 24-48 horas laborables.</p>
              
              <div style="text-align: center;">
                <a href="tel:+34917857716" class="button">📞 Llámanos: +34 917 85 77 16</a>
              </div>
            </div>
            <div class="footer">
              <p style="margin: 5px 0;"><strong>Amano, Reformas y Decoración</strong></p>
              <p style="margin: 5px 0;">Calle Historias de la Radio 3, Portal 4 (Local)</p>
              <p style="margin: 5px 0;">28018 Madrid</p>
              <p style="margin: 5px 0;">Tel: +34 917 85 77 16 | Móvil: +34 603 03 03 16</p>
              <p style="margin: 15px 0 5px 0;"><a href="https://amanoryd.es" style="color: #3498db; text-decoration: none;">www.amanoryd.es</a></p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    // Correo de notificación para ti
    const mailOptionsEmpresa = {
      from: '"Formulario Web" <amanoryd@amanoryd.es>',
      to: 'amanoryd@amanoryd.es',
      replyTo: email, // Permite responder directamente al cliente
      subject: '🔔 Nuevo mensaje de contacto de ' + name,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px;">
            Nuevo mensaje del formulario de contacto
          </h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>👤 Nombre:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>📧 Email:</strong> <a href="mailto:${email}" style="color: #3498db;">${email}</a></p>
            <p style="margin: 10px 0;"><strong>📱 Teléfono:</strong> <a href="tel:${phone}" style="color: #3498db;">${phone}</a></p>
          </div>
          
          <div style="background-color: #fff; border-left: 4px solid #3498db; padding: 15px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>💬 Mensaje:</strong></p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          
          <p style="color: #777; font-size: 12px; text-align: center;">
            Enviado desde www.amanoryd.es<br>
            ${new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}
          </p>
        </div>
      `
    };

    console.log('Enviando correo de confirmación al cliente...');
    const infoCliente = await transporter.sendMail(mailOptionsCliente);
    console.log('✅ Correo enviado al cliente:', infoCliente.messageId);

    console.log('Enviando notificación a la empresa...');
    const infoEmpresa = await transporter.sendMail(mailOptionsEmpresa);
    console.log('✅ Correo enviado a la empresa:', infoEmpresa.messageId);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        message: 'Correos enviados exitosamente',
        success: true
      })
    };

  } catch (error) {
    console.error('❌ Error completo:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        message: 'Error al enviar el correo', 
        error: error.message,
        success: false
      })
    };
  }
};
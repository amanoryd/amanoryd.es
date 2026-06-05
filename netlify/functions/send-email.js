const nodemailer = require('nodemailer');

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 30;
const MAX_MESSAGE_LENGTH = 2000;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function sanitizeInput(input, maxLength, removeNewlines = false) {
  if (typeof input !== 'string') return '';
  let sanitized = input.trim().slice(0, maxLength);
  if (removeNewlines) {
    sanitized = sanitized.replace(/[\r\n]/g, '');
  }
  return sanitized;
}

function validateInput(data) {
  const { name, email, phone, message } = data;

  if (!name || !email || !phone || !message) {
    return { valid: false, error: 'Todos los campos son obligatorios' };
  }

  const sanitizedName = sanitizeInput(name, MAX_NAME_LENGTH, true);
  const sanitizedEmail = sanitizeInput(email, MAX_EMAIL_LENGTH, true);
  const sanitizedPhone = sanitizeInput(phone, MAX_PHONE_LENGTH, true);
  const sanitizedMessage = sanitizeInput(message, MAX_MESSAGE_LENGTH, false);

  if (!sanitizedName) {
    return { valid: false, error: 'El nombre es obligatorio' };
  }

  if (!validateEmail(sanitizedEmail)) {
    return { valid: false, error: 'El email no es válido' };
  }

  if (!sanitizedPhone) {
    return { valid: false, error: 'El teléfono es obligatorio' };
  }

  if (!sanitizedMessage) {
    return { valid: false, error: 'El mensaje es obligatorio' };
  }

  return {
    valid: true,
    data: {
      name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      message: sanitizedMessage
    }
  };
}

async function verifyTurnstile(token) {
  if (!process.env.TURNSTILE_SECRET_KEY) {
    throw new Error('TURNSTILE_SECRET_KEY no configurada');
  }

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: token
    })
  });

  const result = await response.json();
  return result.success === true;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Método no permitido' })
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { token, ...formFields } = data;

    // Verificar Turnstile
    if (!token) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Verificación de seguridad requerida', success: false })
      };
    }

    try {
      const isHuman = await verifyTurnstile(token);
      if (!isHuman) {
        return {
          statusCode: 403,
          body: JSON.stringify({ message: 'Verificación de seguridad fallida', success: false })
        };
      }
    } catch (turnstileError) {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: 'Verificación de seguridad fallida', success: false })
      };
    }

    // Validar y sanitizar inputs
    const validation = validateInput(formFields);
    if (!validation.valid) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: validation.error, success: false })
      };
    }

    const { name, email, phone, message } = validation.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeMessage = escapeHtml(message);

    // Verificar variables de entorno
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      throw new Error('Configuración incompleta');
    }

    // Configurar transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    // Verificar conexión SMTP
    await transporter.verify();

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
              <p>Hola <strong>${safeName}</strong>,</p>
              <p>Hemos recibido tu mensaje correctamente y nos pondremos en contacto contigo lo antes posible.</p>

              <h3 style="color: #2c3e50; margin-top: 30px;">📋 Resumen de tu consulta:</h3>
              <div class="info-box">
                <p style="margin: 5px 0;"><strong>Nombre:</strong> ${safeName}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> ${safeEmail}</p>
                <p style="margin: 5px 0;"><strong>Teléfono:</strong> ${safePhone}</p>
                <p style="margin: 15px 0 5px 0;"><strong>Mensaje:</strong></p>
                <p style="margin: 5px 0; white-space: pre-wrap;">${safeMessage}</p>
              </div>

              <p>Nuestro horario de atención es de <strong>lunes a viernes, mañanas de 9:00 a 14:00, tardes de 16:00 a 19:00</strong>.</p>
              <p>Responderemos tu consulta en un plazo máximo de 24-48 horas laborables.</p>

              <div style="text-align: center;">
                <a href="tel:+34603030316" class="button">📞 Llámanos: +34 603 03 03 16</a>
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

    // Correo de notificación para la empresa
    const mailOptionsEmpresa = {
      from: '"Formulario Web" <amanoryd@amanoryd.es>',
      to: 'amanoryd@amanoryd.es',
      replyTo: email,
      subject: '🔔 Nuevo mensaje de contacto de ' + name,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px;">
            Nuevo mensaje del formulario de contacto
          </h2>

          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>👤 Nombre:</strong> ${safeName}</p>
            <p style="margin: 10px 0;"><strong>📧 Email:</strong> <a href="mailto:${safeEmail}" style="color: #3498db;">${safeEmail}</a></p>
            <p style="margin: 10px 0;"><strong>📱 Teléfono:</strong> <a href="tel:${safePhone}" style="color: #3498db;">${safePhone}</a></p>
          </div>

          <div style="background-color: #fff; border-left: 4px solid #3498db; padding: 15px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>💬 Mensaje:</strong></p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${safeMessage}</p>
          </div>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

          <p style="color: #777; font-size: 12px; text-align: center;">
            Enviado desde www.amanoryd.es<br>
            ${new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptionsCliente);
    await transporter.sendMail(mailOptionsEmpresa);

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
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Error al enviar el correo',
        success: false
      })
    };
  }
};
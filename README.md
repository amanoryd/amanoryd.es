# amanoryd.es

>[!INFO]
>
>React working in Vite (6.4.2) with HMR and some ESLint rules.


Tecnologías utlizadas en este proyecto:

![image](https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white)
![image](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![image](https://img.shields.io/badge/Adobe%20Creative%20Cloud-DA1F26?style=for-the-badge&logo=Adobe%20Creative%20Cloud&logoColor=white)
![image](https://img.shields.io/badge/Adobe%20Illustrator-FF9A00?style=for-the-badge&logo=adobe%20illustrator&logoColor=white)
![image](https://img.shields.io/badge/blender-%23F5792A.svg?style=for-the-badge&logo=blender&logoColor=white)
![image](https://img.shields.io/badge/Font_Awesome-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white)
![image](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![image](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![image](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![image](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![image](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![image](https://img.shields.io/badge/VSCode-0078D4?style=for-the-badge&logo=visual%20studio%20code&logoColor=white)
![image](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![image](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![image](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![image](https://img.shields.io/badge/json-5E5C5C?style=for-the-badge&logo=json&logoColor=white)
![image](https://img.shields.io/badge/eslint-3A33D1?style=for-the-badge&logo=eslint&logoColor=white)
![image](https://img.shields.io/badge/prettier-1A2C34?style=for-the-badge&logo=prettier&logoColor=F7BA3E)
![image](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)
![image](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)
![image](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=WhatsApp&logoColor=white)
![image](https://img.shields.io/badge/Lighthouse-F44B21?style=for-the-badge&logo=Lighthouse&logoColor=white)
![image](https://img.shields.io/badge/windows%20terminal-4D4D4D?style=for-the-badge&logo=windows%20terminal&logoColor=white)
![image](https://img.shields.io/badge/Google_chrome-4285F4?style=for-the-badge&logo=Google-chrome&logoColor=white)
![image](https://img.shields.io/badge/Firefox_Browser-FF7139?style=for-the-badge&logo=Firefox-Browser&logoColor=white)


## Estructura del Proyecto
**Carpetas principales:**
1. `./public` contiene todas las imágenes y videos utilizados en la web.
2. `./src/components` contiene todos los componentes principales y secundarios.
3. `./src/Pages` contiene el enrutado para las diferentes páginas.

En la carpeta "./src/components/" se encuentran los componentes principales del sitio web *amanoryd.es*
y la carpeta "./src/Pages" contiene las diferentes páginas enrutadas a traves de React-router-dom v6.24.0


## Dependencias
#### Íconos
* fortawesome/fontawesome-free: ^6.5.2
* fortawesome/free-brands-svg-icons: ^6.5.2
* fortawesome/react-fontawesome: ^0.2.2
* react-icons: ^5.2.1

#### Galería de Imágenes
* photoswipe: ^5.4.4

#### Consentimiento de uso de Cookies
* react-cookie-consent: ^10.0.1

#### Contador y disparador del scroll, utilizado en el componente `<Stats />`
* react-countup: ^6.5.3
* react-scroll-trigger: ^0.6.14

#### Detección de tamaño de pantalla y orientación
* react-device-detect: ^2.2.3

#### Enrutamiento para el uso de diferentes páginas
* react-router-dom: ^6.24.0


## Entorno de Desarrollo

> [!NOTE]
>
> Este proyecto utiliza **pnpm** como gestor de paquetes por motivos de seguridad. pnpm ofrece aislamiento estricto de dependencias y control de scripts de build.

#### Instalación de dependencias
```bash
pnpm install
```

#### Servidor de desarrollo
```bash
pnpm dev
```

#### Build de producción
```bash
pnpm build
```


## Uso de Componentes
Esta web está formada por componentes independientes, que en conjunto dan forma a la web, son componentes reutilizables, como por ejemplo se muestra el uso de los componentes que forman la página del **Blog**:
>`<Nav />` contiene **Logo** y **Menú de navegación**
>
>`<BlogPage />` contiene toda la información del **Blog**
>
>`<Footer />` contiene el pié de página


## Rutas y Navegación
El enrutamiento de las páginas está definido en el archivo `index.jsx`, a traves del uso de los Hooks `{ createBrowserRouter, RouterProvider }` de la dependencia `react-router-dom`.

Los enlaces a las diferentes páginas funcionan a traves del hook `Link` contenidos en el `Nav` y `Footer`
>Ejemplo:
>
>`<Link to="/">Inicio</Link>` para ir al menú inicio

El uso de `Link` en el `Footer` lleva asociado una función para ejecutar un desplazamiento (scroll) con smooth al top de la web.


## Recursos Externos
Se utilizan APIs externas para obtener información actualizada en tiempo real (Reseñas de Google Maps e Instagram).

### Reseñas de Google Maps
- La llamada se realiza a través de la importación de `useFetch.js` enviando como parámetro la URL del servidor proxy-backend alojado en **Google Cloud**: `https://proxy-server-a72q3zhwqq-no.a.run.app/` y el ID del negocio (`placeId=ChIJ672_FNElQg0RgJGNkyozTQY`).
- >[!IMPORTANT]
  > El servidor `https://proxy-server-a72q3zhwqq-no.a.run.app/` es un proxy-backend en Google Cloud que permite el uso de CORS y restringe las peticiones únicamente desde el origen **https://amanoryd.es** (usando Express, CORS y Axios). Este servidor es administrado por [@oliverosd81](https://github.com/oliverosd81).

### Feed de Instagram (Proxy Seguro)
- Con el fin de evitar exponer el token de acceso de Instagram al navegador de los usuarios (vulnerabilidad SEC-01 mitigada), el feed de Instagram se consulta a través de una Netlify Function dedicada ubicada en `./netlify/functions/instagram.js`.
- El frontend realiza una petición interna a `/.netlify/functions/instagram?limit=9` sin enviar ninguna credencial.
- La Netlify Function consulta la API oficial de Instagram del lado del servidor de forma segura mediante la variable de entorno `INSTAGRAM_TOKEN` y cuenta con un sistema de caché de 10 minutos (`Cache-Control: public, max-age=600`) para reducir la carga hacia la API de Instagram.

>[!IMPORTANT]
>Las claves y tokens de API de estos servicios están almacenados de forma segura como variables de entorno en **Netlify** y **Google Cloud** y no se exponen al cliente final.

## Sistema de Notificaciones por Email

El sitio web cuenta con un sistema automatizado de envío de correos electrónicos que confirma al usuario la recepción exitosa de su consulta cuando deja un comentario en la sección de "Contáctanos".

### Implementación Técnica

**Netlify Functions:** Se utiliza una serverless function alojada en Netlify para manejar el envío de correos electrónicos de manera segura y escalable.

**Archivo principal:** `./netlify/functions/send-email.js` contiene la lógica de validación, sanitización estricta (mitigación de inyecciones CRLF en cabeceras) y envío de correos utilizando Nodemailer.

**Variables de entorno:** Los parámetros de configuración del correo electrónico (credenciales SMTP, clave de aplicación, etc.) están almacenados de forma segura en las variables de entorno de Netlify.

### Flujo de funcionamiento:

1. El usuario completa el formulario de contacto y envía su consulta
2. El frontend realiza una petición a la Netlify Function
3. La función `send-email.js` procesa la solicitud y envía un correo de confirmación al usuario utilizando Nodemailer
4. El usuario recibe una confirmación automática de que su mensaje ha sido recibido exitosamente

Este sistema mejora la experiencia del usuario al proporcionar retroalimentación inmediata y profesional sobre el estado de su consulta.

## Licencia

Este proyecto es de propiedad privada y está protegido por derechos de autor. No se concede ningún derecho de uso, modificación o distribución a terceros sin el permiso explícito del propietario.

Todos los derechos reservados. El uso no autorizado está estrictamente prohibido.
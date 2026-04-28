import React from "react";
import Nav from "../components/nav/Nav";
import Footer from "../components/footer/Footer";

import "./styles/PrivacyPolicy.css";

const Terms = () => {
  return (
    <>
      <Nav />
      <section className="privacyPolicy" style={{ margin: "200px 10%" }}>
        <h1>TERMINOS Y CONDICIONES DE USO</h1>

        <p>Última actualización: abril de 2026</p>

        <h2>1. INFORMACIÓN GENERAL</h2>
        <p>
          En cumplimiento con el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad 
          de la Información y Comercio Electrónico (LSSICE), se informa que el presente sitio web 
          https://amanoryd.es es titularidad de:
        </p>
        <ul>
          <li>Razón social: Inversiones Patrimoniales TRESMU, S.L.</li>
          <li>Nombre comercial: Amano Reformas y Decoración</li>
          <li>Domicilio social: Madrid, España</li>
          <li>Sitio web: https://amanoryd.es</li>          
        </ul>

        <br /><h2>2. OBJETO Y ÁMBITO DE APLICACIÓN</h2>
        <p>
          Las presentes condiciones regulan el acceso y uso del sitio web https://amanoryd.es (en adelante, 
          "el Sitio Web"), así como la contratación de los servicios de reformas y decoración ofrecidos 
          por Amano Reformas y Decoración.<br />
          El acceso y uso del Sitio Web implica la aceptación plena y sin reservas de las presentes 
          condiciones. Si no estás de acuerdo con ellas, te rogamos que abandones el Sitio Web.
        </p>

        <br /><h2>3. ACCESO Y USO DEL SITIO WEB</h2>
        <p>
          El usuario se compromete a hacer un uso adecuado y lícito del Sitio Web, y en particular, a no:
        </p>
        <ul>
          <li>Utilizar el Sitio Web con fines ilícitos, fraudulentos o contrarios a la buena fe.</li>
          <li>Difundir contenidos o propaganda de carácter racista, xenófobo, pornográfico o que atente contra los derechos humanos.</li>
          <li>Introducir o difundir virus informáticos o cualquier otro sistema físico o lógico que pueda dañar los sistemas de Amano Reformas y Decoración o de terceros.</li>
          <li>Suplantar la identidad de otros usuarios o del propio equipo de Amano Reformas y Decoración.</li>
        </ul>

        <br /><h2>4. SERVICIOS OFRECIDOS</h2>
        <p>
          A través del Sitio Web, Amano Reformas y Decoración ofrece información sobre sus servicios 
          profesionales de reformas y decoración, incluyendo, entre otros: reformas integrales, 
          reformas parciales, interiorismo y decoración de espacios residenciales y comerciales en 
          Madrid y alrededores.<br /><br />
          La información publicada en el Sitio Web tiene carácter meramente informativo. La contratación 
          efectiva de servicios se formalizará mediante presupuesto escrito y aceptación expresa por 
          ambas partes.
        </p>

        <br /><h2>5. FORMULARIO DE CONTACTO</h2>
        <p>
          El Sitio Web dispone de un formulario de contacto mediante el cual los usuarios pueden realizar 
          consultas o solicitar información sobre los servicios. El usuario garantiza que los datos 
          facilitados son verídicos, exactos y completos.<br /><br />
          El envío del formulario no supone la formalización de ningún contrato de prestación de servicios, 
          sino únicamente el inicio de una comunicación comercial.<br /><br />
          El tratamiento de los datos personales facilitados a través del formulario se rige por la Política 
          de Privacidad del Sitio Web, conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 
          (LOPDGDD).
        </p>

        <br /><h2>6. PROPIEDAD INTELECTUAL E INDUSTRIAL</h2>
        <p>
          Todos los contenidos del Sitio Web (textos, imágenes, fotografías, diseños, logotipos, etc.) son 
          propiedad de Inversiones Patrimoniales TRESMU, S.L. o de terceros que han autorizado su uso, y 
          están protegidos por la legislación española e internacional sobre propiedad intelectual e industrial.
          <br /><br />
          Queda expresamente prohibida la reproducción, distribución, transformación o comunicación pública 
          de dichos contenidos sin autorización expresa y por escrito de Amano Reformas y Decoración.
        </p>

        <br /><h2>7. RESPONSABILIDAD Y GARANTÍAS</h2>
        <p>
          Amano Reformas y Decoración no garantiza la disponibilidad y continuidad ininterrumpida del Sitio Web, 
          aunque realizará sus mejores esfuerzos para mantenerlo operativo.<br /><br />
          Asimismo, no se hace responsable de los daños y perjuicios que puedan derivarse de interferencias, 
          interrupciones, virus informáticos, averías o desconexiones del sistema, ni del uso inadecuado del 
          Sitio Web por parte del usuario.<br /><br />
          Los enlaces a sitios web de terceros que puedan aparecer en el Sitio Web se ofrecen únicamente a 
          título informativo. Amano Reformas y Decoración no asume ninguna responsabilidad sobre el contenido, 
          funcionamiento o disponibilidad de dichos sitios.
        </p>

        <br /><h2>8. MODIFICACIONES</h2>
        <p>
          Amano Reformas y Decoración se reserva el derecho de modificar en cualquier momento las presentes 
          condiciones, así como los contenidos del Sitio Web, sin necesidad de previo aviso. Las modificaciones 
          entrarán en vigor desde su publicación en el Sitio Web.
        </p>

        <br /><h2>9. LEGISLACIÓN APLICABLE Y JURISDICCIÓN</h2>
        <p>
          Las presentes condiciones se rigen por la legislación española vigente. Para la resolución de cualquier 
          controversia derivada del acceso o uso del Sitio Web, las partes se someten a la jurisdicción de los 
          Juzgados y Tribunales de la ciudad de Madrid, salvo que la normativa aplicable establezca otro fuero 
          imperativo.
        </p>

      </section>
      <Footer />
    </>
  );
};

export default Terms;

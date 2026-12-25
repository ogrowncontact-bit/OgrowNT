/** Textos legales en español. Mantener al día con ./en.tsx. */
const Mail = () => (
  <a href="mailto:ogrowncontact@gmail.com" className="underline">
    ogrowncontact@gmail.com
  </a>
);
const A = ({ href, children }: { href: string; children: string }) => (
  <a href={href} className="underline">
    {children}
  </a>
);

export function TermsEs() {
  return (
    <>
      <section>
        <h2>1. Con quién es este acuerdo</h2>
        <p>
          INNER («INNER», «nosotros») lo gestiona <strong>Euclides Pereira da Silva Neto</strong>, empresario individual con
          sede en España (contacto: <Mail />). Al usar esta web o comprar un informe, aceptas estos Términos y nuestra{" "}
          <A href="/privacy-policy">Política de Privacidad</A>.
        </p>
      </section>
      <section>
        <h2>2. Qué es INNER y qué no es</h2>
        <p>
          INNER ofrece tests breves de autoconocimiento que generan un informe escrito sobre patrones en cómo te relacionas
          con los demás. Los tests y los informes son solo para entretenimiento y reflexión personal.
        </p>
        <p>
          <strong>
            INNER no es un servicio médico, psicológico, psiquiátrico ni terapéutico, y nada de lo que dice un informe es un
            diagnóstico ni un consejo profesional.
          </strong>{" "}
          Si buscas apoyo para tu salud mental, consulta a un profesional.
        </p>
      </section>
      <section>
        <h2>3. Contenido generado con inteligencia artificial</h2>
        <p>
          Algunas preguntas y parte del contenido de los informes los genera un modelo de inteligencia artificial a partir de
          tus respuestas. Aplicamos filtros para que no sea un diagnóstico y no se salga del tema, pero puede ser inexacto,
          genérico o no encajar con tu situación. El informe es una herramienta para reflexionar, no una afirmación de hechos
          sobre ti.
        </p>
      </section>
      <section>
        <h2>4. Quién puede usarlo</h2>
        <p>
          Debes tener al menos 18 años y poder contratar en tu propio nombre según las leyes de donde vives. Por ahora no
          comprobamos la edad más allá de este requisito.
        </p>
      </section>
      <section>
        <h2>5. Cuentas y sesiones</h2>
        <p>
          No necesitas registrarte. Reconocemos tu avance en un test con una sesión anónima basada en una cookie, y asociamos
          la compra al correo que nos das al pagar para poder entregarte el informe.
        </p>
      </section>
      <section>
        <h2>6. Compra y pago</h2>
        <p>
          El informe es una compra digital única. Ves el precio antes de pagar. El pago lo procesa Stripe; nunca recibimos ni
          guardamos los datos completos de tu tarjeta. El informe se genera y se abre en la misma página cuando se confirma el
          pago.
        </p>
      </section>
      <section>
        <h2>7. Desistimiento y reembolsos</h2>
        <p>
          El informe es contenido digital que se crea y se entrega justo después del pago. Al pagar, solicitas la entrega
          inmediata y aceptas que el derecho de desistimiento de 14 días termina una vez entregado el informe. Esto nunca
          afecta a tus derechos legales si el informe no llega, tiene un fallo o no es como se describía. Consulta nuestra{" "}
          <A href="/refund">Política de Reembolsos</A>.
        </p>
      </section>
      <section>
        <h2>8. Uso aceptable</h2>
        <p>Te comprometes a no:</p>
        <ul>
          <li>usar herramientas automáticas o bots para hacer los tests o copiar su contenido;</li>
          <li>intentar acceder a la sesión, la compra o el informe de otra persona;</li>
          <li>interferir con la seguridad, los límites de uso o el proceso de pago de la web, ni intentar saltártelos;</li>
          <li>revender, redistribuir o publicar el contenido de los informes.</li>
        </ul>
      </section>
      <section>
        <h2>9. Propiedad intelectual</h2>
        <p>
          INNER, incluidas las preguntas, la forma de puntuar, el diseño y la marca, nos pertenece a nosotros o a quienes nos
          dan licencia. Tu informe es para tu uso personal y no comercial.
        </p>
      </section>
      <section>
        <h2>10. Límites de responsabilidad</h2>
        <p>
          El servicio y los informes se ofrecen «tal cual», sin garantías expresas ni implícitas. En la medida en que la ley lo
          permita, no respondemos de daños indirectos derivados del uso de INNER. Nada de lo que dicen estos Términos limita
          una responsabilidad que no se pueda limitar según las leyes de protección al consumidor.
        </p>
      </section>
      <section>
        <h2>11. Ley aplicable</h2>
        <p>
          Estos Términos se rigen por la ley española. Si eres consumidor, conservas además la protección de las normas
          obligatorias del país donde vives y puedes reclamar ante sus tribunales.
        </p>
      </section>
      <section>
        <h2>12. Cambios</h2>
        <p>Podemos actualizar estos Términos cuando cambie el producto. La fecha de arriba indica la última actualización.</p>
      </section>
      <section>
        <h2>13. Contacto</h2>
        <p>
          Preguntas sobre estos Términos: <Mail />.
        </p>
      </section>
    </>
  );
}

export function PrivacyEs() {
  return (
    <>
      <section>
        <h2>1. Quiénes somos</h2>
        <p>
          INNER lo gestiona <strong>Euclides Pereira da Silva Neto</strong>, empresario individual con sede en España
          (contacto: <Mail />), responsable del tratamiento de los datos personales que se describen aquí.
        </p>
      </section>
      <section>
        <h2>2. Qué datos recogemos</h2>
        <p>
          <strong>Contacto.</strong> El correo que nos das al pagar, para gestionar tu compra y, si lo aceptas, enviarte
          novedades.
        </p>
        <p>
          <strong>Tests.</strong> Tus respuestas (opciones, escalas y textos libres), las puntuaciones y el perfil que salen de
          ellas, y el informe que generamos. Los textos libres se guardan cifrados y nunca se incluyen en estadísticas.
        </p>
        <p>
          <strong>Datos técnicos.</strong> Una cookie de sesión que te permite seguir un test y une la compra a tus resultados
          (ver el apartado 7). También guardamos una huella cifrada de tu dirección IP y tu navegador, no los datos originales,
          para prevenir fraude y abusos.
        </p>
        <p>
          <strong>Uso.</strong> Eventos anónimos, como hasta qué paso del test llegaste, unidos a tu sesión anónima y no a tu
          identidad.
        </p>
        <p>
          <strong>Pago.</strong> Lo gestiona Stripe por completo. Recibimos la confirmación del pago y un número de referencia,
          nunca el número de tu tarjeta.
        </p>
      </section>
      <section>
        <h2>3. Cómo usamos la inteligencia artificial</h2>
        <p>
          Algunas de tus respuestas, nunca tu nombre ni tu correo, se envían a un proveedor de inteligencia artificial
          (Cloudflare Workers AI o la API de Claude, de Anthropic) para elegir preguntas y redactar partes del informe. Se usan
          solo para eso, no para crear un perfil publicitario, y estos proveedores declaran que no las usan para entrenar sus
          modelos.
        </p>
      </section>
      <section>
        <h2>4. Por qué tratamos tus datos (base legal)</h2>
        <ul>
          <li>
            <strong>Contrato:</strong> generar y entregar el informe que has comprado.
          </li>
          <li>
            <strong>Consentimiento:</strong> enviarte novedades por correo y medir nuestros anuncios con Meta. Lo aceptas aparte
            de la compra y puedes retirarlo cuando quieras.
          </li>
          <li>
            <strong>Interés legítimo:</strong> prevenir fraude y abusos, y entender de forma agregada cómo se usa la web.
          </li>
        </ul>
      </section>
      <section>
        <h2>5. Con quién compartimos datos</h2>
        <p>Usamos estos proveedores. Cada uno recibe solo lo que necesita para su trabajo:</p>
        <ul>
          <li>
            <strong>Stripe</strong>: pagos.
          </li>
          <li>
            <strong>Resend y Google (Gmail)</strong>: envío y recepción de correos sobre tu compra.
          </li>
          <li>
            <strong>Cloudflare y Anthropic</strong>: inteligencia artificial (apartado 3).
          </li>
          <li>
            <strong>Vercel y Neon</strong>: funcionamiento de la web y su base de datos.
          </li>
          <li>
            <strong>Meta</strong>: medición de nuestros anuncios, solo si llegas desde uno de ellos y lo aceptas (ver la{" "}
            <A href="/cookies">Política de Cookies</A>).
          </li>
        </ul>
        <p>No vendemos tus datos personales.</p>
      </section>
      <section>
        <h2>6. Cuánto tiempo los guardamos</h2>
        <p>
          Si pides que los borremos (apartado 8), eliminamos tu identidad y los datos de tus tests. Los registros que la ley nos
          obliga a guardar por motivos fiscales y contables se conservan solo con lo que exige la facturación. Las estadísticas
          agregadas se anonimizan en lugar de borrarse.
        </p>
      </section>
      <section>
        <h2>7. Cookies</h2>
        <p>
          Usamos unas pocas cookies necesarias para que funcionen el test, tus resultados y tu idioma. Si llegas desde uno de
          nuestros anuncios en Facebook o Instagram, te preguntamos antes de usar la cookie de medición de Meta. La lista
          completa está en nuestra <A href="/cookies">Política de Cookies</A>.
        </p>
      </section>
      <section>
        <h2>8. Tus derechos</h2>
        <p>
          Puedes acceder a tus datos, corregirlos, recibir una copia, borrarlos, oponerte a su uso o limitarlo. La copia y el
          borrado puedes pedirlos tú mismo en <A href="/privacy">nuestra página de datos</A>; para lo demás, escríbenos a{" "}
          <Mail />. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de
          Datos (aepd.es).
        </p>
      </section>
      <section>
        <h2>9. Menores</h2>
        <p>INNER es para mayores de 18 años. No recogemos a sabiendas datos de menores.</p>
      </section>
      <section>
        <h2>10. Transferencias internacionales</h2>
        <p>
          Algunos proveedores del apartado 5 pueden tratar datos fuera del Espacio Económico Europeo, incluidos los Estados
          Unidos. En esos casos, la transferencia se apoya en garantías reconocidas por la Unión Europea, como las cláusulas
          contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.
        </p>
      </section>
      <section>
        <h2>11. Cambios</h2>
        <p>Podemos actualizar esta política cuando cambie el producto. La fecha de arriba indica la última actualización.</p>
      </section>
      <section>
        <h2>12. Contacto</h2>
        <p>
          Preguntas sobre esta política o sobre tus datos: <Mail />.
        </p>
      </section>
    </>
  );
}

const ROW = "border-b border-[var(--inner-line)] align-top";
const COOKIES: [string, string, string][] = [
  ["inner_sid", "Reconoce tu sesión anónima para que puedas seguir un test y unir la compra a tus resultados. También sirve para nuestras estadísticas propias. No se vende ni se usa para publicidad.", "180 días"],
  ["inner_access", "Se crea cuando abres tu enlace privado, para que veas tus informes sin volver a pedirlo.", "180 días"],
  ["inner_lang", "Recuerda el idioma que elegiste.", "1 año"],
  ["_fbp (Meta)", "Mide si nuestros anuncios funcionan. Solo si la aceptas.", "90 días"],
  ["inner_admin_session", "Mantiene la sesión del equipo de INNER en el panel interno. No se usa con visitantes.", "12 horas"],
];

export function CookiesEs() {
  return (
    <>
      <section>
        <h2>1. Qué cookies usamos</h2>
        <p>
          INNER usa unas pocas cookies propias para que la web funcione. La única de terceros es la de Meta, que mide nuestros
          anuncios. Te preguntamos antes, y solo si llegas desde uno de esos anuncios. Nunca se carga en las páginas de tests,
          resultados o informes.
        </p>
        <table className="mt-4 w-full border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b border-[var(--inner-line)] text-[var(--inner-ink)]">
              <th className="py-2 pr-3 font-medium">Cookie</th>
              <th className="py-2 pr-3 font-medium">Para qué</th>
              <th className="py-2 font-medium">Duración</th>
            </tr>
          </thead>
          <tbody>
            {COOKIES.map(([name, purpose, time]) => (
              <tr key={name} className={ROW}>
                <td className="break-all py-2 pr-3">
                  <code>{name}</code>
                </td>
                <td className="py-2 pr-3">{purpose}</td>
                <td className="py-2">{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2>2. Cuándo te pedimos permiso</h2>
        <p>
          Las cookies <code>inner_</code> hacen falta para algo que tú has pedido: seguir un test, abrir tu informe o usar tu
          idioma. No necesitan permiso. La de Meta sí, por eso no se carga hasta que la aceptas. Si cambias de idea, borra los
          datos de esta web en tu navegador.
        </p>
      </section>
      <section>
        <h2>3. Cómo gestionarlas</h2>
        <p>
          Puedes bloquear o borrar las cookies en los ajustes de tu navegador. Si borras <code>inner_sid</code>, empezarás una
          sesión nueva y tendrás que abrir tus informes con tu enlace privado o desde la{" "}
          <A href="/access">página de acceso</A>.
        </p>
      </section>
      <section>
        <h2>4. Más información</h2>
        <p>
          Para saber qué datos tratamos y cómo pedir una copia o borrarlos, consulta la{" "}
          <A href="/privacy-policy">Política de Privacidad</A>.
        </p>
      </section>
    </>
  );
}

export function RefundEs() {
  return (
    <>
      <section>
        <h2>1. Contenido digital con entrega inmediata</h2>
        <p>
          El informe es una compra digital única. Se crea en cuanto se confirma el pago y suele abrirse alrededor de un minuto
          después. Al pagar, solicitas la entrega inmediata y aceptas que el derecho de desistimiento de 14 días termina una vez
          entregado el informe.
        </p>
      </section>
      <section>
        <h2>2. Cuándo devolvemos el dinero</h2>
        <p>
          Devolvemos los cobros duplicados, los errores de pago y los informes que no se han generado o no se pueden abrir. Si
          ha pasado otra cosa, escríbenos y vemos tu caso. Tus derechos legales como consumidor se aplican siempre.
        </p>
      </section>
      <section>
        <h2>3. Cómo pedirlo</h2>
        <p>
          Escríbenos desde la <A href="/support">página de ayuda</A> y cuéntanos qué ha pasado y con qué correo pagaste. Una
          persona revisa cada solicitud.
        </p>
      </section>
      <section>
        <h2>4. Contacto</h2>
        <p>
          Preguntas sobre un cobro o una devolución: <Mail />.
        </p>
      </section>
    </>
  );
}

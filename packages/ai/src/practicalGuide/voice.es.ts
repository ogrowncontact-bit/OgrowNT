/**
 * Short building blocks per area: `clause` completes "Tus respuestas dicen
 * que..." and `question` is offered for reflection. Combined from the
 * person's strongest signals, so the opening of the report depends on how
 * their answers mix and not only on their profile name.
 */
export const voiceEs: Record<string, { high: { clause: string; question: string }; low: { clause: string; question: string } }> = {
  connection: {
    high: { clause: "estar cerca de quien te importa es parte de tu bienestar", question: "¿Qué te hace sentir cerca de alguien, aparte de pasar tiempo juntos?" },
    low: { clause: "dejas que la cercanía llegue despacio", question: "¿Qué tendría que pasar para que te apeteciera acercarte un poco antes?" },
  },
  independence: {
    high: { clause: "necesitas un espacio propio para estar bien", question: "¿Quién sabe de verdad cuánto espacio necesitas, y quién lo está adivinando?" },
    low: { clause: "compartir el día a día te sale natural", question: "¿Qué es algo tuyo que has ido dejando sin darte cuenta?" },
  },
  trust: {
    high: { clause: "das confianza antes de pedir pruebas", question: "¿Cuándo fue la última vez que alguien se ganó tu confianza, y no solo la recibió?" },
    low: { clause: "la confianza contigo se gana con hechos", question: "¿Qué hecho pequeño te haría bajar la guardia un poco?" },
  },
  vulnerability: {
    high: { clause: "enseñas lo que te pasa sin mucho filtro", question: "¿Quién cuida bien lo que le cuentas?" },
    low: { clause: "ordenas a solas lo que sientes antes de contarlo", question: "¿Qué estás resolviendo ahora a solas que alguien querría saber?" },
  },
  emotional_openness: {
    high: { clause: "dices lo que sientes casi en el momento", question: "¿Qué frase dirías de otra manera si pudieras repetir tu última discusión?" },
    low: { clause: "te guardas lo que sientes y esperas a que se note", question: "¿Qué estás esperando que alguien note sin decírselo?" },
  },
  validation: {
    high: { clause: "las palabras del otro te cambian el día", question: "¿Qué necesitas oír más a menudo, y a quién podrías pedírselo?" },
    low: { clause: "no necesitas que te confirmen las cosas para sentirlas firmes", question: "¿Quién cerca de ti necesita oír algo que tú das por hecho?" },
  },
  security: {
    high: { clause: "das por firme una relación mientras nada diga lo contrario", question: "¿Qué ha podido preocupar a tu pareja últimamente sin que tú lo notaras?" },
    low: { clause: "notas enseguida cualquier cambio de tono", question: "¿Cuántas de tus últimas alarmas resultaron ser ciertas?" },
  },
  conflict: {
    high: { clause: "prefieres hablar las cosas a dejarlas pasar", question: "¿Cómo sabes si el otro está listo para hablar o solo está aguantando?" },
    low: { clause: "evitas el choque para cuidar la paz", question: "¿Qué tema llevas tiempo rodeando?" },
  },
  affection_expression: {
    high: { clause: "tu cariño se ve y se oye", question: "¿De qué forma callada te quieren que quizá no estás contando?" },
    low: { clause: "sientes más de lo que enseñas", question: "Si le preguntaran a tu pareja cuánto te importa, ¿qué diría?" },
  },
  distance_response: {
    high: { clause: "cuando alguien se aleja, tú también das un paso atrás", question: "¿De quién estás esperando un mensaje que podrías escribir tú?" },
    low: { clause: "cuando alguien se aleja, tu impulso es acercarte", question: "¿Cómo distingues entre acercarte por cariño y acercarte por miedo?" },
  },
  communication: {
    high: { clause: "dices lo que necesitas con claridad", question: "¿Cuándo tu claridad ha ayudado, y cuándo llegó en mal momento?" },
    low: { clause: "das rodeos antes de pedir lo que necesitas", question: "¿Qué pedirías hoy si supieras que te van a decir que sí?" },
  },
  expectations: {
    high: { clause: "tienes una idea clara de cómo quieres que sean las cosas", question: "¿Qué esperas de una relación que nunca has dicho en voz alta?" },
    low: { clause: "dejas que cada relación tome su propia forma", question: "¿Qué es lo mínimo que necesitas para quedarte?" },
  },
  boundaries: {
    high: { clause: "sabes bien dónde está tu límite", question: "¿Cómo suenan tus límites vistos desde el otro lado?" },
    low: { clause: "notas tu límite cuando ya se ha cruzado", question: "¿A qué has dicho que sí esta semana queriendo decir que no?" },
  },
  comparison: {
    high: { clause: "te mides a menudo con otras personas", question: "¿Qué te gustaría recordar de ti la próxima vez que te compares?" },
    low: { clause: "los demás no suelen ser tu vara de medir", question: "¿Qué es lo que sí consigue despertar tus celos?" },
  },
  uncertainty: {
    high: { clause: "llevas bien las preguntas sin responder", question: "¿Hay alguien esperando una respuesta tuya que has dejado en el aire?" },
    low: { clause: "no saber te cuesta más que una mala noticia", question: "¿Qué duda podrías dejar abierta un día más sin que pasara nada?" },
  },
  control: {
    high: { clause: "saber los detalles te da calma", question: "Cuando preguntas dónde está, ¿qué necesitas sentir en realidad?" },
    low: { clause: "dejas mucho aire a los demás", question: "¿Qué pregunta le gustaría a tu pareja que le hicieras?" },
  },
  emotional_regulation: {
    high: { clause: "dejas que la emoción baje antes de actuar", question: "¿Qué has resuelto a solas que merecía ser contado?" },
    low: { clause: "lo que sientes llega fuerte y pide hacer algo ya", question: "¿Qué te ayuda a ganar diez minutos cuando algo te enciende?" },
  },
};

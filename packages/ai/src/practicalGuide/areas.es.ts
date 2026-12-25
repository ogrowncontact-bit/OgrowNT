/**
 * Report paragraphs by area for the quizzes other than love (which has its
 * own pack). Different from the situations in ./es.ts on purpose: both
 * appear in the same report.
 */
export const areasEs: Record<string, { high: string; low: string }> = {
  expectations: {
    high: "Entras en las relaciones con una imagen bastante clara de lo que quieres, y eso evita que te conformes con cualquier cosa. El reto aparece cuando la otra persona no conoce esa imagen. Muchas decepciones no vienen de pedir demasiado, sino de no haberlo dicho.",
    low: "No llevas un guion de cómo debería ser una relación, y eso te permite ver a la persona que tienes delante y no a la que esperabas. Vigila solo una cosa: a veces, no esperar nada es una forma discreta de no pedir lo que sí necesitas.",
  },
  conflict: {
    high: "Cuando hay tensión, prefieres atravesarla a rodearla. Quien está contigo sabe que las cosas no se quedarán sin hablar, y eso da mucha confianza a largo plazo. Funciona todavía mejor cuando dejas que la otra persona llegue a la conversación a su velocidad.",
    low: "Ante la tensión, tu reflejo es bajar el volumen: suavizar, callar o dejarlo para otro día. Mantiene la paz y evita heridas tontas. Pero la otra persona puede creer que estás bien cuando no lo estás, y enterarse demasiado tarde.",
  },
  communication: {
    high: "Dices lo que necesitas con bastante claridad, y eso ahorra a los demás el trabajo de adivinar. En una relación es una ventaja enorme. Cuando algo sea delicado, elegir bien el momento hará que tu claridad se reciba como cuidado y no como crítica.",
    low: "Sueles dar rodeos antes de decir lo que necesitas, o esperas a que se note. Casi siempre hay una buena razón: no molestar, no quedar al descubierto. El problema es que las personas que te quieren no pueden responder a algo que no han oído.",
  },
  boundaries: {
    high: "Tienes bastante claro qué te parece bien y qué no, incluso con quien más quieres. Eso hace que tu sí valga mucho, porque también sabes decir que no. La cercanía contigo es cómoda cuando la otra persona entiende que tus límites no son un castigo.",
    low: "Con la gente cercana te cuesta notar dónde acaban sus ganas y empiezan las tuyas. Das mucho y rápido, y la factura llega después, en forma de cansancio o de enfado. Reconocer tu límite un poco antes es lo que más puede cambiarte la vida en pareja.",
  },
  affection_expression: {
    high: "Tu cariño se ve. Lo dices, lo tocas, lo demuestras, y quien está contigo rara vez se pregunta si te importa. A veces das por hecho que los demás funcionan igual, y te pierdes las formas más calladas en las que también te quieren.",
    low: "Sientes más de lo que enseñas. Tu cariño suele ir en lo que haces, en estar o en acordarte de algo, y no tanto en palabras. Las personas que te conocen bien aprenden a leerlo; las nuevas pueden necesitar una pista más.",
  },
  comparison: {
    high: "Lo que más despierta tus celos no suele ser lo que hace tu pareja, sino con quién te mides. Una foto o un nombre bastan para que empiece la lista de lo que te falta. Es un juego que no se puede ganar: siempre eliges a alguien en su mejor día.",
    low: "Los demás no suelen ser tu vara de medir, así que muchas situaciones que encienden los celos a otros a ti no te rozan. Cuando algo sí te mueve, normalmente es por algo concreto que ha pasado y no por una comparación. Eso hace que tus señales sean bastante fiables.",
  },
  emotional_regulation: {
    high: "Cuando aparecen los celos, los notas, les haces sitio y dejas que bajen antes de actuar. No es que no sientas: es que no dejas que la emoción conduzca. Esa pausa protege la relación en los momentos en que más fácil sería romper algo.",
    low: "Los celos te llegan fuertes y se quedan un rato: en el cuerpo, en la cabeza o en lo que haces después. Mientras están arriba, todo parece más grave y más urgente. No necesitas sentir menos, solo ganar tiempo entre lo que sientes y lo que haces.",
  },
  control: {
    high: "Saber te tranquiliza: dónde está, con quién, a qué hora vuelve. Detrás no suele haber ganas de mandar, sino de sentir que pisas suelo firme. La información calma un rato, pero lo que de verdad dura es sentir que puedes contar con la otra persona.",
    low: "Dejas mucho espacio a los demás y no necesitas un informe de su día. Quien está contigo respira. Solo recuerda que preguntar también es una forma de cariño, y que algunas personas echan de menos que lo hagas.",
  },
  uncertainty: {
    high: "Puedes vivir con preguntas abiertas sin que te amarguen el día. Eso te evita muchas discusiones por cosas que al final no eran nada, y hace que contigo todo vaya con menos prisa.",
    low: "Las preguntas sin responder te pesan. Prefieres una respuesta incómoda a quedarte sin saber, y por eso a veces fuerzas conversaciones antes de que estén maduras.",
  },
  validation: {
    high: "Las palabras de la otra persona te llegan muy dentro, para bien y para mal. Un gesto bonito te cambia el día, y un silencio también. Pedir cariño de forma directa te funcionará mejor que esperar a que lo adivinen.",
    low: "Tu seguridad no depende mucho de lo que te digan, y eso te da estabilidad. Puede que a veces olvides que otras personas sí necesitan oírlo, y que decirlo no te cuesta nada.",
  },
};

/** Which area each report section is about. Sections not listed are left to the model or to general text. */
export const SECTION_AREA: Record<string, Record<string, string>> = {
  relationship: {
    how_you_connect: "connection",
    security_and_expectations: "expectations",
    your_independence: "independence",
    trust_in_relationships: "trust",
    communication_and_conflict: "conflict",
  },
  intimacy: {
    trust_and_vulnerability: "vulnerability",
    how_closeness_feels_safe: "security",
    your_boundaries: "boundaries",
    how_you_express_affection: "affection_expression",
    communication_in_closeness: "communication",
  },
  jealousy: {
    what_triggers_it: "comparison",
    how_you_process: "emotional_regulation",
    communication_style: "communication",
    trust_and_comparison: "trust",
    boundaries_and_control: "control",
  },
};

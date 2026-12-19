import type { ContentOverlay } from "./types";

export const relationshipEs: ContentOverlay = {
  name: "Tu Patrón en las Relaciones",
  hook: "El patrón no está en una sola relación: está en la forma que siempre acaban tomando.",
  description: "Una conversación corta y adaptativa sobre la dinámica que sueles construir cuando una relación se asienta.",
  landingHeadline: "Tu Patrón en las Relaciones",
  landingSubheadline: "El patrón no está en una sola relación: está en la forma que siempre acaban tomando.",
  dimensionLabels: {
    connection: "Conexión",
    security: "Seguridad",
    independence: "Independencia",
    trust: "Confianza",
    conflict: "Conflicto",
    communication: "Comunicación",
    emotional_openness: "Apertura emocional",
    expectations: "Expectativas",
  },
  questions: {
    conflict_response: {
      prompt: "Cuando una discusión empieza a calentarse, ¿qué sueles hacer?",
      options: {
        push_through: "Sigo hasta que se resuelve",
        need_pause: "Necesito una pausa antes de seguir",
        smooth_over: "Intento calmar las cosas rápido",
        withdraw: "Me quedo callado/a y me alejo",
      },
    },
    relationship_rhythm: {
      prompt: "Cuando una relación se asienta, suele sentirse como...",
      options: {
        steady: "Un ritmo estable y predecible",
        cycles: "Ciclos de cercanía y distancia",
        constant_renegotiation: "Algo que siempre estamos renegociando",
        whatever_they_need: "Lo que la otra persona necesite que sea",
      },
    },
    expectations_scale: { prompt: "¿Cuánto entras en una relación con una idea clara de cómo \"deberían\" ir las cosas?" },
    trust_pace: {
      prompt: "¿Con qué rapidez sueles confiar de verdad en tu pareja?",
      options: {
        quickly: "Bastante rápido",
        gradually: "Poco a poco, si las cosas van bien",
        only_after_proof: "Solo cuando está demostrado",
        rarely_fully: "Casi nunca del todo, si soy sincero/a",
      },
    },
    decision_making_together: {
      prompt: "Al tomar una decisión importante juntos, tú...",
      options: {
        lead: "Quieres llevar el proceso",
        follow: "Prefieres seguir a la otra persona",
        split: "Insistes en un reparto de verdad a partes iguales",
        avoid: "Evitas decidir todo lo posible",
      },
    },
    security_scale: { prompt: "¿Cuánto dependes de que las cosas sigan siendo predecibles para sentirte seguro/a en una relación?" },
    when_things_change: {
      prompt: "Cuando la dinámica de una relación cambia de repente, te sientes...",
      options: {
        adaptable: "Adaptable: me dejo llevar",
        unsettled: "Inquieto/a hasta que todo se estabiliza",
        want_explanation: "Como si necesitara una explicación",
        curious: "Con curiosidad por ver adónde va",
      },
    },
    expressing_needs: {
      prompt: "Cuando algo te molesta en una relación, sueles...",
      options: {
        direct: "Decirlo directamente, enseguida",
        right_moment: "Esperar el momento adecuado",
        hope_notice: "Esperar que la otra persona lo note sola",
        indirect: "Sacarlo de forma indirecta",
      },
    },
    emotional_openness_scale: { prompt: "¿Con qué apertura compartes con tu pareja lo que de verdad sientes, en el momento?" },
    independence_within_relationship: {
      prompt: "Dentro de una relación, ¿qué tan importante es mantener partes de tu vida por separado?",
      options: {
        very: "Mucho: necesito esa separación",
        somewhat: "Algo, junto con una unión de verdad",
        not_much: "Poco: prefiero construir casi todo juntos",
        depends_relationship: "Depende por completo de la relación",
      },
    },
    what_relationships_owe: {
      prompt: "¿Qué crees que te debe una relación de verdad?",
      options: {
        consistency: "Constancia",
        honesty: "Sinceridad, aunque sea incómoda",
        nothing_fixed: "Nada fijo: tiene que ganarse su propia forma",
        effort_matching_mine: "Un esfuerzo a la altura del mío",
      },
    },
    handling_uncertainty_status: {
      prompt: "Si no supieras en qué punto está una relación, ¿qué harías?",
      options: {
        ask_directly: "Preguntaría directamente",
        wait_for_clarity: "Esperaría a que se aclarara solo",
        assume_the_worst: "Pensaría lo peor hasta saber lo contrario",
        stay_and_watch: "Me quedaría cerca, atento/a a las señales",
      },
    },
    power_balance: {
      prompt: "En tus relaciones, sueles sentirte...",
      options: {
        matched: "En igualdad",
        gives_more: "El/la que da más",
        holds_more: "El/la que tiene más control",
        depends_person: "Depende por completo de la persona",
      },
    },
    expectations_disappointment: {
      prompt: "Cuando una relación no se parece a lo que esperabas, ¿qué reacción se acerca más a la tuya?",
      options: {
        adjust_expectations: "Ajusto lo que esperaba",
        feel_let_down: "Me siento realmente decepcionado/a",
        talk_about_it: "Lo saco y lo hablamos",
        quietly_disengage: "Empiezo a desconectarme en silencio",
      },
    },
    long_term_open_text: { prompt: "Describe un patrón en tus relaciones que siempre notas en ti, bueno o malo." },
    what_makes_it_last: { prompt: "¿Qué hizo que una relación se sintiera como que de verdad funcionaba, para ti?" },
    what_triggers_pattern: {
      prompt: "¿Qué suele activar ese patrón en ti?",
      options: {
        feeling_unheard: "No sentirme escuchado/a",
        feeling_controlled: "Sentirme demasiado controlado/a",
        uncertain_footing: "No saber en qué punto están las cosas",
        not_sure_trigger: "No estoy seguro/a",
      },
    },
    how_pattern_started: {
      prompt: "¿Sientes que es un patrón que aprendiste pronto, o algo más reciente?",
      options: {
        goes_back: "Viene de muy atrás",
        recent: "Ha aparecido más recientemente",
        both_pattern: "Un poco de las dos cosas",
        never_thought: "Nunca lo había pensado de verdad",
      },
    },
    lasting_when_hard: {
      prompt: "¿Qué hizo que siguiera funcionando cuando las cosas se pusieron realmente difíciles?",
      options: {
        staying_through_conflict: "Seguir ahí incluso en el conflicto",
        giving_each_other_space: "Darnos espacio cuando hacía falta",
        clear_communication_lasting: "Simplemente hablarlo con claridad",
        consistency_over_time: "Constancia, durante mucho tiempo",
      },
    },
    lasting_alone_or_together: {
      prompt: "¿Esa sensación vino de algo que construisteis juntos, o de algo que cada uno aportó por su cuenta?",
      options: {
        built_together: "Lo construimos juntos, a propósito",
        each_did_their_part: "Cada uno hizo su parte",
        just_happened: "Sinceramente, simplemente pasó",
        still_figuring_out: "Todavía lo estoy entendiendo",
      },
    },
    withdraw_deep_dive: {
      prompt: "Cuando te quedas callado/a en un conflicto, ¿qué suele pasar por dentro?",
      options: {
        need_time: "De verdad necesito tiempo para pensar",
        afraid_of_saying_wrong: "Me preocupa decir algo equivocado",
        dont_see_point: "No le veo sentido a seguir",
        waiting_them_out: "Espero a que la otra persona dé el primer paso",
      },
    },
    expectations_origin: {
      prompt: "¿De dónde crees que viene tu idea de cómo \"deberían\" ser las relaciones?",
      options: {
        past_relationships: "De relaciones pasadas",
        what_ive_observed: "De lo que he visto a mi alrededor",
        what_i_need_to_feel_safe: "De lo que necesito para sentirme seguro/a",
        not_sure_origin: "No estoy seguro/a",
      },
    },
    trust_rebuilding: {
      prompt: "Si se rompiera la confianza, ¿qué sería lo más importante para reconstruirla?",
      options: {
        consistent_actions: "Hechos constantes con el tiempo",
        honest_conversation_rebuild: "Una conversación sincera y directa",
        time_and_distance: "Primero tiempo y algo de distancia",
        not_sure_itd_rebuild: "No sé si se reconstruiría del todo",
      },
    },
    checking_in_scale: { prompt: "¿Cuánto te preocupas de saber cómo va la relación, en lugar de dar por hecho que va bien?" },
    conflict_after_effects: {
      prompt: "Cuando un conflicto se resuelve, ¿cómo sueles sentirte respecto a la relación?",
      options: {
        stronger: "Más fuerte, la verdad",
        relieved_but_wary: "Aliviado/a, pero un poco en guardia",
        same_as_before: "Más o menos igual que antes",
        avoid_thinking_about_it: "Intento no pensarlo mucho",
      },
    },
    independence_partner_response: {
      prompt: "¿Cómo te sientes cuando tu pareja necesita mucho tiempo a solas?",
      options: {
        respect_it: "Lo respeto, sin darle vueltas",
        take_it_personally: "A veces me lo tomo como algo personal",
        match_it: "Aprovecho para tener mi propio tiempo",
        depends_on_context: "Depende del contexto",
      },
    },
  },
  profiles: {
    secure_connector: {
      name: "El Conector Seguro",
      descriptionTemplate: "Tus respuestas sugieren que, para ti, las relaciones se asientan en algo estable, y no en algo que haya que gestionar. La seguridad no parece depender mucho de que te lo confirmen: viene de una sensación firme de que todo va bien hasta que se demuestre lo contrario.",
    },
    independent_partner: {
      name: "La Pareja Independiente",
      descriptionTemplate: "Tus respuestas sugieren que mantienes una idea clara de ti dentro de la relación, guardando partes reales de tu vida por separado en lugar de fundirte por completo. Eso no parece costarte conexión: parece más bien una condición para que sea sostenible.",
    },
    careful_investor: {
      name: "El Inversor Cuidadoso",
      descriptionTemplate: "Tus respuestas sugieren que confías despacio y pides a la relación un estándar bastante claro antes de entregarte del todo. Pero cuando se cumple, tus respuestas sugieren que la inversión suele ser real y duradera, nada a medias.",
    },
    intense_connector: {
      name: "El Conector Intenso",
      descriptionTemplate: "Tus respuestas sugieren que entras en las relaciones buscando profundidad y con una imagen bastante concreta de cómo debería ser. Cuando la realidad no coincide con esa imagen, tus respuestas sugieren que lo vives como una decepción real, no como un pequeño ajuste.",
    },
    reassurance_seeker: {
      name: "El Que Busca Seguridad",
      descriptionTemplate: "Tus respuestas sugieren que te entregas por completo a la conexión, pero tu sensación de seguridad parece depender de lo seguro/a que estés de en qué punto está todo, más que de tu propia estabilidad. La incertidumbre sobre la relación parece costarte más que a otras personas.",
    },
    self_protector: {
      name: "El Autoprotector",
      descriptionTemplate: "Tus respuestas sugieren un instinto fuerte de mantener tu propio suelo dentro de la relación, confiando con cautela y guardándote tus sentimientos. La independencia parece funcionar como aislamiento: útil para mantenerte estable, aunque quizá cueste a lo mucho que la relación puede abrirse.",
    },
    observant_partner: {
      name: "La Pareja Observadora",
      descriptionTemplate: "Tus respuestas sugieren que no llevas un guion fijo de cómo debería ir una relación: pareces notar lo que realmente está pasando y responder a eso, en lugar de compararlo con un ideal. Eso suele darte mucha calma ante los cambios normales de cualquier relación.",
    },
    balanced_partner: {
      name: "La Pareja Equilibrada",
      descriptionTemplate: "Tus respuestas no muestran una inclinación fuerte hacia ningún extremo: conexión e independencia, confianza y cautela parecen bastante equilibradas. Ese equilibrio sugiere una adaptabilidad real en cómo te muestras en relaciones distintas.",
    },
  },
  freeResultTemplate: {
    headline: "Tu patrón en las relaciones es:",
    insightIntro: "Tus respuestas sugieren una forma concreta de manejar la cercanía, el conflicto y las expectativas en tus relaciones, una que probablemente se repite más de lo que has notado.",
    lockedInsightsLabel: "Tus respuestas también revelaron 3 patrones más en cómo vives las relaciones.",
  },
  shareTemplate: {
    shareTitleTemplate: "Descubrí mi Patrón en las Relaciones INNER:",
    shareTextTemplate: "Descubrí mi Patrón en las Relaciones INNER: {{profileName}}. Descubre el tuyo.",
  },
  tensions: {
    connection_independence: "querer cercanía de verdad mientras mantienes una independencia real",
    expectations_low_security: "pedir a la relación un estándar claro mientras te sientes inseguro/a de en qué punto estás",
  },
  sections: {
    signature: "Tu Firma INNER",
    dominant_pattern: "Tu Patrón Dominante",
    how_you_connect: "Cómo Conectas",
    security_and_expectations: "Qué Significa la Seguridad Para Ti",
    your_independence: "Tu Independencia",
    trust_in_relationships: "Cómo Confías",
    communication_and_conflict: "Comunicación y Conflicto",
    strengths: "Tus Fortalezas",
    friction_points: "Tus Posibles Puntos de Fricción",
    inner_tension: "La Tensión Dentro de Tu Patrón",
    reflection: "Tu Reflexión Personal",
    final_note: "Nota Final INNER",
  },
  recommendations: {
    communication: "Tus respuestas tocaron lo directamente que te comunicas en una relación: ¿quieres ver el patrón completo detrás de eso?",
    love: "¿Te da curiosidad ver cómo aparece este patrón desde el principio, y no solo cuando las cosas se asientan?",
    intimacy: "Tus respuestas sugieren que la confianza te sale con bastante naturalidad: ¿quieres ver cómo se extiende a la intimidad emocional?",
  },
};

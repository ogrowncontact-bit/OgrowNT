import type { ContentOverlay } from "./types";

export const loveEs: ContentOverlay = {
  name: "¿Cómo Amas?",
  hook: "Hay un patrón en tu forma de amar — y casi nadie ha visto el suyo por escrito.",
  description: "Una conversación breve y adaptativa sobre cómo conectas, cómo te proteges y cómo actúas cuando las cosas se vuelven cercanas.",
  landingHeadline: "¿Cómo Amas?",
  landingSubheadline: "Hay un patrón en tu forma de amar — y casi nadie ha visto el suyo por escrito.",
  dimensionLabels: {
    connection: "Conexión",
    independence: "Independencia",
    trust: "Confianza",
    vulnerability: "Vulnerabilidad",
    emotional_openness: "Apertura emocional",
    validation: "Necesidad de validación",
    security: "Seguridad",
    conflict: "Evitar el conflicto",
    affection_expression: "Expresión del cariño",
    distance_response: "Reacción a la distancia",
  },
  questions: {
    attraction_first_feeling: {
      prompt: "Cuando empiezas a interesarte por alguien, ¿qué te sale de forma más natural?",
      options: {
        want_more_time: "Quiero pasar más tiempo con esa persona",
        keep_routine: "Me gusta, pero mantengo mi rutina normal",
        observe_first: "Observo con cuidado antes de abrirme",
        keep_private: "Suelo guardarme lo que siento",
      },
    },
    closeness_definition: {
      prompt: "Cuando imaginas estar realmente cerca de alguien, ¿qué es lo que más importa?",
      options: {
        emotionally_safe: "Sentirme emocionalmente seguro/a",
        fully_myself: "Ser yo del todo, sin filtros",
        wont_leave: "Saber que no se va a ir",
        own_space: "Tener espacio para ser independiente también",
      },
    },
    closeness_reaction: {
      prompt: "¿Cómo sueles reaccionar cuando alguien se distancia emocionalmente?",
      options: {
        move_closer: "Intento volver a acercarme",
        give_space: "Le doy espacio",
        pretend_fine: "Finjo que no me afecta",
        become_uncertain: "Empiezo a preguntarme qué ha cambiado",
      },
    },
    independence_scale: {
      prompt: "En una semana normal, ¿cuánto tiempo totalmente a solas necesitas para sentirte tú mismo/a?",
    },
    trust_default: {
      prompt: "Cuando alguien nuevo muestra un interés real por ti, tu primer instinto es...",
      options: {
        lean_in: "Me acerco con curiosidad",
        wait_observe: "Espero y observo antes de abrirme",
        skeptical: "Busco motivos por los que podría no ser sincero",
        flattered_cautious: "Me siento halagado/a, pero con cautela",
      },
    },
    vulnerability_default: {
      prompt: "Cuando algo te molesta, ¿qué probabilidad hay de que se lo digas a la persona implicada?",
      options: {
        tell_directly: "Muy alta — lo saco yo mismo/a",
        tell_if_asked: "Solo si me pregunta",
        process_alone: "Prefiero resolverlo primero a solas",
        rarely_tell: "Casi nunca — me lo guardo casi todo",
      },
    },
    affection_natural_style: {
      prompt: "¿Cuál es tu forma más natural de demostrar que te importa alguien?",
      options: {
        say_it: "Se lo digo directamente",
        show_through_actions: "Con pequeños gestos constantes",
        quality_time: "Haciéndole un hueco en mi tiempo",
        dont_show_much: "Sinceramente, no lo demuestro mucho",
      },
    },
    asking_for_needs: {
      prompt: "Cuando necesitas algo de alguien cercano, sueles...",
      options: {
        ask_directly: "Pedirlo directamente",
        hint_and_hope: "Lanzar indirectas y esperar que se dé cuenta",
        handle_myself: "Resolverlo yo solo/a",
        avoid_asking: "Evitar sacar el tema",
      },
    },
    after_argument: {
      prompt: "Después de una discusión con alguien cercano, ¿qué quieres primero?",
      options: {
        reconnect: "Hacer las paces rápido",
        time_apart: "Un tiempo separados para procesarlo",
        reassurance: "Saber que seguimos bien",
        understand: "Entender exactamente qué salió mal",
      },
    },
    reassurance_need: {
      prompt: "¿Con qué frecuencia sientes que necesitas confirmar que alguien todavía te quiere cerca?",
    },
    new_relationship_pace: {
      prompt: "Cuando algo nuevo empieza a ir rápido, te sientes...",
      options: {
        excited: "Ilusionado/a — me gusta hacia dónde va",
        cautious: "Con cautela — prefiero ir más despacio",
        excited_nervous: "Ilusionado/a y nervioso/a a la vez",
        red_flags: "Empiezo a buscar señales de alarma",
      },
    },
    closeness_dependency: {
      prompt: "Describe una situación en la que quisiste acercarte a alguien pero decidiste contenerte.",
    },
    uncertainty_response: {
      prompt: "Cuando te sientes inseguro/a emocionalmente con alguien, ¿qué sueles hacer?",
    },
    connection_contradiction_check: {
      prompt: "¿Qué situación se parece más a ti? A veces cambiamos según la relación.",
      options: {
        lean_closeness: "Casi siempre tiendo a querer cercanía",
        lean_space: "Casi siempre tiendo a necesitar espacio",
        depends_on_person: "De verdad depende de la persona y del momento",
      },
    },
    protect_what: {
      prompt: "Cuando empiezas a alejarte, ¿qué sueles estar intentando proteger?",
      options: {
        my_independence: "Mi independencia",
        my_emotions: "Mis emociones",
        my_control: "Mi sensación de control",
        from_rejection: "A mí mismo/a del rechazo",
        not_sure: "No estoy seguro/a",
        something_else: "Otra cosa",
      },
    },
    independence_after_connection: {
      prompt: "Después de una etapa de conexión muy intensa, ¿qué te suele pasar?",
      options: {
        want_more: "Quiero todavía más cercanía",
        need_space: "Empiezo a necesitar espacio",
        steady: "Me siento estable igualmente",
        worry: "Empiezo a temer que no dure",
      },
    },
    trust_when_hurt: {
      prompt: "Si alguien en quien confiabas te fallara, ¿qué reconstruiría tu confianza más rápido?",
      options: {
        consistency: "Constancia a lo largo del tiempo",
        honest_conversation: "Una conversación honesta y abierta",
        proof_actions: "Que lo demuestre con hechos, no con palabras",
        not_sure_trust: "No sé si volvería a confiar del todo",
      },
    },
    what_would_help: {
      prompt: "¿Qué crees que te ayudaría a quedarte cerca en lugar de alejarte?",
      options: {
        clear_reassurance: "Seguridad clara, sin presión",
        naming_it: "Poder decir en voz alta lo que siento",
        slower_pace: "Simplemente ir a un ritmo más lento",
        not_sure_help: "Sinceramente, no lo sé",
      },
    },
    what_pattern_notice: {
      prompt: "Mirando atrás, ¿reconoces este patrón en otras relaciones también?",
      options: {
        yes_often: "Sí, me pasa a menudo",
        yes_sometimes: "A veces, depende de la persona",
        no_specific: "No, fue algo de esa situación",
        never_noticed: "Nunca me he parado a buscar un patrón",
      },
    },
    uncertainty_next_step: {
      prompt: "¿Qué te ayudaría más la próxima vez que te sientas así de inseguro/a?",
      options: {
        clear_communication: "Una conversación clara y directa",
        time_alone: "Tiempo a solas para pensarlo",
        reassurance_from_other: "Que la otra persona me diga que todo está bien",
        wait_it_out: "Nada — prefiero esperar a que pase",
      },
    },
    uncertainty_familiar_pattern: {
      prompt: "¿Este sentimiento aparece con la mayoría de las personas a las que te acercas, o solo con algunas?",
      options: {
        most_people: "Con la mayoría",
        certain_situations: "Solo en ciertas situaciones",
        unusual: "Rara vez — fue algo poco habitual en mí",
        never_thought_about: "Nunca lo había pensado",
      },
    },
    attraction_first_pull: {
      prompt: "¿Qué es lo primero que te atrae cuando estás conociendo a alguien?",
      options: {
        emotional_depth: "La profundidad emocional",
        consistency: "La constancia",
        chemistry: "La química y la emoción",
        mystery: "Un poco de misterio que quiero descubrir",
      },
    },
    attraction_move_first: {
      prompt: "Al principio, ¿sueles dar tú el primer paso o esperar a que lo dé la otra persona?",
      options: {
        move_first: "Doy yo el primer paso",
        wait_and_see: "Espero a ver",
        depends_person: "Depende totalmente de la persona",
        hold_back_until_sure: "Me contengo hasta estar seguro/a",
      },
    },
    closeness_daily_feel: {
      prompt: "En el día a día, ¿qué significa para ti \"estar cerca\" de alguien?",
      options: {
        easy_togetherness: "Estar juntos de forma fácil y ligera",
        deep_sharing: "Compartir emociones de forma profunda e intensa",
        own_life: "Saber que sigo teniendo mi propia vida",
        knowing_where_i_stand: "Saber exactamente en qué punto estamos",
      },
    },
    closeness_daily_details: {
      prompt: "¿Cuánto te gusta conocer los pequeños detalles del día de tu pareja?",
    },
    distance_slow_reply: {
      prompt: "Si alguien cercano de repente tarda más de lo normal en responder, ¿qué es lo primero que piensas?",
      options: {
        no_big_deal: "Estará ocupado/a — no pasa nada",
        replaying_conversation: "Empiezo a repasar nuestra última conversación",
        match_their_space: "Le devuelvo el mismo espacio",
        reach_out: "Le escribo para ver si todo va bien",
      },
    },
    distance_first_move: {
      prompt: "Cuando notas que crece la distancia entre tú y alguien, ¿qué haces primero?",
      options: {
        name_it: "Lo hablo directamente",
        match_distance: "Acompaño la distancia en silencio",
        get_busy: "Me ocupo con otras cosas",
        wait_for_them: "Espero a que vuelva a acercarse",
      },
    },
    independence_partner_time: {
      prompt: "¿Cómo te sientes con una pareja que quiere pasar casi todo su tiempo libre contigo?",
      options: {
        comforting: "Arropado/a",
        suffocating: "Un poco agobiado/a",
        depends_day: "Depende del día",
        fine_with_own_time: "Bien, siempre que siga teniendo mi tiempo",
      },
    },
    independence_big_decisions: {
      prompt: "¿Sueles tomar las grandes decisiones con tu pareja, o primero por tu cuenta?",
      options: {
        together_start: "Juntos, desde el principio",
        decide_then_loop_in: "Decido yo y luego se lo cuento",
        fully_together: "Siempre totalmente juntos",
        settle_before_discussing: "No me gusta hablar de grandes decisiones hasta tenerlas claras",
      },
    },
    trust_how_earned: {
      prompt: "¿Cómo sueles decidir si puedes confiar en alguien?",
      options: {
        time_and_consistency: "Con tiempo y constancia",
        decide_quickly: "Bastante rápido, y luego busco motivos para cambiar de idea",
        ask_directly: "Pregunto directamente",
        watch_others: "Me fijo en cómo trata a los demás",
      },
    },
    vulnerability_crying_comfort: {
      prompt: "¿Qué tan cómodo/a te sientes dejando que alguien con quien sales te vea llorar?",
    },
    vulnerability_struggle_instinct: {
      prompt: "Cuando lo estás pasando mal, ¿qué es más cierto para ti?",
      options: {
        want_them_to_notice: "Quiero que alguien lo note sin tener que decirlo",
        tell_if_asked_struggle: "Lo cuento directamente si me preguntan",
        process_alone_struggle: "Me lo guardo hasta procesarlo a solas",
        bring_up_myself: "Lo saco yo mismo/a, sin que me pregunten",
      },
    },
    affection_words_or_actions: {
      prompt: "¿Qué va más contigo: decir lo que sientes o demostrarlo con hechos?",
      options: {
        saying_it: "Decirlo",
        showing_actions: "Demostrarlo con lo que hago",
        both_moments: "Las dos cosas, según el momento",
        neither_natural: "Ninguna me sale de forma natural",
      },
    },
    affection_say_first: {
      prompt: "¿Cómo te sientes siendo la primera persona en decir \"me importas\"?",
      options: {
        comfortable_saying: "Tranquilo/a — lo digo cuando lo siento",
        rather_wait: "Prefiero esperar a la otra persona",
        show_instead: "Lo demuestro en lugar de decirlo",
        makes_nervous: "Me pone nervioso/a de todas formas",
      },
    },
    communication_upset_instinct: {
      prompt: "Cuando estás molesto/a con alguien, ¿qué se parece más a tu instinto?",
      options: {
        say_something_soon: "Decirlo en cuanto lo noto",
        cool_down_first: "Esperar a calmarme",
        hope_they_notice: "Esperar que se dé cuenta sin decir nada",
        avoid_it: "Evitar sacar el tema",
      },
    },
    communication_needs_clarity: {
      prompt: "¿Con qué claridad sueles decir lo que necesitas en una relación?",
    },
    conflict_disagreement_style: {
      prompt: "Durante una discusión de verdad, ¿qué se parece más a tu forma de actuar?",
      options: {
        resolve_right_away: "Quiero resolverlo en el momento",
        need_space_first: "Necesito espacio antes de poder hablarlo",
        get_quiet: "Me quedo callado/a y me alejo",
        say_plainly: "Digo lo que pienso claramente, aunque haya tensión",
      },
    },
    conflict_small_things: {
      prompt: "¿Cómo te sientes al sacar algo pequeño que te molesta, antes de que crezca?",
      options: {
        say_it_early: "Prefiero decirlo pronto",
        let_it_go: "Dejo pasar las cosas pequeñas casi siempre",
        only_when_bigger: "Solo lo saco cuando ya es algo grande",
        mental_list: "Guardo una lista mental y casi nunca digo nada",
      },
    },
    reassurance_forgot_checkin: {
      prompt: "Si tu pareja olvidara avisarte de que ha llegado bien a algún sitio, ¿cómo te sentirías?",
      options: {
        wouldnt_think_twice: "Ni lo pensaría",
        little_anxious: "Algo inquieto/a hasta saber de ella",
        bother_rest_of_day: "Me molestaría el resto del día",
        wish_but_quiet: "Preferiría que se acordara, pero no diría nada",
      },
    },
    reassurance_compliments_impact: {
      prompt: "¿Cuánto cambian realmente cómo te sientes los halagos y las palabras de seguridad de tu pareja?",
    },
    uncertainty_where_i_stand: {
      prompt: "Cuando no sabes en qué punto estás con alguien, ¿qué haces?",
      options: {
        ask_directly_stand: "Pregunto directamente",
        wait_clear_own: "Espero a que se aclare solo",
        assume_worst: "Me pongo en lo peor hasta que se demuestre lo contrario",
        doesnt_bother: "No me preocupa mucho",
      },
    },
    uncertainty_others_feelings: {
      prompt: "¿Cómo llevas no saber lo que siente la otra persona?",
      options: {
        i_ask: "Pregunto",
        read_between_lines: "Leo entre líneas",
        assume_theyd_tell: "Supongo que me lo diría si importara",
        uneasy_until_known: "Me inquieta hasta que lo sé",
      },
    },
    commitment_big_words: {
      prompt: "¿Cómo te sientes usando palabras como \"siempre\" o \"para siempre\" al principio de una relación?",
      options: {
        exciting_certainty: "Me ilusiona — me gusta esa certeza",
        too_soon: "Demasiado pronto — prefiero ver cómo va",
        comforting_if_genuine: "Me reconforta, si es sincero",
        want_to_slow_down: "Me dan ganas de ir más despacio",
      },
    },
    commitment_safety: {
      prompt: "¿Qué hace que un compromiso te parezca seguro, y no una jaula?",
      options: {
        independence_within_it: "Seguir teniendo independencia dentro de él",
        consistent_effort: "Un esfuerzo constante con el tiempo",
        honesty_about_anything: "Saber que podemos ser sinceros sobre todo",
        dont_overthink: "No darle demasiadas vueltas — funciona o no funciona",
      },
    },
    boundaries_saying_no: {
      prompt: "¿Qué tan fácil te resulta decirle que no a alguien con quien estás saliendo?",
    },
    boundaries_more_time_wanted: {
      prompt: "Cuando tu pareja quiere pasar más tiempo juntos del que tú estás listo/a para dar, ¿cuál es tu instinto?",
      options: {
        say_so_honestly: "Decirlo con sinceridad, aunque sea incómodo",
        give_in_for_now: "Ceder por ahora para evitar la conversación",
        create_quiet_distance: "Crear distancia en silencio, sin decir nada",
        reassess_pace: "Replantearme si es el ritmo adecuado para mí",
      },
    },
  },
  profiles: {
    independent_connector: {
      name: "El Conector Independiente",
      descriptionTemplate:
        "Tus respuestas sugieren que valoras una conexión profunda, pero proteges mucho tu independencia. Un patrón en tus respuestas es la tendencia a dar un paso atrás justo cuando las cosas empiezan a sentirse muy cercanas — muchas veces como una forma de seguir siendo tú dentro de la relación, no por falta de interés.",
    },
    deep_connector: {
      name: "El Conector Profundo",
      descriptionTemplate:
        "Tus respuestas sugieren que confías con relativa facilidad y dejas que la gente vea tu versión real, sin filtros, una vez que estás dentro. Ser vulnerable no parece costarte mucho — de hecho, parece ser precisamente así como creas cercanía.",
    },
    selective_heart: {
      name: "El Corazón Selectivo",
      descriptionTemplate:
        "Tus respuestas sugieren que te abres poco a poco y te fijas en la constancia antes de confiar del todo. Parece menos una defensa en sí misma y más una forma de protegerte hasta que la seguridad está bien asentada — y, cuando lo está, la conexión sigue importándote muchísimo.",
    },
    secure_explorer: {
      name: "El Explorador Seguro",
      descriptionTemplate:
        "Tus respuestas sugieren un estilo centrado y poco reactivo, unido a una apertura emocional real — una combinación que hace que la cercanía nueva se sienta más como curiosidad que como riesgo. No pareces necesitar mucha confirmación para sentirte estable.",
    },
    careful_observer: {
      name: "El Observador Cuidadoso",
      descriptionTemplate:
        "Tus respuestas sugieren que observas y evalúas antes de implicarte, sobre todo cuando alguien empieza a alejarse. Acompañar la distancia del otro, en lugar de acortarla, parece ser un reflejo más natural en ti que en la mayoría.",
    },
    reassurance_seeker: {
      name: "El Buscador de Seguridad",
      descriptionTemplate:
        "Tus respuestas sugieren que te entregas del todo cuando hay conexión, y tiendes a buscar señales constantes de que es recíproca. Un patrón que vale la pena notar: tu sensación de seguridad puede depender más de lo confirmado/a que te sientes que de tu propia estabilidad.",
    },
    self_protector: {
      name: "El Autoprotector",
      descriptionTemplate:
        "Tus respuestas sugieren un fuerte instinto de guardarte tu lado emocional, sobre todo al principio. La independencia parece funcionar como una especie de aislamiento — útil para mantenerte estable, aunque a veces puede parecer más cerrado de lo que pretendes.",
    },
    balanced_connector: {
      name: "El Conector Equilibrado",
      descriptionTemplate:
        "Tus respuestas no muestran una inclinación fuerte hacia ningún extremo — pareces equilibrar conexión e independencia, apertura y cautela, de forma bastante pareja. Ese equilibrio en sí merece atención: sugiere una flexibilidad real en cómo te muestras con distintas personas y situaciones.",
    },
  },
  freeResultTemplate: {
    headline: "Tu patrón principal es:",
    insightIntro:
      "Tus respuestas sugieren una forma concreta de equilibrar cercanía y autoprotección — que influye en cómo actúas al principio de las relaciones y en cómo reaccionas cuando las cosas se intensifican.",
    lockedInsightsLabel: "Tus respuestas también revelaron 3 patrones más en tu forma de amar.",
  },
  shareTemplate: {
    shareTitleTemplate: "He descubierto mi patrón de amor:",
    shareTextTemplate: "He descubierto mi patrón de amor: {{profileName}}. Descubre el tuyo.",
  },
  tensions: {
    connection_independence: "querer una cercanía real y proteger mucho tu independencia",
    trust_low_vulnerability: "confiar con facilidad y, a la vez, mantener la guardia emocional alta",
    openness_independence: "ser emocionalmente abierto/a y, a la vez, necesitar mucho control sobre tu espacio",
    independence_low_distance_tolerance: "valorar la independencia y, a la vez, tolerar poco la distancia del otro",
  },
  sections: {
    signature: "Tu Firma",
    dominant_pattern: "Tu Patrón de Amor Dominante",
    how_you_connect: "Cómo Conectas",
    how_you_handle_closeness: "Cómo Llevas la Cercanía",
    your_independence: "Tu Independencia",
    your_vulnerability: "Tu Vulnerabilidad",
    trust_and_security: "Confianza y Seguridad",
    distance_response: "Cómo Reaccionas a la Distancia",
    communication_in_connection: "Tu Comunicación en la Relación",
    strengths: "Tus Fortalezas",
    friction_points: "Tus Posibles Puntos de Fricción",
    inner_tension: "La Tensión Dentro de Tu Perfil",
    misunderstood_aspects: "Lo Que Otros Pueden Malinterpretar de Ti",
    reflection: "Tu Reflexión Personal",
    final_note: "Nota Final",
  },
  recommendations: {
    intimacy:
      "Tus respuestas mostraron una relación interesante entre independencia y conexión. ¿Quieres explorar cómo aparece este patrón en la intimidad?",
    relationship: "¿Te da curiosidad saber cómo se desarrolla este patrón a lo largo de una relación, y no solo al principio?",
  },
};

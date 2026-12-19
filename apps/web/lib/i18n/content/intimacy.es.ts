import type { ContentOverlay } from "./types";

export const intimacyEs: ContentOverlay = {
  name: "Tu Perfil de Intimidad",
  hook: "La cercanía no es solo estar cerca: es lo que hace que quedarse se sienta seguro.",
  description: "Una conversación corta y adaptativa sobre cuánto dejas realmente que la gente se acerque, y qué hace que eso se sienta seguro.",
  landingHeadline: "Tu Perfil de Intimidad",
  landingSubheadline: "La cercanía no es solo estar cerca: es lo que hace que quedarse se sienta seguro.",
  dimensionLabels: {
    trust: "Confianza",
    vulnerability: "Vulnerabilidad",
    emotional_openness: "Apertura emocional",
    connection: "Conexión",
    security: "Seguridad",
    boundaries: "Límites",
    affection_expression: "Expresión de cariño",
    communication: "Comunicación",
    independence: "Independencia",
  },
  questions: {
    closeness_definition_intimacy: {
      prompt: "Cuando imaginas sentirte de verdad cerca de alguien, ¿qué es lo que más importa?",
      options: {
        seen_fully: "Que me vean por completo, sin editarme",
        feel_safe: "Sentirme realmente seguro/a con esa persona",
        still_myself: "Seguir sintiéndome yo mismo/a",
        mutual_effort: "Saber que lo estamos construyendo entre los dos",
      },
    },
    vulnerability_pace_scale: { prompt: "¿Con qué rapidez sueles dejar que alguien vea las partes más íntimas de quién eres?" },
    trust_extension: {
      prompt: "¿Cómo sueles decidir que alguien es seguro para abrirte?",
      options: {
        time_and_consistency: "Con tiempo y constancia",
        gut_feeling: "Por intuición, bastante rápido",
        they_open_first: "Cuando la otra persona se abre primero",
        rarely_fully_safe: "Sinceramente, casi nunca se siente del todo seguro",
      },
    },
    boundaries_scale: { prompt: "¿Qué tan claros son tus límites personales con alguien cercano?" },
    emotional_sharing_instinct: {
      prompt: "Cuando te pasa algo emocional, tu instinto con tu pareja es...",
      options: {
        share_as_it_happens: "Contarlo mientras está pasando",
        process_then_share: "Procesarlo a solas primero y luego contarlo",
        share_if_asked: "Contarlo solo si me preguntan",
        keep_it_private: "Guardármelo casi todo",
      },
    },
    affection_natural_style_intimacy: {
      prompt: "¿Cómo expresas el cariño de forma más natural cuando lo sientes?",
      options: {
        say_it_intimacy: "Lo digo directamente",
        physical_closeness: "Con cercanía física",
        quiet_consistency: "Con una presencia tranquila y constante",
        dont_show_much_intimacy: "Sinceramente, no lo muestro mucho",
      },
    },
    security_intimacy_scale: { prompt: "¿Qué tan segura se siente para ti la cercanía emocional, una vez que estás en ella?" },
    independence_within_intimacy: {
      prompt: "Incluso en tu relación más cercana, ¿qué tan importante es guardar algunas cosas solo para ti?",
      options: {
        very_important_intimacy: "Muy importante",
        somewhat_important_intimacy: "Algo importante",
        not_important_intimacy: "No tanto: me gusta compartir casi todo",
        depends_on_what: "Depende por completo de qué sea",
      },
    },
    communication_of_needs_intimacy: {
      prompt: "Cuando necesitas más cercanía de la que estás recibiendo, sueles...",
      options: {
        ask_directly_intimacy: "Pedirla directamente",
        create_opportunities: "Crear oportunidades en lugar de pedirla",
        wait_it_out_intimacy: "Esperar y confiar en que pase sola",
        pull_back_instead: "Alejarme en lugar de pedirla",
      },
    },
    connection_daily_scale: { prompt: "¿Cuánto echas de menos un contacto emocional diario con alguien cercano?" },
    boundary_pushed: {
      prompt: "Cuando alguien cruza un límite tuyo sin darse cuenta, ¿qué haces?",
      options: {
        name_it_calmly: "Lo digo con calma, en el momento",
        let_it_slide_once: "Lo dejo pasar, al menos la primera vez",
        quietly_withdraw_boundary: "Me alejo un poco, en silencio",
        rarely_notice_boundary: "Casi siempre me doy cuenta mucho después",
      },
    },
    what_makes_it_safe: {
      prompt: "¿Qué hace que la cercanía emocional se sienta realmente segura para ti, y no arriesgada?",
      options: {
        consistency_safe: "La constancia con el tiempo",
        reciprocity_safe: "Saber que es mutuo",
        control_pace_safe: "Poder controlar el ritmo",
        not_sure_safe: "Sinceramente, no siempre lo sé",
      },
    },
    affection_receiving: {
      prompt: "¿Qué tan cómodo/a te sientes recibiendo cariño, en lugar de darlo?",
      options: {
        very_comfortable_receiving: "Muy cómodo/a",
        somewhat_comfortable_receiving: "Más o menos, según de quién venga",
        a_little_awkward_receiving: "Un poco incómodo/a, la verdad",
        much_harder_than_giving: "Mucho más difícil que darlo",
      },
    },
    intimacy_open_text: { prompt: "Describe un momento en que te sentiste realmente cerca de alguien: ¿qué lo hizo posible?" },
    holding_back_open_text: { prompt: "Describe una vez en que quisiste acercarte más a alguien, pero te guardaste una parte de ti." },
    closeness_what_helped: {
      prompt: "Mirando atrás, ¿qué hizo posible exactamente esa cercanía?",
      options: {
        they_went_first: "La otra persona se abrió primero",
        enough_time_passed: "Ya había pasado suficiente tiempo",
        i_chose_to_risk_it: "Yo decidí arriesgarme",
        not_sure_what_helped: "No estoy seguro/a",
      },
    },
    closeness_how_rare: {
      prompt: "¿Has sentido ese tipo de cercanía a menudo, o pocas veces?",
      options: {
        fairly_often_close: "Bastante a menudo",
        with_a_few_people: "Con pocas personas",
        quite_rare_close: "Muy pocas veces, la verdad",
        that_was_a_first_close: "Fue casi la primera vez",
      },
    },
    holding_back_reason: {
      prompt: "¿Qué había detrás de contenerte en ese momento?",
      options: {
        fear_of_too_much: "Miedo a dar demasiado demasiado rápido",
        not_fully_safe_yet: "Todavía no se sentía del todo seguro",
        wanted_to_stay_independent: "Querer seguir siendo independiente",
        not_sure_why_held_back: "Sinceramente, no sé por qué",
      },
    },
    holding_back_pattern: {
      prompt: "¿Te pasa a menudo cuando las cosas empiezan a acercarse, o fue algo de esa persona?",
      options: {
        happens_often_held_back: "Me pasa bastante a menudo",
        specific_to_person: "Fue algo de esa situación",
        never_noticed_pattern: "Nunca he notado un patrón",
        only_with_certain_people_held: "Solo con cierto tipo de personas",
      },
    },
    trust_rarely_safe_deep_dive: {
      prompt: "¿Qué haría que la cercanía se sintiera segura de forma más constante para ti?",
      options: {
        more_time_deep: "Más tiempo antes de profundizar",
        clearer_communication_deep: "Una comunicación más clara por el camino",
        proof_over_words_deep: "Pruebas con hechos, no solo palabras",
        not_sure_would_help_deep: "Sinceramente, no lo sé",
      },
    },
    boundary_communication_scale: { prompt: "¿Con qué claridad comunicas un límite cuando notas que lo han cruzado?" },
    receiving_affection_deep_dive: {
      prompt: "¿Qué hace que recibir cariño te cueste más que darlo?",
      options: {
        feels_exposing: "Me siento expuesto/a",
        dont_know_how_to_respond: "No siempre sé cómo responder",
        waiting_for_the_catch: "Una parte de mí espera la trampa",
        not_sure_why_harder: "Sinceramente, no sé por qué",
      },
    },
    affection_pace_scale: { prompt: "¿Con qué apertura muestras cariño al principio, antes de que todo se sienta del todo seguro?" },
    independence_intimacy_deep_dive: {
      prompt: "¿Qué protege realmente para ti guardar cosas \"solo tuyas\"?",
      options: {
        sense_of_self_deep: "Tener claro quién soy",
        room_to_retreat_deep: "Espacio para retirarme si algo sale mal",
        just_preference_deep: "Sinceramente, es solo preferencia",
        not_sure_protects_deep: "No estoy seguro/a",
      },
    },
    connection_frequency_deep_dive: {
      prompt: "Si pasaras una semana sin una conexión emocional real con alguien cercano, ¿cómo te sentirías?",
      options: {
        genuinely_off_week: "Realmente descolocado/a",
        would_notice_week: "Lo notaría, pero estaría bien",
        wouldnt_think_much_week: "No le daría muchas vueltas",
        depends_on_context_week: "Depende por completo del contexto",
      },
    },
  },
  profiles: {
    deep_connector: {
      name: "El Conector Profundo",
      descriptionTemplate: "Tus respuestas sugieren que la confianza y la vulnerabilidad te salen con bastante naturalidad cuando alguien se gana un lugar en tu vida. No pareces guardarte mucho: la cercanía es algo que construyes mostrándote tal como eres.",
    },
    selective_connector: {
      name: "El Conector Selectivo",
      descriptionTemplate: "Tus respuestas sugieren límites bastante claros, pero eso no parece limitar lo mucho que conectas con quienes los atraviesan. La intimidad aparece menos veces para ti, y con más intensidad.",
    },
    trust_builder: {
      name: "El Constructor de Confianza",
      descriptionTemplate: "Tus respuestas sugieren que la cercanía tiene que ganarse poco a poco: la seguridad llega antes que la apertura real, no al revés. Pero cuando esa base existe, tus respuestas sugieren que suele mantenerse.",
    },
    private_heart: {
      name: "El Corazón Reservado",
      descriptionTemplate: "Tus respuestas sugieren que guardas gran parte de tu mundo interior para ti, con un instinto fuerte de mantener tu independencia incluso en relaciones cercanas. No tiene por qué ser desconfianza: puede ser simplemente tu forma de mantenerte centrado/a.",
    },
    open_connector: {
      name: "El Conector Abierto",
      descriptionTemplate: "Tus respuestas sugieren que expresas lo que sientes con bastante apertura, tanto emocionalmente como con cariño visible. La cercanía aparece rápido y con claridad en tu forma de demostrar que te importa alguien.",
    },
    self_protector: {
      name: "El Autoprotector",
      descriptionTemplate: "Tus respuestas sugieren un instinto fuerte de mantener la guardia alta hasta que la seguridad esté bien establecida, confiando con cautela y cuidando mucho tu independencia. Eso suele darte estabilidad, aunque puede hacer que los demás tengan que esforzarse más de lo que esperan para sentirse realmente aceptados.",
    },
    slow_opener: {
      name: "El Que Se Abre Despacio",
      descriptionTemplate: "Tus respuestas sugieren que quieres cercanía de verdad, pero necesitas un camino más largo que la mayoría para llegar a ella: los límites se aflojan poco a poco, a medida que crece la confianza, y no de golpe.",
    },
    balanced_intimate: {
      name: "El Íntimo Equilibrado",
      descriptionTemplate: "Tus respuestas no muestran una inclinación fuerte hacia ningún extremo: apertura y límites, cercanía e independencia parecen bastante equilibradas. Eso sugiere una flexibilidad real en cuánto compartes de ti, según quién tengas delante.",
    },
  },
  freeResultTemplate: {
    headline: "Tu patrón de intimidad es:",
    insightIntro: "Tus respuestas sugieren una forma concreta de construir cercanía emocional: cuánto dejas ver a los demás, y qué tiene que cumplirse antes de que eso se sienta seguro.",
    lockedInsightsLabel: "Tus respuestas también revelaron 3 patrones más en cómo vives la intimidad.",
  },
  shareTemplate: {
    shareTitleTemplate: "Descubrí mi Perfil de Intimidad INNER:",
    shareTextTemplate: "Descubrí mi Perfil de Intimidad INNER: {{profileName}}. Descubre el tuyo.",
  },
  tensions: {
    connection_high_boundaries: "querer cercanía de verdad mientras mantienes límites personales bastante firmes",
    trust_low_vulnerability: "confiar en la gente con cierta facilidad mientras mantienes tu mundo interior casi todo en privado",
  },
  sections: {
    signature: "Tu Firma INNER",
    dominant_pattern: "Tu Patrón Dominante",
    trust_and_vulnerability: "Confianza y Vulnerabilidad",
    how_closeness_feels_safe: "Qué Hace Que la Cercanía Se Sienta Segura",
    your_boundaries: "Tus Límites",
    how_you_express_affection: "Cómo Expresas el Cariño",
    communication_in_closeness: "La Comunicación en la Cercanía",
    strengths: "Tus Fortalezas",
    friction_points: "Tus Posibles Puntos de Fricción",
    inner_tension: "La Tensión Dentro de Tu Patrón",
    reflection: "Tu Reflexión Personal",
    final_note: "Nota Final INNER",
  },
  recommendations: {
    vulnerability: "Tus respuestas mostraron que la vulnerabilidad da forma a gran parte de este patrón: ¿quieres verlo completo, por sí solo?",
    connection: "¿Te da curiosidad saber qué profundiza la conexión y la atracción para ti, más allá de la cercanía emocional?",
    love: "¿Quieres ver cómo este patrón de confianza y cercanía aparece desde el principio de algo nuevo?",
  },
};

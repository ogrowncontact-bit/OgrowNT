import type { ContentOverlay } from "./types";

export const jealousyEs: ContentOverlay = {
  name: "¿Cómo Vives los Celos?",
  hook: "Todo el mundo los siente alguna vez. Lo interesante es qué haces después.",
  description: "Un test breve sobre cómo reaccionas ante la duda, las comparaciones y el miedo a perder a alguien.",
  landingHeadline: "¿Cómo Vives los Celos?",
  landingSubheadline: "Todo el mundo los siente alguna vez. Lo interesante es qué haces después.",
  dimensionLabels: {
    security: "Seguridad",
    trust: "Confianza",
    comparison: "Tendencia a compararte",
    validation: "Necesidad de validación",
    uncertainty: "Tolerancia a la duda",
    control: "Necesidad de saber",
    communication: "Comunicación",
    emotional_regulation: "Manejo de la emoción",
    independence: "Independencia",
  },
  questions: {
    scenario_closeness_with_other: {
      prompt: "Notas que alguien que te importa se está acercando mucho a otra persona. ¿Qué se parece más a tu primera reacción?",
      options: {
        curious_not_worried: "Curiosidad, pero sin preocuparme",
        want_to_understand: "Quiero entender qué hay entre ellos",
        quietly_track_it: "Empiezo a fijarme más, sin decir nada",
        feel_a_pull_of_comparison: "Me sale compararme con esa persona",
      },
    },
    uncertainty_tolerance_scale: { prompt: "¿Cómo llevas no saber exactamente en qué punto estás con alguien?" },
    trust_default: {
      prompt: "Cuando tu pareja queda con gente que no conoces, lo primero que te sale es...",
      options: {
        trust_it: "Confiar por completo",
        mildly_curious: "Algo de curiosidad, nada más",
        want_details: "Querer algunos detalles",
        assume_the_worst: "Ponerme un poco en lo peor",
      },
    },
    validation_need_scale: { prompt: "¿Cuánto necesitas oír que sigues importando, aunque nada parezca ir mal?" },
    comparison_instinct: {
      prompt: "Cuando piensas en alguien que te gusta, ¿te comparas con otras personas de su vida?",
      options: { rarely: "Casi nunca", sometimes: "A veces", often: "Bastante a menudo", constantly: "Prácticamente siempre" },
    },
    emotional_regulation_response: {
      prompt: "Cuando te entran celos, ¿qué pasa después?",
      options: {
        passes_quickly: "Se me pasan bastante rápido",
        sits_with_me_a_while: "Se me quedan dentro un buen rato",
        i_act_on_it: "Casi siempre hago algo al respecto",
        i_hide_it: "Los escondo y no digo nada",
      },
    },
    control_scale: { prompt: "¿Cuánto te gusta saber dónde está tu pareja y con quién?" },
    communication_when_uneasy: {
      prompt: "Cuando algo de la relación te inquieta, ¿qué sueles hacer?",
      options: {
        say_it_directly: "Lo digo directamente",
        hint_at_it: "Lanzo una indirecta y espero que la pille",
        keep_it_to_myself: "Me lo guardo por completo",
        ask_indirect_questions: "Hago preguntas con rodeos para tantear",
      },
    },
    independence_identity_scale: { prompt: "Vaya como vaya la relación, ¿cuánto se mantiene firme tu forma de verte?" },
    security_first_instinct: {
      prompt: "Si tu pareja menciona a su ex de forma totalmente neutra, ¿qué es lo primero que sientes?",
      options: {
        no_reaction: "Nada, de verdad",
        mild_curiosity: "Un poco de curiosidad",
        slight_tension: "Una pequeña punzada",
        need_more_context: "Ganas de que me cuente algo más",
      },
    },
    trust_rebuilding_instinct: {
      prompt: "Si tu confianza en alguien se tambaleara, ¿qué harías primero?",
      options: {
        talk_to_them: "Hablarlo con esa persona",
        watch_more_closely: "Empezar a fijarme más",
        pull_back_a_bit: "Alejarme un poco por mi cuenta",
        assume_something_is_wrong: "Dar por hecho que algo va mal",
      },
    },
    validation_from_partner: {
      prompt: "¿Cuánto cambian tu seguridad los halagos o las palabras de calma de tu pareja?",
      options: {
        changes_a_lot: "Mucho",
        changes_a_little: "Un poco",
        doesnt_change_much: "No demasiado, la verdad",
        i_dont_expect_it: "No es algo que espere",
      },
    },
    comparison_social_media: {
      prompt: "Ves que tu pareja interactúa en redes con alguien muy atractivo. ¿Qué te sale?",
      options: {
        nothing_much: "Poca cosa, la verdad",
        notice_but_let_it_go: "Lo noto y lo dejo pasar",
        feel_a_spike_i_manage: "Una punzada que me trabajo por dentro",
        feel_a_spike_i_act_on: "Una punzada que me lleva a hacer algo",
      },
    },
    control_partner_schedule: {
      prompt: "¿Cómo te sienta no saber qué va a hacer tu pareja hoy exactamente?",
      options: {
        completely_fine: "Totalmente bien",
        slightly_uneasy: "Me inquieta un poco",
        prefer_to_know: "Preferiría saberlo",
        need_to_know: "Necesito saberlo",
      },
    },
    jealousy_scenario_open: { prompt: "Cuenta un momento en que sentiste celos. ¿Qué los despertó y qué hiciste?" },
    uncertainty_open: { prompt: "Cuando no sabes lo que alguien siente por ti, ¿qué te pasa por la cabeza?" },
    jealousy_regret: {
      prompt: "Mirando atrás, ¿cómo ves la forma en que lo llevaste?",
      options: {
        wish_id_said_something: "Ojalá lo hubiera dicho en vez de guardármelo",
        wish_id_stayed_calmer: "Ojalá hubiera mantenido más la calma",
        dont_regret_it: "No me arrepiento",
        not_sure_regret: "No lo sé",
      },
    },
    jealousy_pattern_recognition: {
      prompt: "¿Te pasa a menudo o fue algo fuera de lo normal?",
      options: {
        yes_this_happens_often: "Me pasa bastante a menudo",
        only_with_certain_people: "Solo con ciertas personas",
        this_was_unusual: "Fue raro en mí",
        never_really_noticed: "Nunca me había fijado",
      },
    },
    uncertainty_coping: {
      prompt: "En momentos así, ¿qué sueles hacer?",
      options: {
        i_distract_myself: "Distraerme con otra cosa",
        i_seek_reassurance: "Buscar que me tranquilice",
        i_try_to_figure_it_out_logically: "Intentar razonarlo con lógica",
        it_consumes_me_for_a_while: "Darle vueltas durante un buen rato",
      },
    },
    uncertainty_frequency: {
      prompt: "¿Con qué frecuencia te aparece esa sensación de no saber?",
      options: { often_freq: "A menudo", occasionally_freq: "De vez en cuando", rarely_freq: "Casi nunca", this_was_a_first: "Era la primera vez" },
    },
    scenario_deep_dive: {
      prompt: "Cuando te fijas más de la cuenta, ¿qué esperas encontrar?",
      options: {
        reassurance_nothings_wrong: "La calma de ver que no pasa nada",
        evidence_id_be_right_to_worry: "Una prueba de que tenía razón, la verdad",
        just_information: "Solo información",
        not_sure_what_id_find: "No sé muy bien qué busco",
      },
    },
    control_underlying_need: {
      prompt: "¿Qué te da saber exactamente dónde está alguien?",
      options: {
        a_sense_of_safety: "Tranquilidad",
        proof_nothing_is_wrong: "La prueba de que todo va bien",
        just_habit: "La verdad, es sobre todo costumbre",
        not_sure_need: "No lo sé",
      },
    },
    comparison_deep_dive: {
      prompt: "Cuando te comparas con alguien, ¿qué sueles medir?",
      options: {
        attractiveness: "El físico",
        how_much_they_have_in_common: "Cuánto tiene en común con mi pareja",
        how_easily_they_get_along: "Lo fácil que parece que conectan",
        not_sure_what_exactly: "No sabría decirlo",
      },
    },
    regulation_after_spike: {
      prompt: "Cuando se te pasan los celos, ¿cómo te sientes por haberlos tenido?",
      options: {
        understanding_with_myself: "Lo entiendo y no me machaco",
        a_little_embarrassed: "Me da un poco de vergüenza",
        like_it_was_justified: "Creo que tenía motivos",
        i_dont_think_about_it_again: "No vuelvo a pensar en ello",
      },
    },
    security_baseline_scale: { prompt: "Cuando no pasa nada en especial, ¿cuánta calma sientes en una relación?" },
    mood_independence_scale: { prompt: "¿Cuánto se mantiene tu ánimo del día a día, vaya como vaya la relación?" },
  },
  profiles: {
    quiet_observer: {
      name: "Quien Observa en Silencio",
      descriptionTemplate:
        "Tus respuestas sugieren que, cuando algo no te cuadra, miras y reúnes pistas en lugar de decirlo. Hay mucho autocontrol en eso. La otra cara es que quien está contigo puede no enterarse de que algo te preocupaba hasta que ya lo has resuelto por tu cuenta.",
    },
    security_seeker: {
      name: "Quien Busca Calma",
      descriptionTemplate:
        "Tus respuestas sugieren que la seguridad en una relación no te viene dada: depende bastante de que te la confirmen. No es que no sepas confiar. Es una confianza que necesita recargarse de vez en cuando, en vez de darse por hecha.",
    },
    direct_communicator: {
      name: "Quien lo Dice de Frente",
      descriptionTemplate:
        "Tus respuestas sugieren que, cuando aparece una duda, la pones sobre la mesa en vez de dejarla crecer. Como además sueles mantener la calma, puedes hablar de lo que te molesta antes de que se haga grande.",
    },
    internal_processor: {
      name: "Quien lo Lleva por Dentro",
      descriptionTemplate:
        "Tus respuestas sugieren que los celos te los trabajas a solas, sin controlar la situación ni contar mucho. Pase lo que pase en la relación, la idea que tienes de ti se mantiene bastante firme.",
    },
    reassurance_seeker: {
      name: "Quien Necesita Oírlo",
      descriptionTemplate:
        "Tus respuestas sugieren que compararte y necesitar cariño te llegan juntos. Ves a otra persona, te mides con ella y, enseguida, te hace falta algo que confirme que sigues siendo importante.",
    },
    independent_observer: {
      name: "Quien Va a su Aire",
      descriptionTemplate:
        "Tus respuestas sugieren que casi nunca te mides con los demás y que mantienes tu sitio incluso en momentos que a otros les moverían el suelo. Para ti, una duda no es automáticamente una amenaza.",
    },
    trusted_connector: {
      name: "Quien Confía",
      descriptionTemplate:
        "Tus respuestas sugieren que confiar te sale con bastante naturalidad y que no saber cada detalle te cuesta poco. Eso deja sitio para que tu pareja tenga su mundo sin que lo vivas como un peligro.",
    },
    uncertainty_sensitive: {
      name: "Quien no Soporta la Duda",
      descriptionTemplate:
        "Tus respuestas sugieren que no saber es de las cosas que más te cuestan. Cuando algo queda en el aire, tu impulso es resolverlo cuanto antes, casi siempre buscando más información o más control.",
    },
  },
  freeResultTemplate: {
    headline: "Tu forma de vivir los celos:",
    insightIntro: "Tus respuestas muestran una forma concreta de reaccionar ante la duda y las comparaciones. Merece la pena entenderla, no juzgarla.",
    lockedInsightsLabel: "Tus respuestas también muestran 3 patrones más.",
  },
  shareTemplate: {
    shareTitleTemplate: "He descubierto cómo vivo los celos:",
    shareTextTemplate: "He descubierto cómo vivo los celos: {{profileName}}. ¿Y tú?",
  },
  tensions: {
    trust_high_control: "sentir que confías con facilidad y, a la vez, querer saber bastante de lo que pasa",
    comparison_low_validation_awareness: "compararte a menudo y, a la vez, no decir cuánto cariño te hace falta",
  },
  sections: {
    signature: "Tu Forma de Vivir los Celos",
    dominant_pattern: "Lo Que Más Pesa en Ti",
    what_triggers_it: "Qué los Despierta",
    how_you_process: "Cómo los Llevas por Dentro",
    communication_style: "Cómo los Cuentas",
    trust_and_comparison: "Confianza y Comparaciones",
    boundaries_and_control: "Límites y Necesidad de Saber",
    strengths: "Lo Que Haces Bien",
    friction_points: "Dónde Puede Complicarse",
    inner_tension: "La Tensión Que Llevas Dentro",
    reflection: "Preguntas Para Ti",
    final_note: "Para Terminar",
  },
  recommendations: {
    relationship: "Tus respuestas hablan de dudas y de necesitar saber. ¿Quieres ver cómo aparece eso en toda una relación?",
    intimacy: "Confiar parece salirte con naturalidad. ¿Quieres ver cómo se nota eso en la intimidad?",
  },
};

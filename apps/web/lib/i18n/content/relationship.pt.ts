import type { ContentOverlay } from "./types";

export const relationshipPt: ContentOverlay = {
  name: "Seu Padrão nos Relacionamentos",
  hook: "O padrão não está em um relacionamento só — está na forma que eles sempre acabam tomando.",
  description: "Uma conversa curta e adaptativa sobre a dinâmica que você tende a construir quando um relacionamento se firma.",
  landingHeadline: "Seu Padrão nos Relacionamentos",
  landingSubheadline: "O padrão não está em um relacionamento só — está na forma que eles sempre acabam tomando.",
  dimensionLabels: {
    connection: "Conexão",
    security: "Segurança",
    independence: "Independência",
    trust: "Confiança",
    conflict: "Conflito",
    communication: "Comunicação",
    emotional_openness: "Abertura emocional",
    expectations: "Expectativas",
  },
  questions: {
    conflict_response: {
      prompt: "Quando uma discussão começa a esquentar, o que você costuma fazer?",
      options: {
        push_through: "Sigo até resolver",
        need_pause: "Preciso de uma pausa antes de continuar",
        smooth_over: "Tento acalmar tudo rápido",
        withdraw: "Fico quieto(a) e me afasto",
      },
    },
    relationship_rhythm: {
      prompt: "Quando um relacionamento se firma, ele costuma parecer...",
      options: {
        steady: "Um ritmo estável e previsível",
        cycles: "Ciclos de proximidade e distância",
        constant_renegotiation: "Algo que estamos sempre renegociando",
        whatever_they_need: "O que a outra pessoa precisar que seja",
      },
    },
    expectations_scale: { prompt: "O quanto você entra num relacionamento com uma ideia clara de como as coisas \"deveriam\" acontecer?" },
    trust_pace: {
      prompt: "Com que rapidez você costuma confiar de verdade num par?",
      options: {
        quickly: "Bem rápido",
        gradually: "Aos poucos, conforme as coisas vão bem",
        only_after_proof: "Só depois que é provado",
        rarely_fully: "Quase nunca por completo, pra ser sincero(a)",
      },
    },
    decision_making_together: {
      prompt: "Na hora de tomar uma decisão grande juntos, você...",
      options: {
        lead: "Quer conduzir o processo",
        follow: "Prefere seguir a outra pessoa",
        split: "Insiste numa divisão meio a meio de verdade",
        avoid: "Evita decidir o máximo possível",
      },
    },
    security_scale: { prompt: "O quanto você depende de as coisas continuarem previsíveis pra se sentir seguro(a) num relacionamento?" },
    when_things_change: {
      prompt: "Quando a dinâmica de um relacionamento muda de repente, você se sente...",
      options: {
        adaptable: "Adaptável — vou junto",
        unsettled: "Inquieto(a) até as coisas se acertarem",
        want_explanation: "Precisando de uma explicação",
        curious: "Curioso(a) pra ver aonde vai dar",
      },
    },
    expressing_needs: {
      prompt: "Quando algo te incomoda num relacionamento, você costuma...",
      options: {
        direct: "Falar diretamente, na hora",
        right_moment: "Esperar o momento certo",
        hope_notice: "Torcer pra pessoa perceber sozinha",
        indirect: "Tocar no assunto de forma indireta",
      },
    },
    emotional_openness_scale: { prompt: "Com que abertura você mostra o que realmente está sentindo pro seu par, na hora?" },
    independence_within_relationship: {
      prompt: "Dentro de um relacionamento, quão importante é manter partes da sua vida separadas?",
      options: {
        very: "Muito — preciso dessa separação",
        somewhat: "Um pouco, junto com uma união de verdade",
        not_much: "Pouco — prefiro construir quase tudo juntos",
        depends_relationship: "Depende totalmente do relacionamento",
      },
    },
    what_relationships_owe: {
      prompt: "O que você acredita que um relacionamento de verdade te deve?",
      options: {
        consistency: "Constância",
        honesty: "Sinceridade, mesmo quando é desconfortável",
        nothing_fixed: "Nada fixo — ele tem que ganhar a própria forma",
        effort_matching_mine: "Um esforço à altura do meu",
      },
    },
    handling_uncertainty_status: {
      prompt: "Se você não soubesse em que pé está um relacionamento, o que faria?",
      options: {
        ask_directly: "Perguntaria diretamente",
        wait_for_clarity: "Esperaria ficar claro sozinho",
        assume_the_worst: "Pensaria o pior até saber o contrário",
        stay_and_watch: "Ficaria por perto, atento(a) aos sinais",
      },
    },
    power_balance: {
      prompt: "Nos seus relacionamentos, você costuma se sentir...",
      options: {
        matched: "Em pé de igualdade",
        gives_more: "Quem dá mais",
        holds_more: "Quem tem mais controle",
        depends_person: "Depende totalmente da pessoa",
      },
    },
    expectations_disappointment: {
      prompt: "Quando um relacionamento não corresponde ao que você esperava, qual é a reação mais próxima da sua?",
      options: {
        adjust_expectations: "Ajusto o que eu esperava",
        feel_let_down: "Me sinto realmente decepcionado(a)",
        talk_about_it: "Falo sobre isso e converso",
        quietly_disengage: "Começo a me desligar em silêncio",
      },
    },
    long_term_open_text: { prompt: "Descreva um padrão nos relacionamentos que você sempre percebe em si — bom ou ruim." },
    what_makes_it_last: { prompt: "O que fez um relacionamento parecer que estava realmente dando certo, pra você?" },
    what_triggers_pattern: {
      prompt: "O que costuma ativar esse padrão em você?",
      options: {
        feeling_unheard: "Não me sentir ouvido(a)",
        feeling_controlled: "Me sentir controlado(a) demais",
        uncertain_footing: "Não saber em que pé as coisas estão",
        not_sure_trigger: "Não tenho certeza",
      },
    },
    how_pattern_started: {
      prompt: "Isso parece um padrão que você aprendeu cedo, ou algo mais recente?",
      options: {
        goes_back: "Vem de muito tempo",
        recent: "Tem aparecido mais recentemente",
        both_pattern: "Um pouco dos dois",
        never_thought: "Nunca pensei nisso de verdade",
      },
    },
    lasting_when_hard: {
      prompt: "O que manteve tudo funcionando quando as coisas ficaram realmente difíceis?",
      options: {
        staying_through_conflict: "Continuar ali mesmo no conflito",
        giving_each_other_space: "Dar espaço um pro outro quando precisava",
        clear_communication_lasting: "Simplesmente conversar com clareza",
        consistency_over_time: "Constância, por muito tempo",
      },
    },
    lasting_alone_or_together: {
      prompt: "Essa sensação veio de algo que vocês construíram juntos, ou de algo que cada um trouxe por conta própria?",
      options: {
        built_together: "Construímos juntos, de propósito",
        each_did_their_part: "Cada um fez a sua parte",
        just_happened: "Sinceramente, simplesmente aconteceu",
        still_figuring_out: "Ainda estou tentando entender",
      },
    },
    withdraw_deep_dive: {
      prompt: "Quando você fica quieto(a) numa discussão, o que costuma estar acontecendo por dentro?",
      options: {
        need_time: "Preciso mesmo de tempo pra pensar",
        afraid_of_saying_wrong: "Tenho medo de falar a coisa errada",
        dont_see_point: "Não vejo sentido em continuar",
        waiting_them_out: "Estou esperando a pessoa dar o primeiro passo",
      },
    },
    expectations_origin: {
      prompt: "De onde você acha que vem a sua ideia de como os relacionamentos \"deveriam\" ser?",
      options: {
        past_relationships: "De relacionamentos passados",
        what_ive_observed: "Do que eu vi ao meu redor",
        what_i_need_to_feel_safe: "Do que eu preciso pra me sentir seguro(a)",
        not_sure_origin: "Não tenho certeza",
      },
    },
    trust_rebuilding: {
      prompt: "Se a confiança fosse quebrada, o que mais importaria pra reconstruí-la?",
      options: {
        consistent_actions: "Atitudes constantes ao longo do tempo",
        honest_conversation_rebuild: "Uma conversa sincera e direta",
        time_and_distance: "Tempo e um pouco de distância primeiro",
        not_sure_itd_rebuild: "Não sei se ela se reconstruiria por completo",
      },
    },
    checking_in_scale: { prompt: "O quanto você procura saber como o relacionamento está, em vez de achar que está tudo bem?" },
    conflict_after_effects: {
      prompt: "Depois que um conflito se resolve, como você costuma se sentir em relação ao relacionamento?",
      options: {
        stronger: "Mais forte, sinceramente",
        relieved_but_wary: "Aliviado(a), mas um pouco desconfiado(a)",
        same_as_before: "Mais ou menos igual a antes",
        avoid_thinking_about_it: "Tento não pensar muito nisso",
      },
    },
    independence_partner_response: {
      prompt: "Como você se sente quando o seu par precisa de bastante tempo sozinho?",
      options: {
        respect_it: "Respeito, sem ficar interpretando",
        take_it_personally: "Às vezes levo pro lado pessoal",
        match_it: "Aproveito pra ter o meu tempo também",
        depends_on_context: "Depende do contexto",
      },
    },
  },
  profiles: {
    secure_connector: {
      name: "O Conector Seguro",
      descriptionTemplate: "Suas respostas sugerem que, pra você, os relacionamentos se acomodam em algo estável, e não em algo que precisa ser administrado. A segurança não parece depender muito de confirmação — ela vem de uma sensação firme de que está tudo bem até que se prove o contrário.",
    },
    independent_partner: {
      name: "O Parceiro Independente",
      descriptionTemplate: "Suas respostas sugerem que você mantém uma noção clara de si dentro do relacionamento, deixando partes reais da sua vida separadas em vez de se fundir por completo. Isso não parece custar conexão — parece mais uma condição pra ela ser sustentável.",
    },
    careful_investor: {
      name: "O Investidor Cuidadoso",
      descriptionTemplate: "Suas respostas sugerem que você confia devagar e espera um padrão bem claro do relacionamento antes de se entregar de vez. Mas, quando esse padrão é atingido, suas respostas sugerem que o investimento costuma ser real e duradouro, nada pela metade.",
    },
    intense_connector: {
      name: "O Conector Intenso",
      descriptionTemplate: "Suas respostas sugerem que você entra nos relacionamentos querendo profundidade e com uma imagem bem específica de como isso deveria ser. Quando a realidade não bate com essa imagem, suas respostas sugerem que isso pesa como uma decepção real, não um pequeno ajuste.",
    },
    reassurance_seeker: {
      name: "O Que Busca Segurança",
      descriptionTemplate: "Suas respostas sugerem que você se entrega por inteiro à conexão, mas sua sensação de segurança parece depender de quanto você tem certeza de onde as coisas estão — mais do que da sua própria estabilidade. A incerteza sobre o relacionamento parece custar mais pra você do que pra outras pessoas.",
    },
    self_protector: {
      name: "O Autoprotetor",
      descriptionTemplate: "Suas respostas sugerem um instinto forte de manter o próprio chão dentro do relacionamento, confiando com cautela e guardando seus sentimentos pra si. A independência parece funcionar como proteção — útil pra se manter estável, mas talvez custosa pra quanto o relacionamento consegue se abrir.",
    },
    observant_partner: {
      name: "O Parceiro Observador",
      descriptionTemplate: "Suas respostas sugerem que você não carrega um roteiro fixo de como um relacionamento deveria ser — você parece notar o que está realmente acontecendo e reagir a isso, em vez de comparar com um ideal. Isso costuma te deixar bem tranquilo(a) com as mudanças normais de qualquer relação.",
    },
    balanced_partner: {
      name: "O Parceiro Equilibrado",
      descriptionTemplate: "Suas respostas não mostram uma inclinação forte pra nenhum extremo — conexão e independência, confiança e cautela parecem bem equilibradas. Esse equilíbrio sugere uma adaptabilidade real no jeito como você se mostra em relacionamentos diferentes.",
    },
  },
  freeResultTemplate: {
    headline: "Seu padrão nos relacionamentos é:",
    insightIntro: "Suas respostas sugerem um jeito específico de lidar com proximidade, conflito e expectativas nos relacionamentos — um jeito que provavelmente se repete mais do que você já percebeu.",
    lockedInsightsLabel: "Suas respostas também revelaram mais 3 padrões no jeito como você vive os relacionamentos.",
  },
  shareTemplate: {
    shareTitleTemplate: "Descobri meu Padrão nos Relacionamentos INNER:",
    shareTextTemplate: "Descobri meu Padrão nos Relacionamentos INNER: {{profileName}}. Descubra o seu.",
  },
  tensions: {
    connection_independence: "querer proximidade de verdade enquanto mantém uma independência real",
    expectations_low_security: "esperar um padrão claro do relacionamento enquanto se sente inseguro(a) sobre onde está",
  },
  sections: {
    signature: "Sua Assinatura INNER",
    dominant_pattern: "Seu Padrão Dominante",
    how_you_connect: "Como Você Se Conecta",
    security_and_expectations: "O Que Segurança Significa Pra Você",
    your_independence: "Sua Independência",
    trust_in_relationships: "Como Você Confia",
    communication_and_conflict: "Comunicação e Conflito",
    strengths: "Seus Pontos Fortes",
    friction_points: "Seus Possíveis Pontos de Atrito",
    inner_tension: "A Tensão Dentro do Seu Padrão",
    reflection: "Sua Reflexão Pessoal",
    final_note: "Nota Final INNER",
  },
  recommendations: {
    communication: "Suas respostas tocaram em quão diretamente você se comunica num relacionamento — quer ver o padrão completo por trás disso?",
    love: "Curioso(a) pra ver como esse padrão aparece logo no começo, e não só quando as coisas se firmam?",
    intimacy: "Suas respostas sugerem que a confiança vem com certa naturalidade pra você — quer ver como isso se estende pra intimidade emocional?",
  },
};

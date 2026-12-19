import type { ContentOverlay } from "./types";

export const intimacyPt: ContentOverlay = {
  name: "Seu Perfil de Intimidade",
  hook: "Proximidade não é só estar perto — é o que faz ficar parecer seguro.",
  description: "Uma conversa curta e adaptativa sobre o quanto você realmente deixa as pessoas chegarem perto, e o que faz isso parecer seguro.",
  landingHeadline: "Seu Perfil de Intimidade",
  landingSubheadline: "Proximidade não é só estar perto — é o que faz ficar parecer seguro.",
  dimensionLabels: {
    trust: "Confiança",
    vulnerability: "Vulnerabilidade",
    emotional_openness: "Abertura emocional",
    connection: "Conexão",
    security: "Segurança",
    boundaries: "Limites",
    affection_expression: "Expressão de carinho",
    communication: "Comunicação",
    independence: "Independência",
  },
  questions: {
    closeness_definition_intimacy: {
      prompt: "Quando você imagina se sentir realmente próximo(a) de alguém, o que mais importa?",
      options: {
        seen_fully: "Ser visto(a) por inteiro, sem me editar",
        feel_safe: "Me sentir realmente seguro(a) com a pessoa",
        still_myself: "Continuar me sentindo eu mesmo(a)",
        mutual_effort: "Saber que isso está sendo construído pelos dois",
      },
    },
    vulnerability_pace_scale: { prompt: "Com que rapidez você costuma deixar alguém ver as partes mais íntimas de quem você é?" },
    trust_extension: {
      prompt: "Como você costuma decidir que alguém é seguro pra você se abrir?",
      options: {
        time_and_consistency: "Com tempo e constância",
        gut_feeling: "Pela intuição, bem rápido",
        they_open_first: "Quando a pessoa se abre primeiro",
        rarely_fully_safe: "Sinceramente, quase nunca parece totalmente seguro",
      },
    },
    boundaries_scale: { prompt: "Quão claros são os seus limites pessoais com alguém próximo?" },
    emotional_sharing_instinct: {
      prompt: "Quando algo emocional está acontecendo com você, seu instinto com o par é...",
      options: {
        share_as_it_happens: "Contar enquanto está acontecendo",
        process_then_share: "Processar sozinho(a) primeiro, depois contar",
        share_if_asked: "Contar só se perguntarem",
        keep_it_private: "Guardar quase tudo pra mim",
      },
    },
    affection_natural_style_intimacy: {
      prompt: "Como você expressa carinho de forma mais natural quando sente?",
      options: {
        say_it_intimacy: "Falo diretamente",
        physical_closeness: "Pela proximidade física",
        quiet_consistency: "Com uma presença calma e constante",
        dont_show_much_intimacy: "Sinceramente, não demonstro muito",
      },
    },
    security_intimacy_scale: { prompt: "Quão segura a proximidade emocional costuma parecer pra você, quando já está nela?" },
    independence_within_intimacy: {
      prompt: "Mesmo na sua relação mais próxima, quão importante é manter algumas coisas só suas?",
      options: {
        very_important_intimacy: "Muito importante",
        somewhat_important_intimacy: "Um pouco importante",
        not_important_intimacy: "Nem tanto — gosto de dividir quase tudo",
        depends_on_what: "Depende totalmente do que for",
      },
    },
    communication_of_needs_intimacy: {
      prompt: "Quando você precisa de mais proximidade do que está recebendo, você tende a...",
      options: {
        ask_directly_intimacy: "Pedir diretamente",
        create_opportunities: "Criar oportunidades em vez de pedir",
        wait_it_out_intimacy: "Esperar e torcer pra acontecer naturalmente",
        pull_back_instead: "Me afastar em vez de pedir",
      },
    },
    connection_daily_scale: { prompt: "O quanto você sente falta de um contato emocional diário com alguém próximo?" },
    boundary_pushed: {
      prompt: "Quando alguém passa de um limite seu sem perceber, o que você faz?",
      options: {
        name_it_calmly: "Falo com calma, na hora",
        let_it_slide_once: "Deixo passar, pelo menos na primeira vez",
        quietly_withdraw_boundary: "Me afasto um pouco, em silêncio",
        rarely_notice_boundary: "Quase sempre só percebo bem depois",
      },
    },
    what_makes_it_safe: {
      prompt: "O que faz a proximidade emocional parecer realmente segura pra você, e não arriscada?",
      options: {
        consistency_safe: "Constância ao longo do tempo",
        reciprocity_safe: "Saber que é recíproco",
        control_pace_safe: "Poder controlar o ritmo",
        not_sure_safe: "Sinceramente, nem sempre sei",
      },
    },
    affection_receiving: {
      prompt: "Quão à vontade você fica recebendo carinho, em vez de dar?",
      options: {
        very_comfortable_receiving: "Muito à vontade",
        somewhat_comfortable_receiving: "Mais ou menos, depende de quem vem",
        a_little_awkward_receiving: "Um pouco sem jeito, pra ser sincero(a)",
        much_harder_than_giving: "Muito mais difícil do que dar",
      },
    },
    intimacy_open_text: { prompt: "Descreva um momento em que você se sentiu realmente próximo(a) de alguém — o que tornou isso possível?" },
    holding_back_open_text: { prompt: "Descreva uma vez em que você quis ficar mais perto de alguém, mas segurou uma parte de você." },
    closeness_what_helped: {
      prompt: "Olhando pra trás, o que exatamente tornou essa proximidade possível?",
      options: {
        they_went_first: "A pessoa se abriu primeiro",
        enough_time_passed: "Já tinha passado tempo suficiente",
        i_chose_to_risk_it: "Eu escolhi arriscar",
        not_sure_what_helped: "Não tenho certeza",
      },
    },
    closeness_how_rare: {
      prompt: "Esse tipo de proximidade é algo que você sentiu muitas vezes, ou poucas?",
      options: {
        fairly_often_close: "Com bastante frequência",
        with_a_few_people: "Com poucas pessoas",
        quite_rare_close: "Bem raro, sinceramente",
        that_was_a_first_close: "Foi quase a primeira vez",
      },
    },
    holding_back_reason: {
      prompt: "O que estava por trás de você se segurar naquele momento?",
      options: {
        fear_of_too_much: "Medo de dar demais rápido demais",
        not_fully_safe_yet: "Ainda não parecia totalmente seguro",
        wanted_to_stay_independent: "Querer continuar independente",
        not_sure_why_held_back: "Sinceramente, não sei por quê",
      },
    },
    holding_back_pattern: {
      prompt: "Isso acontece com frequência quando as coisas começam a ficar próximas, ou foi só com aquela pessoa?",
      options: {
        happens_often_held_back: "Acontece com bastante frequência",
        specific_to_person: "Pareceu coisa daquela situação",
        never_noticed_pattern: "Nunca reparei num padrão",
        only_with_certain_people_held: "Só com certo tipo de pessoa",
      },
    },
    trust_rarely_safe_deep_dive: {
      prompt: "O que faria a proximidade parecer segura com mais constância pra você?",
      options: {
        more_time_deep: "Mais tempo antes de aprofundar",
        clearer_communication_deep: "Comunicação mais clara no caminho",
        proof_over_words_deep: "Provas em atitudes, não só palavras",
        not_sure_would_help_deep: "Sinceramente, não sei",
      },
    },
    boundary_communication_scale: { prompt: "Com que clareza você comunica um limite quando percebe que ele foi ultrapassado?" },
    receiving_affection_deep_dive: {
      prompt: "O que torna receber carinho mais difícil do que dar, pra você?",
      options: {
        feels_exposing: "Me sinto exposto(a)",
        dont_know_how_to_respond: "Nem sempre sei como reagir",
        waiting_for_the_catch: "Uma parte de mim fica esperando a pegadinha",
        not_sure_why_harder: "Sinceramente, não sei por quê",
      },
    },
    affection_pace_scale: { prompt: "Quão abertamente você demonstra carinho no começo, antes de as coisas parecerem totalmente seguras?" },
    independence_intimacy_deep_dive: {
      prompt: "O que manter coisas \"só suas\" protege, de verdade, pra você?",
      options: {
        sense_of_self_deep: "Uma noção clara de quem eu sou",
        room_to_retreat_deep: "Espaço pra recuar se algo der errado",
        just_preference_deep: "Sinceramente, é só preferência",
        not_sure_protects_deep: "Não tenho certeza",
      },
    },
    connection_frequency_deep_dive: {
      prompt: "Se você passasse uma semana sem uma conexão emocional real com alguém próximo, como se sentiria?",
      options: {
        genuinely_off_week: "Realmente fora do eixo",
        would_notice_week: "Eu notaria, mas ficaria bem",
        wouldnt_think_much_week: "Nem pensaria muito nisso",
        depends_on_context_week: "Depende totalmente do contexto",
      },
    },
  },
  profiles: {
    deep_connector: {
      name: "O Conector Profundo",
      descriptionTemplate: "Suas respostas sugerem que confiança e vulnerabilidade vêm com certa naturalidade quando alguém conquista um lugar na sua vida. Você não parece se segurar muito — a proximidade parece ser algo que você constrói aparecendo como você é.",
    },
    selective_connector: {
      name: "O Conector Seletivo",
      descriptionTemplate: "Suas respostas sugerem limites bem claros, mas isso não parece limitar o quanto você se conecta com quem passa por eles. A intimidade aparece menos vezes pra você, e com mais intensidade.",
    },
    trust_builder: {
      name: "O Construtor de Confiança",
      descriptionTemplate: "Suas respostas sugerem que a proximidade precisa ser conquistada aos poucos — a segurança vem antes da abertura de verdade, não o contrário. Mas, quando essa base existe, suas respostas sugerem que ela tende a durar.",
    },
    private_heart: {
      name: "O Coração Reservado",
      descriptionTemplate: "Suas respostas sugerem que você guarda boa parte do seu mundo interior pra si, com um instinto forte de manter a independência mesmo em relações próximas. Isso não é necessariamente desconfiança — pode ser só o jeito que você se mantém centrado(a).",
    },
    open_connector: {
      name: "O Conector Aberto",
      descriptionTemplate: "Suas respostas sugerem que você expressa o que sente com bastante abertura, tanto emocionalmente quanto com carinho visível. A proximidade aparece rápido e com clareza no jeito como você demonstra cuidado.",
    },
    self_protector: {
      name: "O Autoprotetor",
      descriptionTemplate: "Suas respostas sugerem um instinto forte de manter a guarda alta até a segurança estar bem estabelecida, confiando com cautela e preservando bastante a independência. Isso costuma te manter estável, mas pode fazer os outros se esforçarem mais do que esperam pra se sentirem realmente aceitos.",
    },
    slow_opener: {
      name: "O Que Se Abre Devagar",
      descriptionTemplate: "Suas respostas sugerem que você quer proximidade de verdade, mas precisa de um caminho mais longo do que a maioria pra chegar lá — os limites se afrouxam aos poucos, conforme a confiança cresce, e não de uma vez.",
    },
    balanced_intimate: {
      name: "O Íntimo Equilibrado",
      descriptionTemplate: "Suas respostas não mostram uma inclinação forte pra nenhum extremo — abertura e limites, proximidade e independência parecem bem equilibradas. Isso sugere uma flexibilidade real no quanto de si você compartilha, dependendo de quem está na sua frente.",
    },
  },
  freeResultTemplate: {
    headline: "Seu padrão de intimidade é:",
    insightIntro: "Suas respostas sugerem um jeito específico de construir proximidade emocional — o quanto você deixa as pessoas verem, e o que precisa ser verdade antes disso parecer seguro.",
    lockedInsightsLabel: "Suas respostas também revelaram mais 3 padrões no jeito como você vive a intimidade.",
  },
  shareTemplate: {
    shareTitleTemplate: "Descobri meu Perfil de Intimidade INNER:",
    shareTextTemplate: "Descobri meu Perfil de Intimidade INNER: {{profileName}}. Descubra o seu.",
  },
  tensions: {
    connection_high_boundaries: "querer proximidade de verdade enquanto mantém limites pessoais bem firmes",
    trust_low_vulnerability: "confiar nas pessoas com certa facilidade enquanto mantém seu mundo interior quase todo reservado",
  },
  sections: {
    signature: "Sua Assinatura INNER",
    dominant_pattern: "Seu Padrão Dominante",
    trust_and_vulnerability: "Confiança e Vulnerabilidade",
    how_closeness_feels_safe: "O Que Faz a Proximidade Parecer Segura",
    your_boundaries: "Seus Limites",
    how_you_express_affection: "Como Você Expressa Carinho",
    communication_in_closeness: "Comunicação na Proximidade",
    strengths: "Seus Pontos Fortes",
    friction_points: "Seus Possíveis Pontos de Atrito",
    inner_tension: "A Tensão Dentro do Seu Padrão",
    reflection: "Sua Reflexão Pessoal",
    final_note: "Nota Final INNER",
  },
  recommendations: {
    vulnerability: "Suas respostas mostraram que a vulnerabilidade molda boa parte desse padrão — quer ver isso por inteiro, sozinho?",
    connection: "Curioso(a) pra saber o que aprofunda a conexão e a atração pra você, além da proximidade emocional?",
    love: "Quer ver como esse padrão de confiança e proximidade aparece logo no começo de algo novo?",
  },
};

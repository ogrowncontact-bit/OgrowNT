import type { ContentOverlay } from "./types";

export const lovePt: ContentOverlay = {
  name: "Como Você Ama?",
  hook: "Existe um padrão no jeito que você ama — e quase ninguém já viu o seu escrito.",
  description: "Uma conversa curta e adaptativa sobre como você se conecta, se protege e se comporta quando as coisas ficam próximas.",
  landingHeadline: "Como Você Ama?",
  landingSubheadline: "Existe um padrão no jeito que você ama — e quase ninguém já viu o seu escrito.",
  dimensionLabels: {
    connection: "Conexão",
    independence: "Independência",
    trust: "Confiança",
    vulnerability: "Vulnerabilidade",
    emotional_openness: "Abertura emocional",
    validation: "Necessidade de validação",
    security: "Segurança",
    conflict: "Evitar o conflito",
    affection_expression: "Expressão de carinho",
    distance_response: "Reação à distância",
  },
  questions: {
    attraction_first_feeling: {
      prompt: "Quando você começa a se interessar por alguém, o que parece mais natural pra você?",
      options: {
        want_more_time: "Quero passar mais tempo com a pessoa",
        keep_routine: "Gosto dela, mas mantenho minha rotina normal",
        observe_first: "Observo com cuidado antes de me abrir",
        keep_private: "Costumo guardar meus sentimentos pra mim",
      },
    },
    closeness_definition: {
      prompt: "Quando você imagina estar realmente próximo de alguém, o que mais importa?",
      options: {
        emotionally_safe: "Me sentir emocionalmente seguro(a)",
        fully_myself: "Ser totalmente eu mesmo(a), sem filtro",
        wont_leave: "Saber que a pessoa não vai embora",
        own_space: "Ter espaço pra ser independente também",
      },
    },
    closeness_reaction: {
      prompt: "Como você costuma reagir quando alguém fica emocionalmente distante?",
      options: {
        move_closer: "Tento me reaproximar",
        give_space: "Dou espaço pra pessoa",
        pretend_fine: "Finjo que não me incomoda",
        become_uncertain: "Começo a me perguntar o que mudou",
      },
    },
    independence_scale: {
      prompt: "Numa semana normal, quanto tempo totalmente sozinho(a) você precisa pra se sentir você mesmo(a)?",
    },
    trust_default: {
      prompt: "Quando alguém novo demonstra interesse real em você, seu primeiro instinto é...",
      options: {
        lean_in: "Me aproximo com curiosidade",
        wait_observe: "Espero e observo antes de me abrir",
        skeptical: "Procuro motivos pra não ser verdade",
        flattered_cautious: "Fico lisonjeado(a), mas com cautela",
      },
    },
    vulnerability_default: {
      prompt: "Quando algo te incomoda, qual a chance de você falar com a pessoa envolvida?",
      options: {
        tell_directly: "Muito alta — eu mesmo(a) puxo o assunto",
        tell_if_asked: "Só se ela perguntar",
        process_alone: "Prefiro resolver sozinho(a) primeiro",
        rarely_tell: "Raramente — guardo quase tudo pra mim",
      },
    },
    affection_natural_style: {
      prompt: "Qual o jeito mais natural de você mostrar que se importa com alguém?",
      options: {
        say_it: "Eu falo diretamente",
        show_through_actions: "Com pequenas atitudes constantes",
        quality_time: "Arrumando tempo pra pessoa",
        dont_show_much: "Sinceramente, não demonstro muito",
      },
    },
    asking_for_needs: {
      prompt: "Quando você precisa de algo de alguém próximo, você costuma...",
      options: {
        ask_directly: "Pedir diretamente",
        hint_and_hope: "Dar indiretas e torcer pra pessoa perceber",
        handle_myself: "Resolver sozinho(a)",
        avoid_asking: "Evitar tocar no assunto",
      },
    },
    after_argument: {
      prompt: "Depois de uma discussão com alguém próximo, o que você quer primeiro?",
      options: {
        reconnect: "Fazer as pazes rápido",
        time_apart: "Um tempo separado pra processar",
        reassurance: "Ter certeza de que está tudo bem entre nós",
        understand: "Entender exatamente o que deu errado",
      },
    },
    reassurance_need: {
      prompt: "Com que frequência você sente necessidade de confirmar que alguém ainda quer você por perto?",
    },
    new_relationship_pace: {
      prompt: "Quando algo novo começa a andar rápido, você se sente...",
      options: {
        excited: "Animado(a) — gosto do rumo",
        cautious: "Cauteloso(a) — prefiro ir devagar",
        excited_nervous: "Animado(a) e nervoso(a) ao mesmo tempo",
        red_flags: "Começo a procurar sinais de alerta",
      },
    },
    closeness_dependency: {
      prompt: "Descreva uma situação em que você quis se aproximar de alguém, mas decidiu se segurar.",
    },
    uncertainty_response: {
      prompt: "Quando você se sente inseguro(a) emocionalmente em relação a alguém, o que costuma fazer?",
    },
    connection_contradiction_check: {
      prompt: "Qual situação parece mais com você? Às vezes a gente muda dependendo da relação.",
      options: {
        lean_closeness: "Na maior parte do tempo, tendo a querer proximidade",
        lean_space: "Na maior parte do tempo, tendo a precisar de espaço",
        depends_on_person: "Depende mesmo da pessoa e do momento",
      },
    },
    protect_what: {
      prompt: "Quando você começa a se afastar, o que costuma estar tentando proteger?",
      options: {
        my_independence: "Minha independência",
        my_emotions: "Minhas emoções",
        my_control: "Minha sensação de controle",
        from_rejection: "Eu mesmo(a), da rejeição",
        not_sure: "Não tenho certeza",
        something_else: "Outra coisa",
      },
    },
    independence_after_connection: {
      prompt: "Depois de um período de conexão muito intensa, o que costuma acontecer com você?",
      options: {
        want_more: "Quero ainda mais proximidade",
        need_space: "Começo a precisar de espaço",
        steady: "Me sinto estável de qualquer jeito",
        worry: "Começo a ter medo de que não dure",
      },
    },
    trust_when_hurt: {
      prompt: "Se alguém em quem você confiava te decepcionasse, o que reconstruiria sua confiança mais rápido?",
      options: {
        consistency: "Constância ao longo do tempo",
        honest_conversation: "Uma conversa honesta e aberta",
        proof_actions: "A pessoa provar com atitudes, não palavras",
        not_sure_trust: "Não sei se voltaria a confiar totalmente",
      },
    },
    what_would_help: {
      prompt: "O que você acha que te ajudaria a ficar perto em vez de se afastar?",
      options: {
        clear_reassurance: "Segurança clara, sem pressão",
        naming_it: "Conseguir dizer em voz alta o que estou sentindo",
        slower_pace: "Simplesmente ir num ritmo mais lento",
        not_sure_help: "Sinceramente, não sei",
      },
    },
    what_pattern_notice: {
      prompt: "Olhando pra trás, você reconhece esse padrão em outras relações também?",
      options: {
        yes_often: "Sim, acontece com frequência",
        yes_sometimes: "Às vezes, depende da pessoa",
        no_specific: "Não, foi algo daquela situação",
        never_noticed: "Nunca parei pra procurar um padrão",
      },
    },
    uncertainty_next_step: {
      prompt: "O que mais ajudaria da próxima vez que você se sentir inseguro(a) assim?",
      options: {
        clear_communication: "Uma conversa clara e direta",
        time_alone: "Um tempo sozinho(a) pra pensar",
        reassurance_from_other: "Ouvir da outra pessoa que está tudo bem",
        wait_it_out: "Nada — prefiro esperar passar",
      },
    },
    uncertainty_familiar_pattern: {
      prompt: "Esse sentimento aparece com a maioria das pessoas de quem você se aproxima, ou só com algumas?",
      options: {
        most_people: "Com a maioria",
        certain_situations: "Só em certas situações",
        unusual: "Raramente — foi algo incomum pra mim",
        never_thought_about: "Nunca pensei nisso",
      },
    },
    attraction_first_pull: {
      prompt: "O que te atrai primeiro quando você está conhecendo alguém?",
      options: {
        emotional_depth: "Profundidade emocional",
        consistency: "Constância",
        chemistry: "Química e empolgação",
        mystery: "Um pouco de mistério que quero desvendar",
      },
    },
    attraction_move_first: {
      prompt: "No começo, você costuma ir até a pessoa ou esperar que ela venha até você?",
      options: {
        move_first: "Eu tomo a iniciativa",
        wait_and_see: "Espero pra ver",
        depends_person: "Depende totalmente da pessoa",
        hold_back_until_sure: "Me seguro até ter certeza",
      },
    },
    closeness_daily_feel: {
      prompt: "Como é, no dia a dia, \"estar próximo\" de alguém pra você?",
      options: {
        easy_togetherness: "Estar junto de um jeito leve e fácil",
        deep_sharing: "Trocar emoções de forma profunda e intensa",
        own_life: "Saber que ainda tenho minha própria vida",
        knowing_where_i_stand: "Saber exatamente onde eu estou na relação",
      },
    },
    closeness_daily_details: {
      prompt: "O quanto você gosta de saber os pequenos detalhes do dia do seu par?",
    },
    distance_slow_reply: {
      prompt: "Se alguém próximo de repente demora mais que o normal pra responder, qual é a sua primeira leitura?",
      options: {
        no_big_deal: "Deve estar ocupado(a) — nada demais",
        replaying_conversation: "Começo a repassar nossa última conversa",
        match_their_space: "Devolvo o mesmo espaço",
        reach_out: "Mando mensagem pra ver se está tudo bem",
      },
    },
    distance_first_move: {
      prompt: "Quando você sente uma distância crescendo entre você e alguém, o que faz primeiro?",
      options: {
        name_it: "Falo sobre isso diretamente",
        match_distance: "Acompanho a distância em silêncio",
        get_busy: "Me ocupo com outras coisas",
        wait_for_them: "Espero a pessoa voltar",
      },
    },
    independence_partner_time: {
      prompt: "Como você se sente com um par que quer passar quase todo o tempo livre com você?",
      options: {
        comforting: "Acolhido(a)",
        suffocating: "Um pouco sufocado(a)",
        depends_day: "Depende do dia",
        fine_with_own_time: "Tudo bem, desde que eu ainda tenha meu tempo",
      },
    },
    independence_big_decisions: {
      prompt: "Você costuma tomar decisões grandes com o seu par, ou sozinho(a) primeiro?",
      options: {
        together_start: "Juntos, desde o início",
        decide_then_loop_in: "Eu decido e depois conto",
        fully_together: "Sempre totalmente juntos",
        settle_before_discussing: "Não gosto de discutir decisões grandes até estarem resolvidas",
      },
    },
    trust_how_earned: {
      prompt: "Como você costuma decidir se pode confiar em alguém?",
      options: {
        time_and_consistency: "Com tempo e constância",
        decide_quickly: "Bem rápido, e depois procuro motivos pra mudar de ideia",
        ask_directly: "Pergunto diretamente",
        watch_others: "Observo como a pessoa trata os outros",
      },
    },
    vulnerability_crying_comfort: {
      prompt: "O quanto você fica à vontade de deixar alguém com quem está saindo te ver chorar?",
    },
    vulnerability_struggle_instinct: {
      prompt: "Quando você está passando por um momento difícil, o que é mais verdade pra você?",
      options: {
        want_them_to_notice: "Quero que alguém perceba sem eu precisar falar",
        tell_if_asked_struggle: "Conto diretamente se me perguntarem",
        process_alone_struggle: "Guardo pra mim até processar sozinho(a)",
        bring_up_myself: "Eu mesmo(a) falo, sem ninguém perguntar",
      },
    },
    affection_words_or_actions: {
      prompt: "O que parece mais \"você\" — dizer o que sente ou mostrar com atitudes?",
      options: {
        saying_it: "Dizer",
        showing_actions: "Mostrar com o que eu faço",
        both_moments: "Os dois, depende do momento",
        neither_natural: "Nenhum dos dois vem naturalmente",
      },
    },
    affection_say_first: {
      prompt: "Como você se sente sendo a primeira pessoa a dizer \"eu me importo com você\"?",
      options: {
        comfortable_saying: "Tranquilo(a) — falo quando sinto",
        rather_wait: "Prefiro esperar a outra pessoa",
        show_instead: "Mostro em vez de falar",
        makes_nervous: "Me deixa nervoso(a) de qualquer jeito",
      },
    },
    communication_upset_instinct: {
      prompt: "Quando você está chateado(a) com alguém, o que se aproxima mais do seu instinto?",
      options: {
        say_something_soon: "Falar assim que percebo",
        cool_down_first: "Esperar até esfriar a cabeça",
        hope_they_notice: "Torcer pra pessoa perceber sem eu falar nada",
        avoid_it: "Evitar tocar no assunto",
      },
    },
    communication_needs_clarity: {
      prompt: "Com que clareza você costuma dizer o que precisa numa relação?",
    },
    conflict_disagreement_style: {
      prompt: "Durante uma discussão de verdade, o que mais se parece com o seu jeito?",
      options: {
        resolve_right_away: "Quero resolver na hora",
        need_space_first: "Preciso de espaço antes de conseguir conversar",
        get_quiet: "Fico quieto(a) e me afasto",
        say_plainly: "Falo o que penso com clareza, mesmo que fique tenso",
      },
    },
    conflict_small_things: {
      prompt: "Como você se sente em falar de algo pequeno que te incomoda, antes que cresça?",
      options: {
        say_it_early: "Prefiro falar logo",
        let_it_go: "Deixo as coisas pequenas pra lá, quase sempre",
        only_when_bigger: "Só falo quando vira algo maior",
        mental_list: "Guardo uma lista mental e quase nunca falo",
      },
    },
    reassurance_forgot_checkin: {
      prompt: "Se o seu par esquecesse de avisar que chegou bem em algum lugar, como você se sentiria?",
      options: {
        wouldnt_think_twice: "Nem pensaria nisso",
        little_anxious: "Um pouco ansioso(a) até ter notícias",
        bother_rest_of_day: "Isso me incomodaria pelo resto do dia",
        wish_but_quiet: "Preferia que lembrasse, mas não diria nada",
      },
    },
    reassurance_compliments_impact: {
      prompt: "O quanto elogios e palavras de segurança do seu par realmente mudam como você se sente?",
    },
    uncertainty_where_i_stand: {
      prompt: "Quando você não sabe em que pé está com alguém, o que você faz?",
      options: {
        ask_directly_stand: "Pergunto diretamente",
        wait_clear_own: "Espero ficar claro sozinho",
        assume_worst: "Imagino o pior até provarem o contrário",
        doesnt_bother: "Não me incomoda muito",
      },
    },
    uncertainty_others_feelings: {
      prompt: "Como você lida com não saber o que a outra pessoa está sentindo?",
      options: {
        i_ask: "Eu pergunto",
        read_between_lines: "Leio nas entrelinhas",
        assume_theyd_tell: "Imagino que ela me contaria se importasse",
        uneasy_until_known: "Fico inquieto(a) até saber",
      },
    },
    commitment_big_words: {
      prompt: "Como você se sente usando palavras como \"sempre\" ou \"pra sempre\" no começo de uma relação?",
      options: {
        exciting_certainty: "Empolgante — gosto desse tipo de certeza",
        too_soon: "Cedo demais — prefiro ver acontecer",
        comforting_if_genuine: "Reconfortante, se for sincero",
        want_to_slow_down: "Me dá vontade de ir mais devagar",
      },
    },
    commitment_safety: {
      prompt: "O que faz um compromisso parecer seguro pra você, e não uma prisão?",
      options: {
        independence_within_it: "Continuar tendo independência dentro dele",
        consistent_effort: "Esforço constante ao longo do tempo",
        honesty_about_anything: "Saber que podemos ser honestos sobre tudo",
        dont_overthink: "Não pensar demais — ou funciona ou não",
      },
    },
    boundaries_saying_no: {
      prompt: "O quanto é fácil pra você dizer não a alguém com quem está saindo?",
    },
    boundaries_more_time_wanted: {
      prompt: "Quando o seu par quer mais tempo junto do que você está pronto(a) pra dar, qual é o seu instinto?",
      options: {
        say_so_honestly: "Falar com sinceridade, mesmo que fique estranho",
        give_in_for_now: "Ceder por enquanto pra evitar a conversa",
        create_quiet_distance: "Criar distância em silêncio, sem dizer nada",
        reassess_pace: "Repensar se esse é o ritmo certo pra mim",
      },
    },
  },
  profiles: {
    independent_connector: {
      name: "O Conector Independente",
      descriptionTemplate:
        "Suas respostas sugerem que você valoriza uma conexão profunda, mas protege muito a sua independência. Um padrão nas suas respostas é a tendência de recuar justamente quando as coisas começam a ficar muito próximas — muitas vezes como um jeito de continuar sendo você dentro da relação, e não por falta de interesse.",
    },
    deep_connector: {
      name: "O Conector Profundo",
      descriptionTemplate:
        "Suas respostas sugerem que você confia com relativa facilidade e deixa as pessoas verem a sua versão real, sem filtro, quando já está dentro. Ser vulnerável não parece te custar muito — na verdade, parece ser justamente assim que você cria proximidade.",
    },
    selective_heart: {
      name: "O Coração Seletivo",
      descriptionTemplate:
        "Suas respostas sugerem que você se abre aos poucos e observa a constância antes de confiar de verdade. Isso parece menos uma defesa por si só e mais um jeito de se proteger até a segurança estar bem estabelecida — e, quando está, a conexão ainda parece importar muito pra você.",
    },
    secure_explorer: {
      name: "O Explorador Seguro",
      descriptionTemplate:
        "Suas respostas sugerem um jeito centrado e pouco reativo, combinado com uma abertura emocional real — uma mistura que faz uma nova proximidade parecer mais curiosidade do que risco. Você não parece precisar de muita confirmação pra se sentir estável.",
    },
    careful_observer: {
      name: "O Observador Cuidadoso",
      descriptionTemplate:
        "Suas respostas sugerem que você observa e avalia antes de se envolver, principalmente quando alguém começa a se afastar. Acompanhar a distância da outra pessoa, em vez de encurtá-la, parece ser um reflexo mais natural pra você do que para a maioria.",
    },
    reassurance_seeker: {
      name: "O Buscador de Segurança",
      descriptionTemplate:
        "Suas respostas sugerem que você se entrega por completo quando existe conexão, e tende a procurar sinais constantes de que ela é recíproca. Um padrão que vale notar: sua sensação de segurança pode depender mais de quanto você se sente confirmado(a) do que da sua própria estabilidade.",
    },
    self_protector: {
      name: "O Autoprotetor",
      descriptionTemplate:
        "Suas respostas sugerem um forte instinto de guardar seu lado emocional pra si, principalmente no começo. A independência parece funcionar como uma espécie de isolamento — útil pra se manter estável, embora às vezes possa parecer mais fechado do que você pretende.",
    },
    balanced_connector: {
      name: "O Conector Equilibrado",
      descriptionTemplate:
        "Suas respostas não mostram uma inclinação forte pra nenhum extremo — você parece equilibrar conexão e independência, abertura e cautela, de forma bem parecida. Esse equilíbrio em si vale ser notado: ele sugere uma flexibilidade real no jeito que você se comporta com pessoas e situações diferentes.",
    },
  },
  freeResultTemplate: {
    headline: "Seu padrão principal é:",
    insightIntro:
      "Suas respostas sugerem um jeito específico de equilibrar proximidade e autoproteção — que influencia como você age no começo das relações e como reage quando as coisas ficam intensas.",
    lockedInsightsLabel: "Suas respostas também revelaram mais 3 padrões no jeito que você ama.",
  },
  shareTemplate: {
    shareTitleTemplate: "Descobri meu padrão de amor:",
    shareTextTemplate: "Descobri meu padrão de amor: {{profileName}}. Descubra o seu.",
  },
  tensions: {
    connection_independence: "querer uma proximidade real e proteger muito a sua independência",
    trust_low_vulnerability: "confiar com facilidade e, ao mesmo tempo, manter a guarda emocional levantada",
    openness_independence: "ser emocionalmente aberto(a) e, ao mesmo tempo, precisar de muito controle sobre o seu espaço",
    independence_low_distance_tolerance: "valorizar a independência e, ao mesmo tempo, tolerar pouco a distância da outra pessoa",
  },
  sections: {
    signature: "Sua Assinatura",
    dominant_pattern: "Seu Padrão de Amor Dominante",
    how_you_connect: "Como Você Se Conecta",
    how_you_handle_closeness: "Como Você Lida com a Proximidade",
    your_independence: "Sua Independência",
    your_vulnerability: "Sua Vulnerabilidade",
    trust_and_security: "Confiança e Segurança",
    distance_response: "Como Você Reage à Distância",
    communication_in_connection: "Sua Comunicação na Relação",
    strengths: "Seus Pontos Fortes",
    friction_points: "Seus Possíveis Pontos de Atrito",
    inner_tension: "A Tensão Dentro do Seu Perfil",
    misunderstood_aspects: "O Que os Outros Podem Entender Errado Sobre Você",
    reflection: "Sua Reflexão Pessoal",
    final_note: "Nota Final",
  },
  recommendations: {
    intimacy:
      "Suas respostas mostraram uma relação interessante entre independência e conexão. Quer explorar como esse padrão aparece na intimidade?",
    relationship: "Curioso(a) pra saber como esse padrão se desenrola ao longo de uma relação, e não só no começo?",
  },
};

import type { Lang } from "./i18n/lang";

/** One line per profile, shown under its name and on the Stories card. */
const LINES: Partial<Record<Lang, Record<string, Record<string, string>>>> = {
  en: {
    love: {
      independent_connector: "Loves for real, but needs their own space to breathe.",
      deep_connector: "When they commit, it's all in.",
      selective_heart: "Few people get in. Those who do, stay.",
      secure_explorer: "Feels at home in love — and curious about what's new.",
      careful_observer: "Watches closely before opening up.",
      reassurance_seeker: "Loves deeply and needs to feel it's mutual.",
      self_protector: "Guards their heart until it's clearly safe.",
      balanced_connector: "Closeness and space, in the right measure.",
    },
  },
  pt: {
    love: {
      independent_connector: "Ama de verdade, mas precisa do próprio espaço pra respirar.",
      deep_connector: "Quando se entrega, é por inteiro.",
      selective_heart: "Pouca gente entra. Quem entra, fica.",
      secure_explorer: "Se sente em casa no amor — e curioso(a) pelo novo.",
      careful_observer: "Observa muito antes de se abrir.",
      reassurance_seeker: "Ama muito e precisa sentir que é recíproco.",
      self_protector: "Guarda o coração até ter certeza de que é seguro.",
      balanced_connector: "Proximidade e espaço, na medida certa.",
    },
  },
  es: {
    love: {
      independent_connector: "Ama de verdad, pero necesita su propio espacio para respirar.",
      deep_connector: "Cuando se entrega, es por completo.",
      selective_heart: "Entra poca gente. Quien entra, se queda.",
      secure_explorer: "Se siente en casa en el amor — y con curiosidad por lo nuevo.",
      careful_observer: "Observa mucho antes de abrirse.",
      reassurance_seeker: "Ama mucho y necesita sentir que es mutuo.",
      self_protector: "Guarda el corazón hasta estar seguro/a de que es seguro.",
      balanced_connector: "Cercanía y espacio, en su justa medida.",
    },
    relationship: {
      secure_connector: "Con pies en el suelo y ganas de compartir.",
      independent_partner: "Quiere estar contigo sin dejar de ser quien es.",
      careful_investor: "Tarda en entregarse. Cuando lo hace, va en serio.",
      intense_connector: "O es de verdad, o no es.",
      reassurance_seeker: "Da mucho y necesita saber en qué punto está.",
      self_protector: "Se guarda lo que siente hasta que se siente a salvo.",
      observant_partner: "Mira lo que pasa, no lo que debería pasar.",
      balanced_partner: "Se adapta sin perderse.",
    },
    intimacy: {
      deep_connector: "Cuando confía, enseña todo.",
      selective_connector: "Pocas personas, pero de verdad.",
      trust_builder: "La confianza, piedra a piedra.",
      private_heart: "Siente mucho más de lo que cuenta.",
      open_connector: "Muestra lo que siente sin esperar permiso.",
      self_protector: "Cerca, pero con una mano en la puerta.",
      slow_opener: "Se abre a su ritmo, y vale la pena esperar.",
      balanced_intimate: "Sabe acercarse y sabe parar.",
    },
    jealousy: {
      quiet_observer: "Lo nota todo y no dice nada.",
      security_seeker: "No desconfía: necesita oírlo otra vez.",
      direct_communicator: "Si algo le pica, lo dice.",
      internal_processor: "Los celos se los trabaja a solas.",
      reassurance_seeker: "Se compara, y luego necesita un abrazo.",
      independent_observer: "Lo que hagan los demás no le mueve el suelo.",
      trusted_connector: "Confía y duerme bien.",
      uncertainty_sensitive: "Prefiere una mala noticia a no saber.",
    },
  },
};

export function taglineFor(slug: string, profileKey: string, lang: Lang): string {
  return LINES[lang]?.[slug]?.[profileKey] ?? "";
}

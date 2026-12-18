import type { FallbackPack } from "./types";

export const LOVE_SECTION_DIMENSION: Record<string, string> = {
  how_you_connect: "connection",
  how_you_handle_closeness: "security",
  your_independence: "independence",
  your_vulnerability: "vulnerability",
  trust_and_security: "trust",
  distance_response: "distance_response",
  communication_in_connection: "emotional_openness",
};

export const loveEn: FallbackPack = {
  sectionDimension: LOVE_SECTION_DIMENSION,
  dims: {
    connection: {
      high: "Closeness isn't a nice extra for you — it's close to the center of how you feel good in a relationship. Your answers suggest you notice quickly when a connection is alive, and you're willing to invest time and attention to keep it that way. The flip side: when someone gives less than you do, you may feel the gap sooner and more sharply than they do.",
      mid: "Your answers suggest you value connection without depending on it to feel okay. You can enjoy being close to someone and still be fine on your own for a while — which gives you room to choose closeness instead of chasing it. People may experience you as warm but not clingy.",
      low: "Your answers suggest you tend to let connection build slowly and on your own terms, rather than going looking for it. That doesn't mean you care less — it often means closeness has to prove it's safe and worth it before you lean in. Others may read your pace as distance when it's really caution.",
    },
    security: {
      high: "As things get closer, your answers suggest you tend to stay fairly steady. You don't seem to need constant signs that everything is fine, which lets closeness feel more like rest than like a test. That calm is something partners often feel, even if they can't name it.",
      mid: "Closeness seems to feel safe for you most of the time, with some moments where it can tip into doubt — usually when signals are mixed or things change quickly. Noticing what tends to set off those moments is one of the most useful things you can learn about yourself.",
      low: "Your answers suggest that as closeness grows, part of you starts scanning for what could go wrong. It's not that you don't want it — it's that being close can make you feel exposed. Many people with this pattern find that clear, steady signals from the other person calm this down a lot.",
    },
    independence: {
      high: "Your answers show you actively protect space for yourself, even inside close relationships. Your own time, your own decisions and your own rhythm matter — and when that space shrinks, you feel it. This is a strength, as long as the people close to you understand that needing space isn't the same as needing less of them.",
      mid: "You seem to balance togetherness and personal space fairly naturally. You like having your own life, but you don't need a lot of distance to feel like yourself. That flexibility makes you easier to fit into different kinds of relationships.",
      low: "Your answers suggest you don't need much distance to feel like yourself — being close and sharing your days feels natural. Just keep an eye on whether your own needs and plans quietly shrink when you're in a relationship, because they deserve space too.",
    },
    vulnerability: {
      high: "Your answers suggest you let people see the real, unedited version of you fairly readily. Showing what you feel seems to be how you build closeness in the first place. That openness invites others to be honest too — just make sure the people you open up to have earned it.",
      mid: "You open up, but selectively. With people who feel safe, your answers suggest you can be quite honest about what's going on inside; with others, you keep more to yourself. That's a healthy filter, as long as it doesn't stay closed with the people who matter most.",
      low: "Your answers suggest you protect your inner world until safety feels well established. You may handle hard things on your own first and only share once you've processed them. People close to you may sometimes feel they find out late — not because you don't trust them, but because that's your rhythm.",
    },
    trust: {
      high: "You tend to give people the benefit of the doubt and let them in without asking for much proof first. That makes you easy to get close to. The care point is noticing when someone hasn't earned that trust, and letting yourself adjust.",
      mid: "Your trust seems to grow with time and consistency. You're not suspicious by default, but you also don't hand it over all at once — you watch how people act over time. It's a balanced way to protect yourself without closing doors.",
      low: "Your answers suggest trust doesn't come quickly for you — you look for consistency, and sometimes for reasons it might not be real. That caution usually has a history. The upside is that once you do trust someone, it tends to be solid.",
    },
    distance_response: {
      high: "When someone pulls back, your answers suggest your instinct is to give them the same distance back, or to act like it doesn't bother you. It protects you in the moment, but it can turn a small gap into a bigger one when both people wait for the other to come back first.",
      mid: "When someone becomes less available, you seem to react with a mix of patience and checking in — you don't panic, but you don't completely ignore it either. Paying attention to which way you lean in a given moment tells you a lot about how safe that relationship feels.",
      low: "When someone pulls back, your instinct seems to be to move closer — to reach out, ask, or reconnect. That keeps relationships from drifting. Just notice when reaching out comes from worry rather than care, because that's when it can feel like pressure to the other person.",
    },
    emotional_openness: {
      high: "You seem to say what you feel fairly freely, close to the moment you feel it. That makes you easy to read and hard to misunderstand. In tense moments, a short pause before speaking can make that honesty land even better.",
      mid: "You can talk about your feelings, but you usually choose the moment. Your answers suggest you think before you share, which tends to make conversations calmer — as long as the right moment doesn't keep getting postponed.",
      low: "Your answers suggest you often keep what you feel to yourself, hoping it will pass or that the other person will notice. Saying even a small part out loud — 'that bothered me a little' — tends to prevent the build-up that makes conversations harder later.",
    },
  },
  profiles: {
    independent_connector: {
      strengths: "You bring real depth to a relationship without losing yourself in it. People can count on you to show up, and you're unlikely to make your partner responsible for your whole life — which gives a relationship room to breathe.",
      friction: "The pattern to watch is the step back right when things get very close. To the other person, it can look like losing interest. Saying out loud that you need space, and that it's not about them, changes how that moment is felt.",
      misunderstood: "People may think you're less invested than you are, because you keep your own life going. In reality, your independence is part of how you stay steady enough to be close.",
    },
    deep_connector: {
      strengths: "You make people feel seen. Your openness and willingness to trust create closeness fast, and you tend to bring honesty into relationships that others find refreshing.",
      friction: "Because you give a lot, early and openly, you can get hurt when it isn't returned in the same way. Letting trust be earned a little more gradually protects that generosity.",
      misunderstood: "Some people may see your openness as naivety. It's not — it's a choice to lead with honesty, and it takes more courage than staying guarded.",
    },
    selective_heart: {
      strengths: "Your care is deliberate. When you choose someone, you choose them for real, and your loyalty and attention tend to last.",
      friction: "Your caution can make the early stages slow, and some people may give up before they get to know you. Letting a few small signs of interest show earlier can help the right people stay.",
      misunderstood: "People may read you as cold or hard to reach at first. In reality, you're watching for safety — once you feel it, you're warm and very present.",
    },
    secure_explorer: {
      strengths: "You bring calm to closeness. You can be open without feeling threatened, and you don't need constant reassurance — which makes relationships with you feel light and safe.",
      friction: "Because you feel steady, you may not always notice when a partner needs more reassurance than you do. Checking in, even when everything feels fine to you, goes a long way.",
      misunderstood: "Your calm can be read as indifference by people who are more anxious. It isn't — you simply don't need drama to feel connected.",
    },
    careful_observer: {
      strengths: "You read situations well and rarely act on impulse. People can rely on your judgment, and you're unlikely to create conflict out of nothing.",
      friction: "When someone pulls back, matching their distance feels natural to you, but it can leave both people waiting. Sometimes a simple 'is everything okay?' breaks a silence that would otherwise grow.",
      misunderstood: "People may think you don't care when you go quiet. Usually you're taking it all in and deciding how to respond.",
    },
    reassurance_seeker: {
      strengths: "You invest fully and you show it. People close to you rarely have to wonder whether they matter to you — your commitment is visible.",
      friction: "Your sense of security can depend a lot on how reassured you feel at that moment. Building small ways to calm yourself when signals are unclear makes you less dependent on the other person's replies.",
      misunderstood: "Others may see you as needy, when what you actually want is clarity. Saying what you need directly usually gets you there faster than waiting for signs.",
    },
    self_protector: {
      strengths: "You stay steady when others get carried away. Your independence and self-reliance mean you rarely put all your weight on someone else, which makes you resilient.",
      friction: "Keeping your emotional side to yourself can make people feel shut out. Sharing one honest feeling at a time — not everything at once — lets closeness grow without feeling like a risk.",
      misunderstood: "You may come across as more closed-off than you mean to. Inside, there's usually much more going on than people see.",
    },
    balanced_connector: {
      strengths: "You adapt. You can be close or independent, open or careful, depending on who you're with — which makes you easy to relate to across very different people.",
      friction: "Because you adapt so well, your own preferences can get lost. It's worth asking yourself what you'd choose if the other person didn't influence the answer.",
      misunderstood: "Some people may find you hard to read because you don't lean to an extreme. Your balance is a strength, not a lack of personality.",
    },
  },
  t: {
    signature: (name, description) => `${name}. ${description}`,
    dominant: (name, label, score) =>
      `The strongest signal in your answers is ${label.toLowerCase()} (${score}/100). It shapes much of how the ${name.replace(/^The /, "")} pattern shows up for you day to day — in who you're drawn to, how fast you let people in, and what you need to feel okay.`,
    tension: (label) =>
      `There's a real pull in your answers between ${label}. This isn't a contradiction or a flaw — both tendencies are genuinely true for you. Most of the confusion people with this pattern feel in relationships comes from not knowing which side is speaking in a given moment. Simply noticing it is often what starts to change it.`,
    contradiction: (label) =>
      `Your answers didn't always point the same way on ${label.toLowerCase()}. Rather than a fixed trait, this usually means it depends on the situation — who you're with, how safe it feels, and what's at stake.`,
    noTension: "Your answers point in a fairly consistent direction, without a strong pull between opposite needs. That consistency usually makes you easier for others to understand.",
    reflection: (label) =>
      `When did ${label.toLowerCase()} last show up for you in a way you noticed at the time? And what would it look like to lean on it a little less — or a little more — on purpose?`,
    finalNote: (name) =>
      `${name} describes how you tend to love right now — not who you have to be forever. Patterns like this shift with awareness, with the people around you, and with time. The fact that you took the time to look is already part of that change.`,
    reflectionQuestions: (top, tension) => [
      `When did ${top.toLowerCase()} last show up in a relationship in a way you noticed at the time?`,
      `What would it look like to lean on ${top.toLowerCase()} a little less, or a little more, on purpose?`,
      ...(tension ? [`When you feel the pull between ${tension}, which side usually wins — and what tips the balance?`] : []),
      "What do you need from someone to feel safe being close?",
      "What would you like a partner to understand about you without having to explain it?",
    ],
  },
};

/* =========================================================================
   LoomEng · src/data/levels/b1.js
   Nivel B1 · INTERMEDIO · Intermedio
   ========================================================================= */

(() => {
  'use strict';

  const { ex, v, p, shadow, table, choice, fill, build, lesson } = window.LFData;
  window.CURRICULUM_LEVELS = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM_LEVELS.push(
      {
        id: "B1",
        label: "Intermedio",
        tone: "amber",
        description: "Conecta experiencias, expresa opiniones y maneja situaciones con más matices y autonomía.",
        goals: ["Experiencias", "Modales", "Condicionales", "Opinión"],
        modules: [
          {
            id: "B1-M1",
            title: "Experiencias",
            icon: "🎒",
            summary: "Presente perfecto, pasado simple, for/since y marcadores de experiencia.",
            lessons: [
              lesson({
                id: "b1-m1-l1",
                title: "Have you ever…?",
                subtitle: "Presente perfecto para experiencias y pasado simple para momentos concretos.",
                duration: "13 min",
                goals: ["Formar el presente perfecto", "Usar ever y never", "Elegir entre perfecto y pasado simple"],
                rule: {
                  intro: "El presente perfecto conecta el pasado con el presente. Se usa para experiencias sin decir cuándo ocurrieron. Si mencionas un momento concreto, usa pasado simple.",
                  points: [
                    p("Forma", "have/has + participio pasado. I've visited, she has eaten, they haven't finished. El participio de los verbos regulares termina en -ed."),
                    p("Experiencias", "Have you ever tried…? I've never been… Se usa sin fecha concreta. La experiencia importa, no el momento."),
                    p("Momento concreto", "I saw him yesterday. We went to Paris in 2022. Si dices yesterday, last week o in 2022, usa pasado simple.")
                  ],
                  table: table(
                    ["Uso", "Tiempo", "Ejemplo"],
                    [
                      ["Experiencia sin fecha", "presente perfecto", "I've visited London twice."],
                      ["Momento concreto", "pasado simple", "I visited London in 2022."],
                      ["Pregunta de experiencia", "Have you ever…?", "Have you ever tried surfing?"],
                      ["Resultado presente", "presente perfecto", "I've lost my keys."]
                    ]
                  ),
                  warning: "No digas I have seen him yesterday. Si dices yesterday, usa I saw him yesterday. Tampoco digas I have 20 years: la edad usa to be.",
                  examples: [
                    ex("I've visited London twice.", "He visitado Londres dos veces."),
                    ex("She has never eaten sushi.", "Ella nunca ha comido sushi."),
                    ex("We saw that film last night.", "Vimos esa película anoche."),
                    ex("Have you ever tried surfing?", "¿Alguna vez has probado el surf?"),
                    ex("He hasn't finished yet.", "Él todavía no ha terminado."),
                    ex("They went to Paris in 2022.", "Ellos fueron a París en 2022.")
                  ]
                },
                vocab: [
                  v("ever", "/ˈevə/", "É-va", "alguna vez", "Have you ever been to London?", "¿Alguna vez has estado en Londres?"),
                  v("never", "/ˈnevə/", "NÉ-va", "nunca", "I've never tried sushi.", "Nunca he probado el sushi."),
                  v("already", "/ɔːlˈredi/", "ol-RÉ-di", "ya", "She's already left.", "Ella ya se ha ido."),
                  v("yet", "/jet/", "yet", "todavía / aún", "I haven't finished yet.", "Todavía no he terminado."),
                  v("experience", "/ɪkˈspɪəriəns/", "iks-PÍ-riens", "experiencia", "It was a great experience.", "Fue una gran experiencia."),
                  v("abroad", "/əˈbrɔːd/", "a-BRÓD", "en el extranjero", "She has worked abroad.", "Ella ha trabajado en el extranjero.")
                ],
                listening: {
                  tip: "Escucha las contracciones I've /aɪv/ y hasn't /ˈhæznt/. El participio suele llevar acento.",
                  phrases: [
                    ex("I've visited London twice.", "He visitado Londres dos veces."),
                    ex("She has never eaten sushi.", "Ella nunca ha comido sushi."),
                    ex("We saw that film last night.", "Vimos esa película anoche."),
                    ex("Have you ever tried surfing?", "¿Alguna vez has probado el surf?"),
                    ex("He hasn't finished yet.", "Él todavía no ha terminado.")
                  ],
                  shadow: [
                    shadow("Have you ever tried surfing?", "¿Alguna vez has probado el surf?", "Enlaza have you como já-vu."),
                    shadow("I've visited London twice.", "He visitado Londres dos veces.", "I've suena como áiv.")
                  ]
                },
                exercises: [
                  choice("I ___ London twice.", ["have visited", "visited", "visit"], 0, "Es una experiencia sin fecha concreta: presente perfecto."),
                  fill("She ___ never eaten sushi. (have)", ["has", "'s"], "Con she usamos has + participio: she has eaten.", "she + have"),
                  choice("We ___ that film last night.", ["saw", "have seen", "see"], 0, "Last night es un momento concreto: pasado simple saw."),
                  fill("Have you ever ___ surfing? (try)", ["tried"], "El participio de try es tried. Have you ever tried…?", "try → ?"),
                  build("Ordena: «Él todavía no ha terminado su tarea».", ["He", "hasn't", "finished", "his", "homework", "yet"], "He hasn't finished his homework yet. Yet va al final en negativas.", ["didn't", "already"]),
                  build("Ordena: «Ellos fueron a París en 2022».", ["They", "went", "to", "Paris", "in", "2022"], "They went to Paris in 2022. In 2022 es un momento concreto: pasado simple.", ["have gone", "last"])
                ],
                writing: {
                  prompt: "Escribe 3–5 oraciones sobre experiencias que has tenido o no has tenido. Usa el presente perfecto al menos dos veces y el pasado simple una vez.",
                  minWords: 30,
                  checklist: ["Uso have/has + participio", "Uso ever o never", "Incluyo un momento concreto en pasado simple"],
                  model: "I've visited three countries, but I've never been to Asia. I've tried Japanese food once. Last year, I went to Portugal with my family. Have you ever travelled alone? I haven't, but I'd like to try."
                }
              }),
              lesson({
                id: "b1-m1-l2",
                title: "For, since & recent changes",
                subtitle: "Duración, puntos de inicio y marcadores just, already y yet.",
                duration: "12 min",
                goals: ["Usar for y since", "Colocar just, already y yet", "Hablar de cambios recientes"],
                rule: {
                  intro: "For indica un periodo de tiempo (for five years). Since indica el punto de inicio (since 2020). Just, already y yet añaden información sobre el momento.",
                  points: [
                    p("For y since", "for + periodo: for three months, for a long time. since + punto: since Monday, since 2020, since I was a child."),
                    p("Just, already, yet", "just = hace muy poco; already = ya; yet = todavía/aún, normalmente al final en negativas y preguntas."),
                    p("Posición", "I've just finished. She's already left. Have you eaten yet? En inglés británico, already y just suelen ir entre have y el participio.")
                  ],
                  table: table(
                    ["Palabra", "Uso", "Ejemplo"],
                    [
                      ["for", "periodo", "I've lived here for five years."],
                      ["since", "punto de inicio", "She's worked there since 2020."],
                      ["just", "muy reciente", "I've just finished."],
                      ["already", "antes de lo esperado", "He's already left."],
                      ["yet", "todavía / aún", "Have you eaten yet?"]
                    ]
                  ),
                  warning: "No digas since three years: since necesita un punto (since 2021), no un periodo. Tampoco I have already ate: el participio de eat es eaten.",
                  examples: [
                    ex("I've lived here for five years.", "He vivido aquí durante cinco años."),
                    ex("She's worked there since 2020.", "Ella trabaja allí desde 2020."),
                    ex("I've just finished.", "Acabo de terminar."),
                    ex("Have you eaten yet?", "¿Ya has comido?"),
                    ex("He's already left.", "Él ya se ha ido."),
                    ex("We haven't seen her recently.", "No la hemos visto recientemente.")
                  ]
                },
                vocab: [
                  v("for", "/fɔː/", "for", "durante", "I've studied English for two years.", "He estudiado inglés durante dos años."),
                  v("since", "/sɪns/", "sins", "desde", "She's lived here since 2019.", "Ella vive aquí desde 2019."),
                  v("just", "/dʒʌst/", "yast", "acabar de / justo", "I've just arrived.", "Acabo de llegar."),
                  v("already", "/ɔːlˈredi/", "ol-RÉ-di", "ya", "They've already eaten.", "Ellos ya han comido."),
                  v("yet", "/jet/", "yet", "todavía / aún", "I haven't called him yet.", "Todavía no lo he llamado."),
                  v("recently", "/ˈriːsntli/", "RÍI-sent-li", "recientemente", "We've recently moved.", "Nos hemos mudado recientemente.")
                ],
                listening: {
                  tip: "Escucha la diferencia entre for (periodo) y since (punto de inicio).",
                  phrases: [
                    ex("I've lived here for five years.", "He vivido aquí durante cinco años."),
                    ex("She's worked there since 2020.", "Ella trabaja allí desde 2020."),
                    ex("I've just finished.", "Acabo de terminar."),
                    ex("Have you eaten yet?", "¿Ya has comido?"),
                    ex("We haven't seen her recently.", "No la hemos visto recientemente.")
                  ],
                  shadow: [
                    shadow("I've lived here for five years.", "He vivido aquí durante cinco años.", "Enlaza here for como jí-for."),
                    shadow("Have you eaten yet?", "¿Ya has comido?", "Eaten tiene dos sílabas: ÍI-ten.")
                  ]
                },
                exercises: [
                  choice("I've lived here ___ five years.", ["for", "since", "from"], 0, "Five years es un periodo: usamos for."),
                  fill("She's worked there ___ 2020.", ["since"], "2020 es un punto de inicio: usamos since.", "punto de inicio"),
                  choice("I've ___ finished, so I can help.", ["just", "yet", "since"], 0, "Just indica que acaba de ocurrir."),
                  fill("Have you eaten ___?", ["yet"], "Yet va al final en preguntas y negativas.", "todavía"),
                  build("Ordena: «Él ya ha salido de la oficina».", ["He", "has", "already", "left", "the", "office"], "He has already left the office. Already va antes del participio.", ["yet", "have"]),
                  build("Ordena: «No la hemos visto recientemente».", ["We", "haven't", "seen", "her", "recently"], "We haven't seen her recently. Haven't + participio seen.", ["didn't", "saw"])
                ],
                writing: {
                  prompt: "Escribe 3–5 oraciones sobre cambios en tu vida. Usa for, since, just, already o yet al menos tres veces.",
                  minWords: 29,
                  checklist: ["Uso for con un periodo", "Uso since con un punto de inicio", "Uso just, already o yet correctamente"],
                  model: "I've lived in this city for six years. I've worked at my current job since 2021. I've just started an English course, and I've already finished the first module. I haven't taken the final test yet."
                }
              })
            ]
          },
          {
            id: "B1-M2",
            title: "Decisiones",
            icon: "🧭",
            summary: "Modales para consejo, obligación y posibilidad; condicionales reales.",
            lessons: [
              lesson({
                id: "b1-m2-l1",
                title: "Should, must, might, could",
                subtitle: "Da consejos, expresa obligación y habla de posibilidades.",
                duration: "12 min",
                goals: ["Usar should para consejos", "Distinguir must y have to", "Expresar posibilidad con might/could"],
                rule: {
                  intro: "Los verbos modales no cambian con la persona y van seguidos de verbo base: she should rest, no she should rests. Cada uno aporta un matiz distinto.",
                  points: [
                    p("Consejo y obligación", "should = deberías · must = obligación fuerte o deducción · have to = obligación externa."),
                    p("Posibilidad y petición", "might/could = puede que · could you…? = petición cortés. Might expresa menos seguridad que may."),
                    p("Negativas importantes", "mustn't = prohibición · don't have to = no es necesario. No significan lo mismo.")
                  ],
                  table: table(
                    ["Modal", "Significado", "Ejemplo"],
                    [
                      ["should", "consejo", "You should rest."],
                      ["must", "obligación fuerte", "I must finish this today."],
                      ["might", "posibilidad", "She might come later."],
                      ["could", "posibilidad o petición cortés", "Could you help me?"],
                      ["mustn't", "prohibición", "You mustn't smoke here."],
                      ["don't have to", "no es necesario", "We don't have to wear a uniform."]
                    ]
                  ),
                  warning: "No digas should to rest ni must to go. Los modales van directamente con el verbo base. Y no confundas mustn't (prohibido) con don't have to (no hace falta).",
                  examples: [
                    ex("You should rest if you feel tired.", "Deberías descansar si te sientes cansado."),
                    ex("I must finish this today.", "Debo terminar esto hoy."),
                    ex("She might come later.", "Puede que ella venga más tarde."),
                    ex("Could you help me with this box?", "¿Podrías ayudarme con esta caja?"),
                    ex("You mustn't smoke here.", "No debes fumar aquí."),
                    ex("We don't have to wear a uniform.", "No tenemos que llevar uniforme.")
                  ]
                },
                vocab: [
                  v("should", "/ʃʊd/", "shud", "deberías", "You should drink more water.", "Deberías beber más agua."),
                  v("must", "/mʌst/", "mast", "deber / tener que", "I must leave now.", "Debo irme ahora."),
                  v("might", "/maɪt/", "máit", "puede que", "It might rain later.", "Puede que llueva más tarde."),
                  v("could", "/kʊd/", "kud", "podría / podrías", "Could you repeat that?", "¿Podrías repetirlo?"),
                  v("advice", "/ədˈvaɪs/", "ad-VÁIS", "consejo", "That's good advice.", "Es un buen consejo."),
                  v("rule", "/ruːl/", "ruul", "regla / norma", "We have a new rule.", "Tenemos una norma nueva.")
                ],
                listening: {
                  tip: "Escucha cómo el tono cambia el mensaje: should suena suave; must, más firme.",
                  phrases: [
                    ex("You should rest if you feel tired.", "Deberías descansar si te sientes cansado."),
                    ex("I must finish this today.", "Debo terminar esto hoy."),
                    ex("She might come later.", "Puede que ella venga más tarde."),
                    ex("Could you help me with this box?", "¿Podrías ayudarme con esta caja?"),
                    ex("We don't have to wear a uniform.", "No tenemos que llevar uniforme.")
                  ],
                  shadow: [
                    shadow("You should rest.", "Deberías descansar.", "Should es átono y rest lleva el acento."),
                    shadow("Could you help me?", "¿Podrías ayudarme?", "Enlaza could you como kú-yu.")
                  ]
                },
                exercises: [
                  choice("You ___ rest if you feel tired.", ["should", "should to", "must to"], 0, "Should + verbo base. No lleva to."),
                  fill("I ___ finish this today; it's urgent. (obligación)", ["must"], "Must expresa una obligación fuerte.", "obligación fuerte"),
                  choice("She ___ come later, but I'm not sure.", ["might", "must", "should"], 0, "Might expresa posibilidad, no certeza."),
                  fill("___ you help me with this box? (petición cortés)", ["Could", "could"], "Could you…? es una petición cortés.", "petición"),
                  build("Ordena: «No debes fumar en el edificio».", ["You", "mustn't", "smoke", "in", "the", "building"], "You mustn't smoke in the building. Mustn't expresa prohibición.", ["don't", "should"]),
                  build("Ordena: «No tenemos que llevar uniforme».", ["We", "don't", "have", "to", "wear", "a", "uniform"], "We don't have to wear a uniform. Don't have to significa que no es necesario.", ["mustn't", "should"])
                ],
                writing: {
                  prompt: "Escribe 3–5 consejos para una persona que empieza a estudiar inglés. Usa should, must, might y could.",
                  minWords: 29,
                  checklist: ["Uso should + verbo base", "Uso must o don't have to", "Incluyo might o could"],
                  model: "You should practice a little every day. You mustn't wait until the last day to study. You don't have to understand every word; focus on the main idea. You could listen to short podcasts, and you might feel tired at first, but it gets easier."
                }
              }),
              lesson({
                id: "b1-m2-l2",
                title: "If it rains…",
                subtitle: "Condicional cero y primero: verdades generales y planes reales.",
                duration: "12 min",
                goals: ["Usar el condicional cero", "Usar el primer condicional", "Emplear unless y when"],
                rule: {
                  intro: "El condicional cero describe verdades generales: if + presente, presente. El primer condicional describe una situación futura real: if + presente, will + verbo.",
                  points: [
                    p("Condicional cero", "If you heat water, it boils. If I don't sleep, I feel tired. Both parts use present simple."),
                    p("Primer condicional", "If it rains, we'll stay at home. La condición va en presente, el resultado en will."),
                    p("Unless y when", "Unless = if not: Unless you hurry, you'll miss the bus. When I arrive, I'll call you. No uses will después de when.")
                  ],
                  table: table(
                    ["Tipo", "Condición", "Resultado", "Ejemplo"],
                    [
                      ["Cero", "if + presente", "presente", "If you heat water, it boils."],
                      ["Primero", "if + presente", "will + verbo", "If it rains, we'll stay home."],
                      ["Primero negativo", "unless + presente", "will + verbo", "Unless you hurry, you'll miss it."],
                      ["Futuro", "when + presente", "will + verbo", "I'll call you when I arrive."]
                    ]
                  ),
                  warning: "No digas If it will rain. La condición va en presente: If it rains. Tampoco I'll call you when I will arrive: when I arrive.",
                  examples: [
                    ex("If you heat water, it boils.", "Si calientas agua, hierve."),
                    ex("If it rains, we'll stay at home.", "Si llueve, nos quedaremos en casa."),
                    ex("Unless you hurry, you'll miss the bus.", "A menos que te des prisa, perderás el autobús."),
                    ex("I'll call you when I arrive.", "Te llamaré cuando llegue."),
                    ex("If you study, you'll pass the exam.", "Si estudias, aprobarás el examen."),
                    ex("Plants die if they don't get water.", "Las plantas mueren si no reciben agua.")
                  ]
                },
                vocab: [
                  v("if", "/ɪf/", "if", "si", "If you study, you'll learn.", "Si estudias, aprenderás."),
                  v("unless", "/ənˈles/", "an-LÉS", "a menos que", "Unless you hurry, you'll be late.", "A menos que te apures, llegarás tarde."),
                  v("weather", "/ˈweðə/", "UÉ-da", "tiempo atmosférico", "The weather is nice today.", "Hoy hace buen tiempo."),
                  v("plan", "/plæn/", "plan", "plan", "What's the plan if it rains?", "¿Cuál es el plan si llueve?"),
                  v("possible", "/ˈpɒsəbl/", "PÓ-sa-bol", "posible", "Is it possible to change it?", "¿Es posible cambiarlo?"),
                  v("result", "/rɪˈzʌlt/", "ri-SÁLT", "resultado", "The result depends on the weather.", "El resultado depende del tiempo.")
                ],
                listening: {
                  tip: "Escucha la pausa después de la condición: If it rains, / we'll stay home.",
                  phrases: [
                    ex("If it rains, we'll stay at home.", "Si llueve, nos quedaremos en casa."),
                    ex("Unless you hurry, you'll miss the bus.", "A menos que te des prisa, perderás el autobús."),
                    ex("I'll call you when I arrive.", "Te llamaré cuando llegue."),
                    ex("If you study, you'll pass the exam.", "Si estudias, aprobarás el examen."),
                    ex("Plants die if they don't get water.", "Las plantas mueren si no reciben agua.")
                  ],
                  shadow: [
                    shadow("If it rains, we'll stay at home.", "Si llueve, nos quedaremos en casa.", "Haz una pausa breve después de rains."),
                    shadow("Unless you hurry, you'll miss the bus.", "A menos que te des prisa, perderás el autobús.", "Enlaza you'll como yul.")
                  ]
                },
                exercises: [
                  choice("If you heat water, it ___.", ["boils", "will boil", "boiled"], 0, "El condicional cero usa presente en las dos partes: it boils."),
                  fill("If it rains, we ___ stay at home. (will)", ["will", "'ll"], "El resultado del primer condicional usa will + verbo base.", "resultado futuro"),
                  choice("Unless you hurry, you ___ the bus.", ["will miss", "miss", "would miss"], 0, "Unless + presente, will + verbo: you will miss."),
                  fill("I'll call you when I ___. (arrive)", ["arrive"], "Después de when no usamos will: when I arrive.", "when + presente"),
                  build("Ordena: «Si estudias, aprobarás el examen».", ["If", "you", "study", "you'll", "pass", "the", "exam"], "If you study, you'll pass the exam. La condición va en presente.", ["will", "passed"]),
                  build("Ordena: «Las plantas mueren si no reciben agua».", ["Plants", "die", "if", "they", "don't", "get", "water"], "Plants die if they don't get water. Es una verdad general: condicional cero.", ["will", "doesn't"])
                ],
                writing: {
                  prompt: "Escribe un plan para el fin de semana con dos posibilidades: si hace buen tiempo y si llueve. Usa el primer condicional y unless.",
                  minWords: 29,
                  checklist: ["Uso if + presente + will", "Incluyo unless", "Uso when sin will"],
                  model: "If the weather is sunny, we'll go to the beach. If it rains, we'll stay at home and watch a film. Unless my sister has to work, she'll come with us. I'll call you when I know the plan."
                }
              })
            ]
          },
          {
            id: "B1-M3",
            title: "Mundos posibles",
            icon: "🌍",
            summary: "Hipótesis con el segundo condicional y voz pasiva para centrarte en la acción.",
            lessons: [
              lesson({
                id: "b1-m3-l1",
                title: "If I were you…",
                subtitle: "Segundo condicional para situaciones hipotéticas y consejos imaginarios.",
                duration: "13 min",
                goals: ["Usar if + pasado + would", "Formular hipótesis", "Dar consejos con If I were you"],
                rule: {
                  intro: "El segundo condicional imagina una situación poco probable o irreal en el presente o futuro. La condición va en pasado simple y el resultado con would + verbo base.",
                  points: [
                    p("Estructura", "If + pasado simple, would + verbo base. If I had more time, I would travel. La forma corta de would es 'd."),
                    p("Were para hipótesis", "If I were you, I'd apologize. En situaciones imaginarias, were es la forma más formal y frecuente."),
                    p("Preguntas", "What would you do if you won the lottery? El orden cambia, pero la estructura se mantiene.")
                  ],
                  table: table(
                    ["Parte", "Forma", "Ejemplo"],
                    [
                      ["Condición", "if + pasado simple", "If I had more time…"],
                      ["Resultado", "would + verbo base", "…I would travel."],
                      ["Consejo", "If I were you, I'd…", "If I were you, I'd call her."],
                      ["Pregunta", "What would you do if…?", "What would you do if you won?"]
                    ]
                  ),
                  warning: "No digas If I would have more time. La condición va en pasado simple: If I had more time. Tampoco would went: sería would go.",
                  examples: [
                    ex("If I had more time, I would travel.", "Si tuviera más tiempo, viajaría."),
                    ex("If I were you, I'd apologize.", "Si fuera tú, me disculparía."),
                    ex("What would you do if you won the lottery?", "¿Qué harías si ganaras la lotería?"),
                    ex("She wouldn't move abroad.", "Ella no se mudaría al extranjero."),
                    ex("If we lived closer, we'd meet more often.", "Si viviéramos más cerca, nos veríamos más a menudo."),
                    ex("I'd buy a house if I could.", "Compraría una casa si pudiera.")
                  ]
                },
                vocab: [
                  v("would", "/wʊd/", "uud", "haría / sería", "I would travel more.", "Viajaría más."),
                  v("imaginary", "/ɪˈmædʒɪnəri/", "i-MÁ-yi-ne-ri", "imaginario/a", "It's an imaginary situation.", "Es una situación imaginaria."),
                  v("rich", "/rɪtʃ/", "rich", "rico/a", "If I were rich, I'd help others.", "Si fuera rico, ayudaría a otros."),
                  v("travel", "/ˈtrævl/", "TRÁ-vol", "viajar", "I'd travel around the world.", "Viajaría por todo el mundo."),
                  v("change", "/tʃeɪndʒ/", "chéindch", "cambiar", "What would you change?", "¿Qué cambiarías?"),
                  v("dream", "/driːm/", "driim", "sueño", "It's my dream job.", "Es el trabajo de mis sueños.")
                ],
                listening: {
                  tip: "Escucha would /wʊd/ y su contracción 'd /d/ unida al verbo: I'd travel.",
                  phrases: [
                    ex("If I had more time, I would travel.", "Si tuviera más tiempo, viajaría."),
                    ex("If I were you, I'd apologize.", "Si fuera tú, me disculparía."),
                    ex("What would you do if you won the lottery?", "¿Qué harías si ganaras la lotería?"),
                    ex("If we lived closer, we'd meet more often.", "Si viviéramos más cerca, nos veríamos más a menudo."),
                    ex("I'd buy a house if I could.", "Compraría una casa si pudiera.")
                  ],
                  shadow: [
                    shadow("If I were you, I'd apologize.", "Si fuera tú, me disculparía.", "Enlaza I'd apologize como áid-a-PÓ-lo-yaiz."),
                    shadow("What would you do?", "¿Qué harías?", "Would you suena como uú-yu.")
                  ]
                },
                exercises: [
                  choice("If I ___ more time, I would travel.", ["had", "have", "would have"], 0, "La condición del segundo condicional va en pasado simple: had."),
                  fill("If I ___ you, I'd apologize. (be)", ["were", "was"], "If I were you es la fórmula clásica. En registro informal también se oye was.", "hipótesis con I"),
                  choice("What ___ you do if you won the lottery?", ["would", "will", "do"], 0, "El resultado hipotético usa would + verbo base."),
                  fill("She wouldn't move abroad if she ___ her job. (love)", ["loved"], "La condición va en pasado simple: if she loved her job.", "love → ?"),
                  build("Ordena: «Si viviéramos más cerca, nos veríamos más a menudo».", ["If", "we", "lived", "closer", "we'd", "meet", "more", "often"], "If we lived closer, we'd meet more often. We'd = we would.", ["live", "will"]),
                  build("Ordena: «Compraría una casa si pudiera».", ["I'd", "buy", "a", "house", "if", "I", "could"], "I'd buy a house if I could. Could es el pasado de can en la hipótesis.", ["will", "can"])
                ],
                writing: {
                  prompt: "Imagina una vida diferente en 3–5 oraciones. Usa el segundo condicional al menos tres veces y una pregunta hipotética.",
                  minWords: 32,
                  checklist: ["Uso if + pasado simple", "Uso would + verbo base", "Incluyo una pregunta con would"],
                  model: "If I had more free time, I'd learn to play the piano. If I lived near the sea, I'd go swimming every morning. I'd also travel more if I could work from anywhere. What would you change if you had the chance?"
                }
              }),
              lesson({
                id: "b1-m3-l2",
                title: "The passive voice",
                subtitle: "La voz pasiva en presente y pasado para centrarte en la acción.",
                duration: "13 min",
                goals: ["Formar la voz pasiva", "Usar by y la preposición correcta", "Decidir cuándo usar pasiva"],
                rule: {
                  intro: "En la voz pasiva, el objeto de la acción pasa a ser el sujeto. Se usa cuando la acción importa más que quién la hace, o cuando no sabemos quién es.",
                  points: [
                    p("Forma", "be + participio pasado. English is spoken. The bridge was built. El tiempo verbal cambia en be; el participio no."),
                    p("Presente y pasado", "The emails are sent every day. The cake was made yesterday. Para el agente usa by: designed by a small team."),
                    p("Cuándo usarla", "Noticias, procesos, inventos y descripciones donde el agente no es lo principal. No es obligatorio usarla.")
                  ],
                  table: table(
                    ["Tiempo", "Estructura", "Ejemplo"],
                    [
                      ["Presente", "am/is/are + participio", "English is spoken in many countries."],
                      ["Pasado", "was/were + participio", "The bridge was built in 1990."],
                      ["Agente", "by + persona/empresa", "It was designed by a small team."],
                      ["Negativa", "be + not + participio", "The museum isn't open on Mondays."]
                    ]
                  ),
                  warning: "No digas The book was wrote. El participio de write es written. Tampoco It is made by China: para origen se dice made in China.",
                  examples: [
                    ex("English is spoken in many countries.", "El inglés se habla en muchos países."),
                    ex("The bridge was built in 1990.", "El puente fue construido en 1990."),
                    ex("This app was designed by a small team.", "Esta app fue diseñada por un equipo pequeño."),
                    ex("The emails are sent every morning.", "Los correos se envían cada mañana."),
                    ex("The cake was made by my sister.", "El pastel fue hecho por mi hermana."),
                    ex("The museum isn't open on Mondays.", "El museo no abre los lunes.")
                  ]
                },
                vocab: [
                  v("built", "/bɪlt/", "bilt", "construido", "The bridge was built in 1990.", "El puente fue construido en 1990."),
                  v("invented", "/ɪnˈventɪd/", "in-VÉN-tid", "inventado", "It was invented in Japan.", "Fue inventado en Japón."),
                  v("made", "/meɪd/", "méid", "hecho / fabricado", "It is made of wood.", "Está hecho de madera."),
                  v("used", "/juːzd/", "iúsd", "usado / utilizado", "This method is used worldwide.", "Este método se usa en todo el mundo."),
                  v("discovered", "/dɪˈskʌvəd/", "dis-KÁ-vad", "descubierto", "It was discovered by accident.", "Fue descubierto por accidente."),
                  v("designed", "/dɪˈzaɪnd/", "di-SÁIND", "diseñado", "The app was designed here.", "La app fue diseñada aquí.")
                ],
                listening: {
                  tip: "Escucha el participio al final: spoken, built, designed. La información principal suele ir al inicio.",
                  phrases: [
                    ex("English is spoken in many countries.", "El inglés se habla en muchos países."),
                    ex("The bridge was built in 1990.", "El puente fue construido en 1990."),
                    ex("This app was designed by a small team.", "Esta app fue diseñada por un equipo pequeño."),
                    ex("The emails are sent every morning.", "Los correos se envían cada mañana."),
                    ex("The museum isn't open on Mondays.", "El museo no abre los lunes.")
                  ],
                  shadow: [
                    shadow("English is spoken in many countries.", "El inglés se habla en muchos países.", "Enlaza is spoken como is-SPÓU-ken."),
                    shadow("It was designed by a small team.", "Fue diseñado por un equipo pequeño.", "Enlaza by a como bái-a.")
                  ]
                },
                exercises: [
                  choice("English ___ in many countries.", ["is spoken", "speaks", "is speaking"], 0, "La voz pasiva usa be + participio: is spoken."),
                  fill("The bridge ___ built in 1990. (be)", ["was"], "El puente es singular y pasado: was built.", "pasado de be"),
                  choice("This app ___ by a small team.", ["was designed", "designed", "was design"], 0, "Pasado pasivo: was designed."),
                  fill("The emails are ___ every morning. (send)", ["sent"], "El participio de send es sent.", "send → ?"),
                  build("Ordena: «El pastel fue hecho por mi hermana».", ["The", "cake", "was", "made", "by", "my", "sister"], "The cake was made by my sister. By introduce el agente.", ["did", "is"]),
                  build("Ordena: «El museo no abre los lunes».", ["The", "museum", "isn't", "open", "on", "Mondays"], "The museum isn't open on Mondays. Open aquí es adjetivo, no pasiva.", ["doesn't", "opened"])
                ],
                writing: {
                  prompt: "Describe un producto, invento o lugar en 3–5 oraciones usando la voz pasiva al menos tres veces.",
                  minWords: 29,
                  checklist: ["Uso be + participio", "Incluyo un agente con by", "Uso una negativa o una fecha"],
                  model: "This coffee is produced in Colombia. It is picked by local farmers and dried in the sun. The beans are then sent to different countries. This method was developed many years ago. It isn't used in every region, but it is very popular."
                }
              })
            ]
          },
          {
            id: "B1-M4",
            title: "Conversación real",
            icon: "💬",
            summary: "Phrasal verbs esenciales y conectores para expresar opiniones con claridad.",
            lessons: [
              lesson({
                id: "b1-m4-l1",
                title: "Everyday phrasal verbs",
                subtitle: "Verbos compuestos frecuentes, separables y no separables.",
                duration: "12 min",
                goals: ["Entender phrasal verbs frecuentes", "Colocar bien el pronombre", "Usar look for / look after"],
                rule: {
                  intro: "Un phrasal verb combina verbo + partícula y cambia de significado. Get up no es «subir»: es levantarse. Se aprenden como bloques, con ejemplos.",
                  points: [
                    p("Frecuentes", "get up = levantarse · turn on/off = encender/apagar · look for = buscar · find out = descubrir · give up = rendirse."),
                    p("Separables", "Con objetos pronominales, el pronombre va en medio: turn it on, no turn on it. Con sustantivo puede ir antes o después: turn on the light / turn the light on."),
                    p("No separables", "look after = cuidar; look for = buscar. El objeto va después de la partícula: look after her, look for it.")
                  ],
                  table: table(
                    ["Phrasal verb", "Significado", "Ejemplo"],
                    [
                      ["get up", "levantarse", "I get up at seven."],
                      ["turn on / off", "encender / apagar", "Turn off the lights."],
                      ["look for", "buscar", "I'm looking for my keys."],
                      ["find out", "descubrir", "We found out the truth."],
                      ["give up", "rendirse", "Don't give up."],
                      ["take care of", "cuidar", "She takes care of her sister."]
                    ]
                  ),
                  warning: "No digas turn on it: con pronombre se dice turn it on. Tampoco confundas look after (cuidar) con look for (buscar).",
                  examples: [
                    ex("I get up at seven.", "Me levanto a las siete."),
                    ex("Turn off the lights, please.", "Apaga las luces, por favor."),
                    ex("I'm looking for my keys.", "Estoy buscando mis llaves."),
                    ex("We found out the truth.", "Descubrimos la verdad."),
                    ex("Don't give up; keep practicing.", "No te rindas; sigue practicando."),
                    ex("She takes care of her sister.", "Ella cuida de su hermana.")
                  ]
                },
                vocab: [
                  v("get up", "/ɡet ʌp/", "guet ap", "levantarse", "I get up at seven.", "Me levanto a las siete."),
                  v("turn on", "/tɜːn ɒn/", "tern on", "encender", "Turn on the TV.", "Enciende la televisión."),
                  v("turn off", "/tɜːn ɒf/", "tern of", "apagar", "Turn off the lights.", "Apaga las luces."),
                  v("look for", "/lʊk fɔː/", "luk for", "buscar", "I'm looking for my phone.", "Estoy buscando mi teléfono."),
                  v("find out", "/faɪnd aʊt/", "fáind áut", "descubrir", "We found out the answer.", "Descubrimos la respuesta."),
                  v("give up", "/ɡɪv ʌp/", "guiv ap", "rendirse", "Don't give up.", "No te rindas.")
                ],
                listening: {
                  tip: "Los phrasal verbs se enlazan: get up suena casi como gué-tap.",
                  phrases: [
                    ex("I get up at seven.", "Me levanto a las siete."),
                    ex("Turn off the lights, please.", "Apaga las luces, por favor."),
                    ex("I'm looking for my keys.", "Estoy buscando mis llaves."),
                    ex("We found out the truth.", "Descubrimos la verdad."),
                    ex("She takes care of her sister.", "Ella cuida de su hermana.")
                  ],
                  shadow: [
                    shadow("I'm looking for my keys.", "Estoy buscando mis llaves.", "Enlaza looking for como lú-kin-for."),
                    shadow("Turn it off, please.", "Apágalo, por favor.", "Con pronombre: turn it off, no turn off it.")
                  ]
                },
                exercises: [
                  choice("I ___ at seven every day.", ["get up", "get on", "get off"], 0, "Get up significa levantarse."),
                  fill("Please ___ off the lights. (turn)", ["turn"], "Turn off es apagar. El verbo va antes de la partícula.", "apagar"),
                  choice("I'm ___ my keys.", ["looking for", "looking after", "looking at"], 0, "Look for significa buscar."),
                  fill("We need to ___ out the truth. (find)", ["find"], "Find out significa descubrir.", "descubrir"),
                  build("Ordena: «No te rindas; sigue practicando».", ["Don't", "give", "up", "keep", "practicing"], "Don't give up; keep practicing. Give up es rendirse.", ["take", "down"]),
                  build("Ordena: «Ella cuida de su hermana».", ["She", "takes", "care", "of", "her", "sister"], "She takes care of her sister. Take care of es cuidar.", ["looks", "after"])
                ],
                writing: {
                  prompt: "Describe tu rutina o un problema reciente en 3–5 oraciones. Usa al menos cuatro phrasal verbs.",
                  minWords: 28,
                  checklist: ["Uso get up o turn on/off", "Uso look for o find out", "Coloco bien un pronombre con un phrasal verb separable"],
                  model: "I get up at seven and turn on the radio. Yesterday, I was looking for my keys for ten minutes. I found out they were in my jacket. I didn't give up, and finally I found them. Now I always put them in the same place."
                }
              }),
              lesson({
                id: "b1-m4-l2",
                title: "In my opinion…",
                subtitle: "Conectores para opinar, contrastar y justificar ideas.",
                duration: "12 min",
                goals: ["Expresar opinión", "Contrastar ideas", "Conectar causa y resultado"],
                rule: {
                  intro: "Los conectores ordenan el discurso. Permiten que quien escucha sepa si vas a añadir, contrastar o concluir. Un conector bien usado vale más que muchos.",
                  points: [
                    p("Opinión", "In my opinion, … · Personally, I think… · From my point of view… No combines In my opinion con I think en la misma frase."),
                    p("Contraste", "however (sin embargo), although (aunque), on the other hand (por otro lado). However y on the other hand suelen abrir una nueva idea."),
                    p("Causa y resultado", "because, so, therefore. Therefore es más formal que so y suele ir al inicio de la conclusión.")
                  ],
                  table: table(
                    ["Función", "Conectores", "Ejemplo"],
                    [
                      ["Opinión", "in my opinion, personally", "In my opinion, it's useful."],
                      ["Contraste", "however, although", "However, it can be expensive."],
                      ["Dos lados", "on the other hand", "On the other hand, it saves time."],
                      ["Resultado", "so, therefore", "Therefore, I recommend it."]
                    ]
                  ),
                  warning: "No digas In my opinion, I think: es redundante. Tampoco Although it was raining, but we went out: although ya introduce el contraste, no necesita but.",
                  examples: [
                    ex("In my opinion, online learning is useful.", "En mi opinión, el aprendizaje en línea es útil."),
                    ex("I think we should leave earlier.", "Creo que deberíamos salir antes."),
                    ex("However, the price is high.", "Sin embargo, el precio es alto."),
                    ex("Although it was raining, we went out.", "Aunque llovía, salimos."),
                    ex("On the other hand, it saves time.", "Por otro lado, ahorra tiempo."),
                    ex("Therefore, I recommend it.", "Por lo tanto, lo recomiendo.")
                  ]
                },
                vocab: [
                  v("however", "/haʊˈevə/", "jáu-É-va", "sin embargo", "However, it has some disadvantages.", "Sin embargo, tiene algunas desventajas."),
                  v("although", "/ɔːlˈðəʊ/", "ol-DÓU", "aunque", "Although it's expensive, it's good.", "Aunque es caro, es bueno."),
                  v("therefore", "/ˈðeəfɔː/", "DÉR-for", "por lo tanto", "Therefore, I recommend it.", "Por lo tanto, lo recomiendo."),
                  v("on the other hand", "/ɒn ði ˈʌðə hænd/", "on di Á-da jand", "por otro lado", "On the other hand, it's faster.", "Por otro lado, es más rápido."),
                  v("personally", "/ˈpɜːsənəli/", "PÉR-so-na-li", "personalmente", "Personally, I prefer the train.", "Personalmente, prefiero el tren."),
                  v("moreover", "/mɔːrˈəʊvə/", "mor-ÓU-va", "además", "Moreover, it's easy to use.", "Además, es fácil de usar.")
                ],
                listening: {
                  tip: "Escucha la pausa después del conector: However, / the price is high.",
                  phrases: [
                    ex("In my opinion, online learning is useful.", "En mi opinión, el aprendizaje en línea es útil."),
                    ex("However, the price is high.", "Sin embargo, el precio es alto."),
                    ex("Although it was raining, we went out.", "Aunque llovía, salimos."),
                    ex("On the other hand, it saves time.", "Por otro lado, ahorra tiempo."),
                    ex("Therefore, I recommend it.", "Por lo tanto, lo recomiendo.")
                  ],
                  shadow: [
                    shadow("In my opinion, it's useful.", "En mi opinión, es útil.", "Haz una pausa breve después de opinion."),
                    shadow("On the other hand, it saves time.", "Por otro lado, ahorra tiempo.", "Enlaza on the como on-da.")
                  ]
                },
                exercises: [
                  choice("___ my opinion, online learning is useful.", ["In", "On", "At"], 0, "La expresión fija es In my opinion."),
                  fill("It was raining; ___, we went out. (contraste)", ["however"], "However introduce un contraste y va seguido de coma.", "sin embargo"),
                  choice("___ it was late, we continued.", ["Although", "But", "However"], 0, "Although introduce una subordinada concesiva sin but."),
                  fill("It saves time. ___, I recommend it. (resultado)", ["Therefore"], "Therefore introduce una conclusión o resultado.", "por lo tanto"),
                  build("Ordena: «Por otro lado, puede ser caro».", ["On", "the", "other", "hand", "it", "can", "be", "expensive"], "On the other hand, it can be expensive. La expresión es fija.", ["However", "but"]),
                  build("Ordena: «Personalmente, creo que deberíamos probarlo».", ["Personally", "I", "think", "we", "should", "try", "it"], "Personally, I think we should try it. Personally suaviza la opinión.", ["In", "must"])
                ],
                writing: {
                  prompt: "Escribe un párrafo de opinión de 3–5 oraciones sobre el aprendizaje en línea. Usa dos conectores de contraste y uno de conclusión.",
                  minWords: 32,
                  checklist: ["Empiezo con una opinión clara", "Uso however, although o on the other hand", "Cierro con therefore o so"],
                  model: "In my opinion, online learning is a useful option. It saves time and allows people to study from anywhere. However, it requires discipline, and some students miss face-to-face contact. Although it is not perfect, it offers more flexibility. Therefore, I think it is a good complement to traditional classes."
                }
              })
            ]
          }
        ]
      }
  );
})();

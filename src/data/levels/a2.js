/* =========================================================================
   LoomEng · src/data/levels/a2.js
   Nivel A2 · ELEMENTAL · Elemental
   ========================================================================= */

(() => {
  'use strict';

  const { ex, v, p, shadow, table, choice, fill, build, lesson } = window.LFData;
  window.CURRICULUM_LEVELS = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM_LEVELS.push(
      {
        id: "A2",
        label: "Elemental",
        tone: "purple",
        description: "Cuenta lo que pasó, haz planes, compra con confianza y describe personas y lugares con más detalle.",
        goals: ["Pasado simple", "Futuro", "Comparaciones", "Viajes y compras"],
        modules: [
          {
            id: "A2-M1",
            title: "Ayer y hoy",
            icon: "🕰️",
            summary: "Pasado simple regular e irregular para contar experiencias terminadas.",
            lessons: [
              lesson({
                id: "a2-m1-l1",
                title: "Yesterday: past simple regular",
                subtitle: "Cuenta acciones terminadas con verbos regulares y did/didn't.",
                duration: "12 min",
                goals: ["Formar el pasado con -ed", "Usar didn't + verbo base", "Preguntar con Did"],
                rule: {
                  intro: "El pasado simple habla de acciones terminadas en un momento concreto: yesterday, last night, two days ago. Con verbos regulares añadimos -ed.",
                  points: [
                    p("Reglas de -ed", "work → worked · live → lived · study → studied · stop → stopped. Si termina en consonante + y, cambia a -ied."),
                    p("Negativas y preguntas", "I didn't work. Did you work? Después de did/didn't, el verbo vuelve a la forma base."),
                    p("Marcadores de tiempo", "yesterday, last night, last week, two days ago, in 2020. Indican que la acción ya terminó.")
                  ],
                  table: table(
                    ["Tipo", "Estructura", "Ejemplo"],
                    [
                      ["Afirmativa", "sujeto + verbo-ed", "I visited my grandmother."],
                      ["Negativa", "sujeto + didn't + verbo base", "We didn't travel last summer."],
                      ["Pregunta", "Did + sujeto + verbo base?", "Did you call your friend?"],
                      ["Respuesta corta", "Yes, I did. / No, I didn't.", "Yes, I did."]
                    ]
                  ),
                  warning: "No digas I didn't went ni Did you saw. Después de did/didn't el verbo va en forma base: didn't go, Did you see…? La -ed también puede sonar /t/ o /d/, no siempre /ed/.",
                  examples: [
                    ex("I visited my grandmother yesterday.", "Visité a mi abuela ayer."),
                    ex("She watched a film last night.", "Ella vio una película anoche."),
                    ex("We didn't travel last summer.", "No viajamos el verano pasado."),
                    ex("Did you call your friend?", "¿Llamaste a tu amigo?"),
                    ex("They played football on Saturday.", "Jugaron al fútbol el sábado."),
                    ex("He studied for the exam.", "Él estudió para el examen.")
                  ]
                },
                vocab: [
                  v("yesterday", "/ˈjestədeɪ/", "IÉS-ta-dei", "ayer", "I visited my aunt yesterday.", "Visité a mi tía ayer."),
                  v("last night", "/lɑːst naɪt/", "last náit", "anoche", "She watched a film last night.", "Ella vio una película anoche."),
                  v("visit", "/ˈvɪzɪt/", "VÍ-sit", "visitar", "We visited the museum.", "Visitamos el museo."),
                  v("watch", "/wɒtʃ/", "uoch", "ver / mirar", "They watched a series.", "Ellos vieron una serie."),
                  v("listen", "/ˈlɪsn/", "LÍ-sen", "escuchar", "I listened to a podcast.", "Escuché un pódcast."),
                  v("travel", "/ˈtrævl/", "TRÁ-vol", "viajar", "We travelled by train.", "Viajamos en tren.")
                ],
                listening: {
                  tip: "Escucha la terminación -ed. En watched suena /t/; en played suena /d/; en visited suena /ɪd/.",
                  phrases: [
                    ex("I visited my grandmother yesterday.", "Visité a mi abuela ayer."),
                    ex("She watched a film last night.", "Ella vio una película anoche."),
                    ex("We didn't travel last summer.", "No viajamos el verano pasado."),
                    ex("Did you call your friend?", "¿Llamaste a tu amigo?"),
                    ex("They played football on Saturday.", "Jugaron al fútbol el sábado.")
                  ],
                  shadow: [
                    shadow("I visited my grandmother yesterday.", "Visité a mi abuela ayer.", "Visited tiene tres sílabas: VÍ-si-ted."),
                    shadow("Did you call your friend?", "¿Llamaste a tu amigo?", "Enlaza did you como dí-yu.")
                  ]
                },
                exercises: [
                  choice("I ___ my grandparents yesterday.", ["visited", "visit", "visiting"], 0, "Yesterday pide pasado simple: visited."),
                  fill("She ___ TV last night. (watch)", ["watched"], "Watch termina en -ch: añade -ed → watched. Suena /t/.", "watch + ed"),
                  choice("We ___ travel last summer.", ["didn't", "don't", "weren't"], 0, "En pasado negativo usamos didn't + verbo base."),
                  fill("___ you call your friend? (pasado)", ["Did", "did"], "Las preguntas en pasado simple empiezan con Did.", "pregunta en pasado"),
                  build("Ordena: «Visité a mi abuela ayer».", ["I", "visited", "my", "grandmother", "yesterday"], "I visited my grandmother yesterday. Visited ya marca el pasado.", ["visit", "did"]),
                  build("Ordena: «Ellos no jugaron al fútbol».", ["They", "didn't", "play", "football"], "They didn't play football. Después de didn't usamos play, no played.", ["played", "don't"])
                ],
                writing: {
                  prompt: "Cuenta qué hiciste el fin de semana pasado en 3–5 oraciones. Usa al menos tres verbos en pasado y una negación con didn't.",
                  minWords: 28,
                  checklist: ["Uso verbos regulares con -ed", "Incluyo una expresión de tiempo pasado", "Uso didn't + verbo base"],
                  model: "Last weekend, I visited my cousin. We watched a film and listened to music. I didn't study on Saturday, but I studied on Sunday. It was a relaxing weekend."
                }
              }),
              lesson({
                id: "a2-m1-l2",
                title: "Irregular stories",
                subtitle: "Verbos irregulares, was/were y relatos del pasado.",
                duration: "12 min",
                goals: ["Reconocer verbos irregulares", "Usar was/were", "Contar una historia sencilla"],
                rule: {
                  intro: "Muchos verbos frecuentes no añaden -ed. Tienen una forma propia en pasado: go → went, see → saw, have → had. Se aprenden en contexto y con repetición.",
                  points: [
                    p("Irregulares frecuentes", "go → went · see → saw · have → had · buy → bought · make → made · meet → met · take → took · get → got."),
                    p("Was / were", "I/he/she/it was · you/we/they were. Se usa para estados y para describir en pasado: I was tired. They were at home."),
                    p("Preguntas y negativas", "Did you see…? I didn't see… Con was/were: Were you at home? I wasn't at home.")
                  ],
                  table: table(
                    ["Infinitivo", "Pasado", "Ejemplo"],
                    [
                      ["go", "went", "I went to the beach."],
                      ["see", "saw", "She saw her friends."],
                      ["have", "had", "We had dinner."],
                      ["buy", "bought", "He bought a phone."],
                      ["meet", "met", "I met her at work."],
                      ["be", "was / were", "They were happy."]
                    ]
                  ),
                  warning: "No digas I goed ni I didn't went. Tampoco Did you saw…? La forma correcta es Did you see…? Con was/were no uses did: Were you tired?",
                  examples: [
                    ex("I went to the beach last weekend.", "Fui a la playa el fin de semana pasado."),
                    ex("She saw her friends at the café.", "Ella vio a sus amigos en el café."),
                    ex("We had dinner at a restaurant.", "Cenamos en un restaurante."),
                    ex("He bought a new phone.", "Él compró un teléfono nuevo."),
                    ex("Did you meet her at the station?", "¿La conociste en la estación?"),
                    ex("They didn't go out last night.", "Ellos no salieron anoche.")
                  ]
                },
                vocab: [
                  v("went", "/went/", "uent", "fui / fue (go)", "I went to the beach.", "Fui a la playa."),
                  v("saw", "/sɔː/", "so", "vi / vio (see)", "She saw a film.", "Ella vio una película."),
                  v("had", "/hæd/", "jad", "tuve / tenía (have)", "We had dinner at eight.", "Cenamos a las ocho."),
                  v("bought", "/bɔːt/", "bot", "compré / compró (buy)", "He bought a ticket.", "Él compró un billete."),
                  v("made", "/meɪd/", "méid", "hice / hizo (make)", "She made a cake.", "Ella hizo un pastel."),
                  v("met", "/met/", "met", "conocí / conocí (meet)", "I met her in Madrid.", "La conocí en Madrid.")
                ],
                listening: {
                  tip: "Los irregulares no llevan -ed. Escucha la vocal: went, saw, bought, met.",
                  phrases: [
                    ex("I went to the beach last weekend.", "Fui a la playa el fin de semana pasado."),
                    ex("She saw her friends at the café.", "Ella vio a sus amigos en el café."),
                    ex("We had dinner at a restaurant.", "Cenamos en un restaurante."),
                    ex("He bought a new phone.", "Él compró un teléfono nuevo."),
                    ex("They didn't go out last night.", "Ellos no salieron anoche.")
                  ],
                  shadow: [
                    shadow("I went to the beach last weekend.", "Fui a la playa el fin de semana pasado.", "Enlaza went to como uén-tu."),
                    shadow("Did you meet her at the station?", "¿La conociste en la estación?", "Sube la entonación al final.")
                  ]
                },
                exercises: [
                  choice("I ___ to the beach last weekend.", ["went", "go", "goed"], 0, "El pasado de go es went. Goed no existe."),
                  fill("She ___ her friends at the café. (see)", ["saw"], "El pasado de see es saw.", "see → ?"),
                  choice("___ you buy the tickets?", ["Did", "Do", "Were"], 0, "Con buy en pasado usamos Did + verbo base: Did you buy…?"),
                  fill("We ___ dinner at a restaurant. (have)", ["had"], "El pasado de have es had.", "have → ?"),
                  build("Ordena: «Ellos no salieron anoche».", ["They", "didn't", "go", "out", "last", "night"], "They didn't go out last night. Después de didn't, go en forma base.", ["went", "don't"]),
                  build("Ordena: «¿La conociste en la estación?».", ["Did", "you", "meet", "her", "at", "the", "station"], "Did you meet her at the station? Meet va en forma base después de Did.", ["met", "Do"])
                ],
                writing: {
                  prompt: "Cuenta una excursión o un día especial del pasado en 3–5 oraciones. Usa al menos cuatro verbos irregulares y una pregunta.",
                  minWords: 30,
                  checklist: ["Uso al menos cuatro verbos irregulares", "Incluyo was o were", "Escribo una pregunta en pasado"],
                  model: "Last summer, I went to the mountains with my friends. We saw a beautiful lake and had lunch outside. I bought a small map, but we didn't use it. Did you go anywhere last summer?"
                }
              })
            ]
          },
          {
            id: "A2-M2",
            title: "Planes y comparaciones",
            icon: "🚀",
            summary: "Futuro con going to y will, comparativos y superlativos.",
            lessons: [
              lesson({
                id: "a2-m2-l1",
                title: "Plans: going to & will",
                subtitle: "Diferencia planes, predicciones y decisiones espontáneas.",
                duration: "12 min",
                goals: ["Usar going to para planes", "Usar will para predicciones y decisiones", "Preguntar sobre planes"],
                rule: {
                  intro: "Going to suele expresar planes e intenciones ya decididas. Will aparece en predicciones, promesas, ofertas y decisiones que tomas al momento.",
                  points: [
                    p("Going to + verbo", "I'm going to visit my family. She's going to start a course. El plan ya está pensado."),
                    p("Will + verbo", "I'll help you. It will rain tomorrow. We'll probably stay at home. Decisión espontánea, predicción o promesa."),
                    p("Preguntas", "Are you going to come? Will you help me? La respuesta corta usa el auxiliar: Yes, I am / Yes, I will.")
                  ],
                  table: table(
                    ["Uso", "Forma", "Ejemplo"],
                    [
                      ["Plan decidido", "am/is/are going to + verbo", "I'm going to travel in July."],
                      ["Predicción", "will + verbo", "It will be sunny tomorrow."],
                      ["Oferta o promesa", "will + verbo", "I'll call you tonight."],
                      ["Pregunta", "Are you going to…? / Will you…?", "Are you going to come?"]
                    ]
                  ),
                  warning: "No digas I will going to travel ni I go to travel next week. Usa I'm going to travel o I will travel. En inglés no se usa will después de when en el futuro: when I arrive, no when I will arrive.",
                  examples: [
                    ex("I'm going to visit my family next week.", "Voy a visitar a mi familia la próxima semana."),
                    ex("She's going to start a course.", "Ella va a empezar un curso."),
                    ex("We'll probably stay at home.", "Probablemente nos quedaremos en casa."),
                    ex("I'll help you with that bag.", "Te ayudaré con esa bolsa."),
                    ex("It will rain tomorrow.", "Lloverá mañana."),
                    ex("Are you going to come to the party?", "¿Vas a venir a la fiesta?")
                  ]
                },
                vocab: [
                  v("tomorrow", "/təˈmɒrəʊ/", "tu-MÓ-rou", "mañana", "I'll call you tomorrow.", "Te llamaré mañana."),
                  v("next week", "/nekst wiːk/", "nekst uík", "la próxima semana", "We're going to travel next week.", "Vamos a viajar la próxima semana."),
                  v("plan", "/plæn/", "plan", "plan", "What's your plan?", "¿Cuál es tu plan?"),
                  v("probably", "/ˈprɒbəbli/", "PRÓ-ba-bli", "probablemente", "It'll probably rain.", "Probablemente lloverá."),
                  v("decide", "/dɪˈsaɪd/", "di-SÁID", "decidir", "I'll decide later.", "Decidiré más tarde."),
                  v("promise", "/ˈprɒmɪs/", "PRÓ-mis", "prometer", "I promise I'll help.", "Prometo que ayudaré.")
                ],
                listening: {
                  tip: "Escucha la contracción I'll /aɪl/ y la forma I'm going to /aɪm ˈɡəʊɪŋ tə/.",
                  phrases: [
                    ex("I'm going to visit my family next week.", "Voy a visitar a mi familia la próxima semana."),
                    ex("We'll probably stay at home.", "Probablemente nos quedaremos en casa."),
                    ex("I'll help you with that bag.", "Te ayudaré con esa bolsa."),
                    ex("It will rain tomorrow.", "Lloverá mañana."),
                    ex("Are you going to come to the party?", "¿Vas a venir a la fiesta?")
                  ],
                  shadow: [
                    shadow("I'm going to visit my family.", "Voy a visitar a mi familia.", "Une going to como góu-in-tu."),
                    shadow("I'll help you with that bag.", "Te ayudaré con esa bolsa.", "I'll suena como una sola sílaba: áil.")
                  ]
                },
                exercises: [
                  choice("I ___ visit my family next week.", ["'m going to", "will to", "go to"], 0, "Un plan ya decidido usa am/is/are going to + verbo."),
                  fill("She ___ probably stay at home. (will)", ["will", "'ll"], "Will + verbo expresa una predicción. También puedes usar she'll.", "predicción"),
                  choice("It ___ rain tomorrow.", ["will", "going", "is"], 0, "Will + verbo base expresa una predicción: It will rain."),
                  fill("I ___ help you with that bag. (decisión espontánea)", ["will", "'ll"], "Para una decisión tomada al momento usamos will.", "oferta espontánea"),
                  build("Ordena: «Vamos a viajar el próximo verano».", ["We're", "going", "to", "travel", "next", "summer"], "We're going to travel next summer. We're = we are.", ["will", "go"]),
                  build("Ordena: «¿Vendrás a la fiesta?».", ["Will", "you", "come", "to", "the", "party"], "Will you come to the party? Will va antes del sujeto en preguntas.", ["going", "are"])
                ],
                writing: {
                  prompt: "Escribe 3–5 oraciones sobre tus planes para el próximo fin de semana. Usa going to al menos dos veces y will al menos una vez.",
                  minWords: 28,
                  checklist: ["Uso am/is/are going to + verbo", "Uso will + verbo", "Incluyo una expresión de futuro"],
                  model: "Next weekend, I'm going to visit my cousin. We're going to have lunch together and then we'll probably walk around the city. I'll take some photos. It will be a nice day."
                }
              }),
              lesson({
                id: "a2-m2-l2",
                title: "Bigger, better, the best",
                subtitle: "Compara personas y lugares con comparativos y superlativos.",
                duration: "12 min",
                goals: ["Formar comparativos", "Formar superlativos", "Usar than y as…as"],
                rule: {
                  intro: "Los comparativos comparan dos cosas: bigger than. Los superlativos destacan una dentro de un grupo: the biggest. Los adjetivos cortos y largos siguen patrones distintos.",
                  points: [
                    p("Adjetivos cortos", "big → bigger → the biggest · cheap → cheaper → the cheapest. Si termina en consonante + vocal + consonante, duplica la consonante."),
                    p("Adjetivos largos", "expensive → more expensive → the most expensive · interesting → more interesting → the most interesting."),
                    p("Irregulares y comparaciones", "good → better → the best · bad → worse → the worst. Usa than para comparar y as…as para igualdad.")
                  ],
                  table: table(
                    ["Adjetivo", "Comparativo", "Superlativo"],
                    [
                      ["cheap", "cheaper than", "the cheapest"],
                      ["big", "bigger than", "the biggest"],
                      ["expensive", "more expensive than", "the most expensive"],
                      ["good", "better than", "the best"],
                      ["bad", "worse than", "the worst"]
                    ]
                  ),
                  warning: "No digas more better ni more easier. Better y easier ya son comparativos. Tampoco digas bigger that: la palabra de comparación es than.",
                  examples: [
                    ex("This city is bigger than my town.", "Esta ciudad es más grande que mi pueblo."),
                    ex("The blue jacket is cheaper than the black one.", "La chaqueta azul es más barata que la negra."),
                    ex("This is the most interesting book I have.", "Este es el libro más interesante que tengo."),
                    ex("She's as tall as her brother.", "Ella es tan alta como su hermano."),
                    ex("The best time to visit is spring.", "La mejor época para visitar es la primavera."),
                    ex("It's the busiest street in the city.", "Es la calle más concurrida de la ciudad.")
                  ]
                },
                vocab: [
                  v("bigger", "/ˈbɪɡə/", "BÍ-ga", "más grande", "My city is bigger than yours.", "Mi ciudad es más grande que la tuya."),
                  v("cheaper", "/ˈtʃiːpə/", "CHÍI-pa", "más barato", "This café is cheaper.", "Este café es más barato."),
                  v("more expensive", "/mɔːr ɪkˈspensɪv/", "mor iks-PÉN-siv", "más caro", "That phone is more expensive.", "Ese teléfono es más caro."),
                  v("the best", "/ðə best/", "de best", "el/la mejor", "This is the best option.", "Esta es la mejor opción."),
                  v("as…as", "/əz … əz/", "as … as", "tan… como", "She's as tall as me.", "Ella es tan alta como yo."),
                  v("crowded", "/ˈkraʊdɪd/", "KRÁU-did", "concurrido / lleno", "The city is crowded in summer.", "La ciudad está llena en verano.")
                ],
                listening: {
                  tip: "Fíjate en la sílaba tónica: BIG-ger, CHÉA-per, more ex-PEN-sive.",
                  phrases: [
                    ex("This city is bigger than my town.", "Esta ciudad es más grande que mi pueblo."),
                    ex("The blue jacket is cheaper.", "La chaqueta azul es más barata."),
                    ex("This is the most interesting book I have.", "Este es el libro más interesante que tengo."),
                    ex("She's as tall as her brother.", "Ella es tan alta como su hermano."),
                    ex("It's the busiest street in the city.", "Es la calle más concurrida de la ciudad.")
                  ],
                  shadow: [
                    shadow("This city is bigger than my town.", "Esta ciudad es más grande que mi pueblo.", "Enlaza bigger than como bí-ga-dan."),
                    shadow("She's as tall as her brother.", "Ella es tan alta como su hermano.", "Pronuncia as…as con vocales breves.")
                  ]
                },
                exercises: [
                  choice("This city is ___ than my town.", ["bigger", "big", "more big"], 0, "Big duplica la consonante y añade -er: bigger than."),
                  fill("This is the ___ interesting book I have. (superlativo)", ["most"], "Con adjetivos largos usamos the most + adjetivo.", "interesting = largo"),
                  choice("She's as tall ___ her brother.", ["as", "than", "like"], 0, "La estructura de igualdad es as + adjetivo + as."),
                  fill("The blue jacket is ___ than the black one. (cheap)", ["cheaper"], "Cheap es corto: añade -er → cheaper.", "cheap → ?"),
                  build("Ordena: «Este es el mejor restaurante del pueblo».", ["This", "is", "the", "best", "restaurant", "in", "town"], "This is the best restaurant in town. Best es el superlativo irregular de good.", ["better", "most"]),
                  build("Ordena: «Mi teléfono es más caro que el tuyo».", ["My", "phone", "is", "more", "expensive", "than", "yours"], "My phone is more expensive than yours. Usa more con adjetivos largos y than para comparar.", ["most", "that"])
                ],
                writing: {
                  prompt: "Compara dos ciudades, barrios o lugares que conozcas en 3–5 oraciones. Usa dos comparativos, un superlativo y as…as.",
                  minWords: 30,
                  checklist: ["Uso -er o more + adjetivo", "Uso than correctamente", "Incluyo un superlativo con the"],
                  model: "My city is bigger than my hometown, but it is more expensive. The parks in my hometown are quieter, and the food is cheaper. However, my city has the best museums. In summer, the center is as crowded as the beach."
                }
              })
            ]
          },
          {
            id: "A2-M3",
            title: "Compras y cantidades",
            icon: "🛍️",
            summary: "Contables, incontables, cuantificadores y frecuencia para hablar de hábitos y compras.",
            lessons: [
              lesson({
                id: "a2-m3-l1",
                title: "How much? How many?",
                subtitle: "Contables e incontables con some, any, much, many y a lot of.",
                duration: "12 min",
                goals: ["Distinguir contables e incontables", "Usar some y any", "Elegir much, many o a lot of"],
                rule: {
                  intro: "Los sustantivos contables se pueden contar: one apple, two apples. Los incontables no tienen plural: water, money, information. Esto cambia las palabras que usamos delante.",
                  points: [
                    p("Some y any", "Some en afirmativas y ofertas: some water, some apples. Any en negativas y preguntas: any milk, any questions?"),
                    p("Much, many, a lot of", "Much + incontable, many + contable plural, a lot of + ambos. En conversación a lot of es muy frecuente."),
                    p("Cantidades pequeñas", "A little + incontable (a little milk) · a few + contable plural (a few friends).")
                  ],
                  table: table(
                    ["Cuantificador", "Se usa con", "Ejemplo"],
                    [
                      ["much", "incontable", "How much money?"],
                      ["many", "contable plural", "How many books?"],
                      ["a lot of", "ambos", "a lot of water / books"],
                      ["a little", "incontable", "a little milk"],
                      ["a few", "contable plural", "a few questions"]
                    ]
                  ),
                  warning: "No digas informations, advices ni furnitures: son incontables y no llevan plural. Tampoco How many money: money es incontable, así que se dice How much money?",
                  examples: [
                    ex("I need some information.", "Necesito algo de información."),
                    ex("We don't have any apples.", "No tenemos manzanas."),
                    ex("How much money do you have?", "¿Cuánto dinero tienes?"),
                    ex("How many books are there?", "¿Cuántos libros hay?"),
                    ex("There's a little milk in the fridge.", "Hay un poco de leche en la nevera."),
                    ex("I have a few questions about the course.", "Tengo algunas preguntas sobre el curso.")
                  ]
                },
                vocab: [
                  v("money", "/ˈmʌni/", "MÁ-ni", "dinero", "How much money do you need?", "¿Cuánto dinero necesitas?"),
                  v("information", "/ˌɪnfəˈmeɪʃn/", "in-fa-MÉI-shon", "información", "I need some information.", "Necesito información."),
                  v("advice", "/ədˈvaɪs/", "ad-VÁIS", "consejo(s)", "She gave me good advice.", "Ella me dio un buen consejo."),
                  v("furniture", "/ˈfɜːnɪtʃə/", "FÉR-ni-cha", "muebles", "We bought new furniture.", "Compramos muebles nuevos."),
                  v("apple", "/ˈæpl/", "Á-pol", "manzana", "There are three apples.", "Hay tres manzanas."),
                  v("water", "/ˈwɔːtə/", "UÓ-ta", "agua", "I'd like some water.", "Quisiera un poco de agua.")
                ],
                listening: {
                  tip: "Escucha si el sustantivo lleva plural. Esa pista te dice si usar many o much.",
                  phrases: [
                    ex("How much money do you have?", "¿Cuánto dinero tienes?"),
                    ex("How many books are there?", "¿Cuántos libros hay?"),
                    ex("We don't have any apples.", "No tenemos manzanas."),
                    ex("There's a little milk in the fridge.", "Hay un poco de leche en la nevera."),
                    ex("I need some information.", "Necesito información.")
                  ],
                  shadow: [
                    shadow("How much money do you need?", "¿Cuánto dinero necesitas?", "Enlaza how much como jáu mach."),
                    shadow("I have a few questions.", "Tengo algunas preguntas.", "Questions empieza con /kw/ y lleva s final.")
                  ]
                },
                exercises: [
                  choice("I need some ___.", ["information", "informations", "an information"], 0, "Information es incontable: no tiene plural ni lleva a/an."),
                  fill("There aren't ___ apples.", ["any"], "En negativas usamos any + sustantivo plural.", "negativa"),
                  choice("How ___ money do you have?", ["much", "many", "a lot"], 0, "Money es incontable, por eso usamos much."),
                  fill("How ___ books are there?", ["many"], "Books es contable plural, por eso usamos many.", "contable plural"),
                  build("Ordena: «Hay un poco de leche en la nevera».", ["There", "is", "a", "little", "milk", "in", "the", "fridge"], "There is a little milk in the fridge. A little se usa con incontables.", ["many", "some"]),
                  build("Ordena: «Tengo algunas preguntas sobre el curso».", ["I", "have", "a", "few", "questions", "about", "the", "course"], "I have a few questions about the course. A few se usa con contables plurales.", ["much", "any"])
                ],
                writing: {
                  prompt: "Escribe una lista de compras y explica cantidades en 3–5 oraciones. Usa some, any, much, many, a little o a few.",
                  minWords: 27,
                  checklist: ["Uso some o any", "Uso much o many en una pregunta", "Incluyo a little o a few"],
                  model: "We need some fruit and a few vegetables. We don't have any milk, so please buy some. How much water do we have? We have a little, but we need more. How many apples are there?"
                }
              }),
              lesson({
                id: "a2-m3-l2",
                title: "How often?",
                subtitle: "Expresiones de frecuencia para hablar de hábitos y rutinas.",
                duration: "11 min",
                goals: ["Preguntar How often", "Usar once, twice, three times", "Colocar adverbios de frecuencia"],
                rule: {
                  intro: "How often pregunta por la frecuencia. Puedes responder con adverbios (always, rarely) o con expresiones como once a week, every Friday, three times a month.",
                  points: [
                    p("Frecuencia exacta", "once a week, twice a week, three times a month, every day. No digas twice in a week: se dice twice a week."),
                    p("Frecuencia aproximada", "always, usually, often, sometimes, rarely, never. Van antes del verbo principal y después de to be."),
                    p("Días y momentos", "on Mondays, on weekends, in the morning, at night. Usa on con días.")
                  ],
                  table: table(
                    ["Expresión", "Significado", "Ejemplo"],
                    [
                      ["once a week", "una vez por semana", "I exercise once a week."],
                      ["twice a month", "dos veces al mes", "We meet twice a month."],
                      ["every Friday", "todos los viernes", "She studies every Friday."],
                      ["rarely", "raramente", "He rarely eats meat."],
                      ["never", "nunca", "They never watch TV."]
                    ]
                  ),
                  warning: "No digas I go always to the gym. El adverbio va antes del verbo: I always go. Tampoco digas twice in a week: twice a week.",
                  examples: [
                    ex("How often do you exercise?", "¿Con qué frecuencia haces ejercicio?"),
                    ex("I go to the gym twice a week.", "Voy al gimnasio dos veces por semana."),
                    ex("She rarely eats meat.", "Ella rara vez come carne."),
                    ex("We meet every Friday.", "Nos reunimos todos los viernes."),
                    ex("He studies on weekends.", "Él estudia los fines de semana."),
                    ex("They never watch TV in the morning.", "Ellos nunca ven la televisión por la mañana.")
                  ]
                },
                vocab: [
                  v("once", "/wʌns/", "uans", "una vez", "I call her once a week.", "La llamo una vez por semana."),
                  v("twice", "/twaɪs/", "tuáis", "dos veces", "We meet twice a month.", "Nos reunimos dos veces al mes."),
                  v("three times", "/θriː taɪmz/", "zríi táims", "tres veces", "She exercises three times a week.", "Ella hace ejercicio tres veces por semana."),
                  v("rarely", "/ˈreəli/", "RÍR-li", "raramente", "He rarely drinks coffee.", "Él rara vez toma café."),
                  v("every day", "/ˈevri deɪ/", "ÉV-ri déi", "todos los días", "I read every day.", "Leo todos los días."),
                  v("on weekends", "/ɒn ˌwiːkˈendz/", "on uík-ends", "los fines de semana", "We relax on weekends.", "Descansamos los fines de semana.")
                ],
                listening: {
                  tip: "Escucha how often al principio de la pregunta y la -s de weekends.",
                  phrases: [
                    ex("How often do you exercise?", "¿Con qué frecuencia haces ejercicio?"),
                    ex("I go to the gym twice a week.", "Voy al gimnasio dos veces por semana."),
                    ex("She rarely eats meat.", "Ella rara vez come carne."),
                    ex("We meet every Friday.", "Nos reunimos todos los viernes."),
                    ex("They never watch TV in the morning.", "Ellos nunca ven la televisión por la mañana.")
                  ],
                  shadow: [
                    shadow("How often do you exercise?", "¿Con qué frecuencia haces ejercicio?", "Enlaza how often como jáu ó-fen."),
                    shadow("I go to the gym twice a week.", "Voy al gimnasio dos veces por semana.", "Twice se pronuncia tuáis.")
                  ]
                },
                exercises: [
                  choice("How ___ do you exercise?", ["often", "much", "many"], 0, "How often pregunta por la frecuencia."),
                  fill("I go to the gym ___ a week. (2 veces)", ["twice"], "Dos veces se dice twice. La expresión es twice a week.", "dos veces"),
                  choice("She ___ eats meat.", ["rarely", "rare", "rarity"], 0, "Rarely es el adverbio de frecuencia: rara vez."),
                  fill("We meet ___ Friday.", ["every"], "Every Friday significa todos los viernes.", "todos los"),
                  build("Ordena: «Normalmente estudio los fines de semana».", ["I", "usually", "study", "on", "weekends"], "I usually study on weekends. Usually va antes del verbo principal.", ["always", "weekend"]),
                  build("Ordena: «¿Con qué frecuencia juegas al tenis?».", ["How", "often", "do", "you", "play", "tennis"], "How often do you play tennis? El auxiliar do va antes del sujeto.", ["much", "are"])
                ],
                writing: {
                  prompt: "Describe tus hábitos semanales en 3–5 oraciones. Usa How often en una pregunta y al menos tres expresiones de frecuencia.",
                  minWords: 27,
                  checklist: ["Uso once, twice o three times", "Uso un adverbio como usually o rarely", "Incluyo una pregunta con How often"],
                  model: "How often do you exercise? I usually walk three times a week. I rarely go to the gym, but I always stretch in the morning. On weekends, I sometimes play tennis with a friend."
                }
              })
            ]
          },
          {
            id: "A2-M4",
            title: "Viajes y descripciones",
            icon: "✈️",
            summary: "Situaciones de viaje, presente continuo y descripciones de personas y lugares.",
            lessons: [
              lesson({
                id: "a2-m4-l1",
                title: "At the airport",
                subtitle: "Presente continuo para acciones en curso y vocabulario de viaje.",
                duration: "12 min",
                goals: ["Usar el presente continuo", "Hablar de viajes", "Distinguir presente simple y continuo"],
                rule: {
                  intro: "El presente continuo describe acciones que ocurren ahora o alrededor de ahora: I'm waiting, she's checking in. Se forma con am/is/are + verbo-ing.",
                  points: [
                    p("Forma", "I'm waiting · you're travelling · he's boarding · we're checking in. En negativas: I'm not taking a suitcase."),
                    p("Preguntas", "Are you travelling alone? Is the train delayed? La respuesta corta usa to be: Yes, I am / No, it isn't."),
                    p("Simple vs continuo", "I usually travel by train (hábito) · I'm travelling by train today (ahora).")
                  ],
                  table: table(
                    ["Tipo", "Estructura", "Ejemplo"],
                    [
                      ["Afirmativa", "am/is/are + verbo-ing", "I'm waiting at gate 12."],
                      ["Negativa", "am/is/are + not + verbo-ing", "I'm not taking a suitcase."],
                      ["Pregunta", "am/is/are + sujeto + verbo-ing?", "Are you travelling alone?"],
                      ["Contraste", "hábito vs ahora", "I usually travel by train / I'm travelling today."]
                    ]
                  ),
                  warning: "No digas I go now cuando la acción está en curso: I'm going now. Tampoco digas I am agree: la expresión correcta es I agree.",
                  examples: [
                    ex("I'm waiting at gate 12.", "Estoy esperando en la puerta 12."),
                    ex("She's checking in her luggage.", "Ella está facturando su equipaje."),
                    ex("Are you travelling alone?", "¿Viajas solo/a?"),
                    ex("The train is delayed.", "El tren está retrasado."),
                    ex("We usually travel by train.", "Normalmente viajamos en tren."),
                    ex("I'm not taking a suitcase.", "No voy a llevar maleta.")
                  ]
                },
                vocab: [
                  v("ticket", "/ˈtɪkɪt/", "TÍ-kit", "billete", "Here's my ticket.", "Aquí está mi billete."),
                  v("passport", "/ˈpɑːspɔːt/", "PÁS-port", "pasaporte", "Can I see your passport?", "¿Puedo ver su pasaporte?"),
                  v("luggage", "/ˈlʌɡɪdʒ/", "LÁ-guidch", "equipaje", "My luggage is heavy.", "Mi equipaje pesa mucho."),
                  v("gate", "/ɡeɪt/", "guéit", "puerta de embarque", "The gate is number 12.", "La puerta es la 12."),
                  v("delay", "/dɪˈleɪ/", "di-LÉI", "retraso", "There's a delay of 30 minutes.", "Hay un retraso de 30 minutos."),
                  v("board", "/bɔːd/", "bord", "embarcar", "We board at nine.", "Embarcamos a las nueve.")
                ],
                listening: {
                  tip: "Escucha la diferencia entre I travel (hábito) y I'm travelling (ahora).",
                  phrases: [
                    ex("I'm waiting at gate 12.", "Estoy esperando en la puerta 12."),
                    ex("She's checking in her luggage.", "Ella está facturando su equipaje."),
                    ex("Are you travelling alone?", "¿Viajas solo/a?"),
                    ex("The train is delayed.", "El tren está retrasado."),
                    ex("We usually travel by train.", "Normalmente viajamos en tren.")
                  ],
                  shadow: [
                    shadow("I'm waiting at gate twelve.", "Estoy esperando en la puerta doce.", "Enlaza waiting at como uéi-tin-at."),
                    shadow("Are you travelling alone?", "¿Viajas solo/a?", "Sube la entonación al final.")
                  ]
                },
                exercises: [
                  choice("I ___ at gate 12.", ["'m waiting", "wait", "waits"], 0, "La acción ocurre ahora: I'm waiting."),
                  fill("She ___ checking in her luggage. (be)", ["is", "'s"], "Con she usamos is + verbo-ing: she's checking in.", "she + to be"),
                  choice("___ you travelling alone?", ["Are", "Do", "Is"], 0, "Con you usamos Are en presente continuo."),
                  fill("The train is ___ by thirty minutes. (retrasado)", ["delayed"], "Delayed significa retrasado. Se forma con be + delayed.", "delay → ?"),
                  build("Ordena: «Embarcamos en la puerta siete».", ["We're", "boarding", "at", "gate", "seven"], "We're boarding at gate seven. We're = we are.", ["board", "is"]),
                  build("Ordena: «No llevo maleta».", ["I'm", "not", "taking", "a", "suitcase"], "I'm not taking a suitcase. La negativa va con am/is/are + not.", ["don't", "take"])
                ],
                writing: {
                  prompt: "Escribe un mensaje de 3–5 oraciones desde un aeropuerto o estación. Usa el presente continuo, una pregunta y dos palabras de viaje.",
                  minWords: 28,
                  checklist: ["Uso am/is/are + verbo-ing", "Incluyo una pregunta", "Uso vocabulario de viaje"],
                  model: "Hi! I'm waiting at gate 12. My flight is delayed, so I'm drinking a coffee. Are you coming to the airport? My luggage is already checked in. See you soon!"
                }
              }),
              lesson({
                id: "a2-m4-l2",
                title: "What does she look like?",
                subtitle: "Describe apariencia, personalidad y ropa con be, have got y orden de adjetivos.",
                duration: "12 min",
                goals: ["Describir apariencia", "Usar have got", "Ordenar adjetivos"],
                rule: {
                  intro: "Para describir a alguien usamos be + adjetivo para cualidades y have got para partes del cuerpo, pelo o complementos. El orden de los adjetivos suele ser opinión, tamaño, edad, color.",
                  points: [
                    p("Be + adjetivo", "She's tall. He's friendly. No uses have para cualidades: no He has friendly."),
                    p("Have got", "I've got blue eyes. She's got curly hair. En tercera persona: has got o 's got."),
                    p("Orden de adjetivos", "a small old house · a beautiful red car. Opinión → tamaño → edad → color.")
                  ],
                  table: table(
                    ["Verbo", "Uso", "Ejemplo"],
                    [
                      ["be", "cualidades y estados", "She is tall and friendly."],
                      ["have got", "pelo, ojos, objetos", "He has got short hair."],
                      ["wear", "ropa y complementos", "She is wearing glasses."],
                      ["look like", "parecido físico", "He looks like his father."]
                    ]
                  ),
                  warning: "No digas She has 25 years: la edad usa to be. Tampoco He has friendly: las cualidades van con be. Y el orden es a small old house, no a old small house.",
                  examples: [
                    ex("She's tall and has curly hair.", "Ella es alta y tiene el pelo rizado."),
                    ex("He's very friendly.", "Él es muy simpático."),
                    ex("They've got two children.", "Ellos tienen dos hijos."),
                    ex("My brother looks like my father.", "Mi hermano se parece a mi padre."),
                    ex("It's a small old house.", "Es una casa pequeña y antigua."),
                    ex("She's wearing glasses.", "Ella lleva gafas.")
                  ]
                },
                vocab: [
                  v("tall", "/tɔːl/", "tol", "alto/a", "My sister is tall.", "Mi hermana es alta."),
                  v("curly", "/ˈkɜːli/", "KÉR-li", "rizado/a", "He has curly hair.", "Él tiene el pelo rizado."),
                  v("friendly", "/ˈfrendli/", "FRÉND-li", "simpático/a", "She's very friendly.", "Ella es muy simpática."),
                  v("shy", "/ʃaɪ/", "shái", "tímido/a", "He's a little shy.", "Él es un poco tímido."),
                  v("glasses", "/ˈɡlɑːsɪz/", "GLÁ-sis", "gafas", "She's wearing glasses.", "Ella lleva gafas."),
                  v("beard", "/bɪəd/", "bird", "barba", "He's got a short beard.", "Él tiene una barba corta.")
                ],
                listening: {
                  tip: "Escucha la diferencia entre has /hæz/ y is /ɪz/. También la -s de glasses.",
                  phrases: [
                    ex("She's tall and has curly hair.", "Ella es alta y tiene el pelo rizado."),
                    ex("He's very friendly.", "Él es muy simpático."),
                    ex("They've got two children.", "Ellos tienen dos hijos."),
                    ex("My brother looks like my father.", "Mi hermano se parece a mi padre."),
                    ex("She's wearing glasses.", "Ella lleva gafas.")
                  ],
                  shadow: [
                    shadow("She's tall and has curly hair.", "Ella es alta y tiene el pelo rizado.", "Enlaza tall and como tol-an."),
                    shadow("He looks like his father.", "Él se parece a su padre.", "Looks like suena casi como luks-laik.")
                  ]
                },
                exercises: [
                  choice("She ___ tall and friendly.", ["is", "has", "have"], 0, "Las cualidades usan be: She is tall and friendly."),
                  fill("He ___ got a beard. (have)", ["has", "'s"], "Con he usamos has got. La contracción es he's got.", "he + have got"),
                  choice("It's a ___ house.", ["small old", "old small", "small an old"], 0, "El orden habitual es tamaño + edad: small old house."),
                  fill("My sister ___ like my mother. (look)", ["looks"], "Con she, look añade -s: looks like.", "she + look"),
                  build("Ordena: «Ella tiene el pelo rizado y gafas».", ["She", "has", "curly", "hair", "and", "glasses"], "She has curly hair and glasses. Have got/has got se usa para el pelo y los complementos.", ["is", "beard"]),
                  build("Ordena: «Él es muy simpático pero un poco tímido».", ["He's", "very", "friendly", "but", "a", "little", "shy"], "He's very friendly but a little shy. Friendly es una cualidad y va con be.", ["has", "much"])
                ],
                writing: {
                  prompt: "Describe a una persona que conoces en 3–5 oraciones. Incluye apariencia, personalidad, ropa o complementos y un parecido físico.",
                  minWords: 30,
                  checklist: ["Uso be + adjetivo", "Uso have got o wearing", "Incluyo el orden correcto de un adjetivo"],
                  model: "My best friend is tall and has curly hair. She's very friendly, but she's a little shy with new people. She usually wears glasses and a blue jacket. She looks like her mother."
                }
              })
            ]
          }
        ]
      }
  );
})();

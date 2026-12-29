/* =========================================================================
   LoomEng · src/data/levels/c1.js
   Nivel C1 · AVANZADO · Avanzado
   ========================================================================= */

(() => {
  'use strict';

  const { ex, v, p, shadow, table, choice, fill, build, lesson } = window.LFData;
  window.CURRICULUM_LEVELS = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM_LEVELS.push(
      {
        id: "C1",
        label: "Avanzado",
        tone: "purple",
        description: "Domina estructuras formales, matices modales y estrategias de lectura y escritura propias de un usuario competente.",
        goals: ["Inversión y subjuntivo", "Matiz modal", "Registro y persuasión", "Síntesis crítica"],
        modules: [
          {
            id: "C1-M1",
            title: "Estructuras formales",
            icon: "🏛️",
            summary: "Inversión, subjuntivo y fórmulas de registro alto para hablar y escribir con precisión.",
            lessons: [
              lesson({
                id: "c1-m1-l1",
                title: "Never have I… · Inversión",
                subtitle: "Da énfasis con adverbios negativos y condicionales invertidos.",
                duration: "18 min",
                goals: ["Invertir tras adverbios negativos", "Usar Had/Should/Were", "Evitar errores de orden"],
                rule: {
                  intro: "La inversión coloca el auxiliar delante del sujeto para dar énfasis o adoptar un registro formal. Es obligatoria tras ciertos adverbios negativos al inicio de la frase y en condicionales sin if.",
                  points: [
                    p("Adverbios negativos iniciales", "Never, rarely, seldom, hardly, scarcely, no sooner, not only, under no circumstances y little provocan inversión: Never have I seen such dedication."),
                    p("Not only y No sooner", "Not only did she finish early, but she also helped others. No sooner had we arrived than it started raining. El auxiliar va antes del sujeto."),
                    p("Condicionales sin if", "Had I known…, Should you need help…, Were I in your position…. No añadas if ni would en la misma cláusula."),
                    p("Solo con el auxiliar", "Si no hay auxiliar, usa do/does/did: Rarely does he complain. Nunca inviertas el verbo principal sin auxiliar: Rarely complains he es incorrecto.")
                  ],
                  table: table(
                    ["Disparador", "Estructura", "Ejemplo"],
                    [
                      ["Never", "Never + aux + sujeto", "Never have I felt so relieved."],
                      ["Not only", "Not only + aux + sujeto + verbo", "Not only did he apologise, but he also paid."],
                      ["Hardly", "Hardly + had + sujeto + participio", "Hardly had we sat down when the phone rang."],
                      ["Had", "Had + sujeto + participio", "Had I known, I would have waited."]
                    ]
                  ),
                  warning: "No mezcles inversión y orden normal: «Never I have seen» es incorrecto; «Never have I seen» es correcto. En «No sooner… than», usa than, no when. Y no pongas would en la cláusula invertida: Had I would have known es un error.",
                  examples: [
                    ex("Never have I seen such dedication.", "Nunca he visto tanta dedicación."),
                    ex("Not only did she finish early, but she also helped the others.", "No solo terminó antes, sino que además ayudó a los demás."),
                    ex("Hardly had we sat down when the phone rang.", "Apenas nos habíamos sentado cuando sonó el teléfono."),
                    ex("Had I known about the delay, I would have left later.", "De haber sabido el retraso, habría salido más tarde."),
                    ex("Should you need further assistance, please contact the coordinator.", "Si necesita más ayuda, póngase en contacto con el coordinador."),
                    ex("Only after the meeting did we realise the scale of the problem.", "Solo después de la reunión nos dimos cuenta de la magnitud del problema.")
                  ]
                },
                vocab: [
                  v("dedication", "/ˌdedɪˈkeɪʃn/", "de-di-KÉI-shon", "dedicación", "Her dedication to the project was inspiring.", "Su dedicación al proyecto era inspiradora."),
                  v("scarcely", "/ˈskeəsli/", "SKÉAS-li", "apenas", "Scarcely had he spoken when the crowd cheered.", "Apenas había hablado cuando la multitud vitoreó."),
                  v("no sooner", "/nəʊ ˈsuːnə/", "nou SÚU-na", "tan pronto como, apenas", "No sooner had we left than it began to snow.", "Apenas habíamos salido cuando empezó a nevar."),
                  v("under no circumstances", "/ˌʌndə nəʊ ˈsɜːkəmstənsɪz/", "AN-da nou SÉR-kom-stan-siz", "bajo ninguna circunstancia", "Under no circumstances should you share the password.", "Bajo ninguna circunstancia debes compartir la contraseña."),
                  v("not until", "/nɒt ənˈtɪl/", "not an-TÍL", "no hasta que", "Not until later did we understand the risk.", "No fue hasta más tarde que entendimos el riesgo."),
                  v("little did", "/ˈlɪtl dɪd/", "LÍ-tl did", "poco imaginaba", "Little did she know that everything would change.", "Poco imaginaba ella que todo cambiaría.")
                ],
                listening: {
                  tip: "La inversión suele llevar un acento fuerte en el adverbio inicial. Escucha Never have I… y Not only did she… como bloques rítmicos, sin pausas internas.",
                  phrases: [
                    ex("Never have I seen such a convincing presentation.", "Nunca he visto una presentación tan convincente."),
                    ex("Not only did they finish on time, but they also came in under budget.", "No solo terminaron a tiempo, sino que además se ajustaron al presupuesto."),
                    ex("Hardly had the meeting started when the fire alarm went off.", "Apenas había empezado la reunión cuando sonó la alarma de incendios."),
                    ex("Had we known earlier, we would have changed the plan.", "De haberlo sabido antes, habríamos cambiado el plan."),
                    ex("Under no circumstances should this information be shared.", "Bajo ninguna circunstancia debe compartirse esta información.")
                  ],
                  shadow: [
                    shadow("Never have I seen such a convincing presentation.", "Nunca he visto una presentación tan convincente.", "Acentúa Never y convincing; enlaza have I como je-VÁI."),
                    shadow("Hardly had the meeting started when the fire alarm went off.", "Apenas había empezado la reunión cuando sonó la alarma.", "Agrupa hardly had y haz una pausa mínima antes de when.")
                  ]
                },
                exercises: [
                  choice("Never ___ I seen such dedication.", ["have", "had", "did"], 0, "Never al inicio exige inversión: Never have I seen."),
                  fill("Not only ___ she finish early, but she also helped others.", ["did"], "Con pasado simple y sin auxiliar, la inversión usa did + infinitivo.", "auxiliar de pasado"),
                  choice("Hardly ___ we sat down when the phone rang.", ["had", "have", "did"], 0, "Hardly had + sujeto + participio forma la estructura de pasado."),
                  fill("Had I ___ about the delay, I would have left later.", ["known"], "Had + sujeto + participio: Had I known.", "know en participio"),
                  build("Ordena: «Nunca he visto tanta dedicación».", ["Never", "have", "I", "seen", "such", "dedication"], "Never have I seen such dedication. El auxiliar have va delante del sujeto I.", ["did", "saw"]),
                  build("Ordena: «No solo terminó antes, sino que también ayudó».", ["Not", "only", "did", "she", "finish", "early,", "but", "she", "also", "helped"], "Not only did she finish early, but she also helped. Tras Not only se invierte con did.", ["does", "helps"])
                ],
                writing: {
                  prompt: "Escribe 4–6 oraciones sobre una experiencia decisiva. Usa al menos dos inversiones negativas y un condicional invertido (Had/Should/Were).",
                  minWords: 65,
                  checklist: ["Invierto el auxiliar tras el adverbio inicial", "Uso than con no sooner y when con hardly", "No añado if al condicional invertido"],
                  model: "Never have I learned so much from a single project. Not only did we miss the original deadline, but we also had to rebuild the entire prototype. Hardly had we solved one problem when another appeared. Had I known how complex the task would be, I would have asked for more support from the start. Should a similar opportunity arise, I would accept it again, but with a clearer plan. Only after the final presentation did I realise how much the experience had changed my approach to teamwork."
                }
              }),
              lesson({
                id: "c1-m1-l2",
                title: "It is essential that… · Subjuntivo formal",
                subtitle: "Usa el subjuntivo (subjunctive) mandativo y las estructuras formales de obligación.",
                duration: "17 min",
                goals: ["Formar el subjuntivo mandativo", "Usar were y were to", "Aplicar high time y would rather"],
                rule: {
                  intro: "El subjuntivo formal aparece tras verbos y adjetivos que expresan obligación, recomendación o urgencia. En inglés moderno, la forma es la base verbal para todas las personas: that he be, that she attend.",
                  points: [
                    p("Subjuntivo mandativo", "It is essential that every applicant be interviewed. The board recommended that the policy be reviewed. No añadas -s en tercera persona ni uses is/are."),
                    p("Were y were to", "If I were you…; Were the government to act, the crisis would ease. Were to expresa una hipótesis formal o remota."),
                    p("High time y would rather", "It is high time we addressed the issue (pasado irreal). I would rather she told me the truth. No uses would rather + to."),
                    p("Inversión con Should", "Should you require assistance, please call. Equivale a If you should require assistance.")
                  ],
                  table: table(
                    ["Estructura", "Forma", "Ejemplo"],
                    [
                      ["It is essential that", "that + sujeto + base verbal", "It is essential that he be present."],
                      ["Recommend/suggest", "that + sujeto + base verbal", "They suggested that she take a break."],
                      ["Were to", "Were + sujeto + to + infinitivo", "Were they to refuse, we would need a plan B."],
                      ["High time", "It is high time + pasado", "It is high time we left."]
                    ]
                  ),
                  warning: "No confundas el subjuntivo con el presente normal: «It is essential that he is on time» es aceptable en inglés informal, pero el registro formal exige be. Tampoco digas «I would rather to go»: la forma correcta es I would rather go.",
                  examples: [
                    ex("It is essential that every applicant be interviewed separately.", "Es esencial que cada solicitante sea entrevistado por separado."),
                    ex("The board recommended that the policy be reviewed immediately.", "La junta recomendó que la política se revisara de inmediato."),
                    ex("Were the government to raise taxes, public support would fall.", "Si el gobierno subiera los impuestos, el apoyo público caería."),
                    ex("Should you require assistance, please contact the coordinator.", "Si necesita ayuda, póngase en contacto con el coordinador."),
                    ex("It is high time we addressed the underlying issue.", "Ya es hora de que abordemos el problema de fondo."),
                    ex("I would rather she told me the truth, however painful it is.", "Preferiría que me dijera la verdad, por dolorosa que sea.")
                  ]
                },
                vocab: [
                  v("imperative", "/ɪmˈperətɪv/", "im-PÉ-ra-tiv", "imperativo, urgente", "It is imperative that we act now.", "Es imperativo que actuemos ahora."),
                  v("proposal", "/prəˈpəʊzl/", "pro-PÓU-zl", "propuesta", "The proposal was approved unanimously.", "La propuesta se aprobó por unanimidad."),
                  v("insist", "/ɪnˈsɪst/", "in-SÍST", "insistir", "They insisted that he remain in charge.", "Insistieron en que siguiera al mando."),
                  v("were to", "/wɜː tuː/", "uer tu", "si llegara a", "Were she to resign, the team would struggle.", "Si ella dimitiera, el equipo tendría dificultades."),
                  v("high time", "/haɪ taɪm/", "jái táim", "ya es hora", "It is high time we reviewed the contract.", "Ya es hora de que revisemos el contrato."),
                  v("binding", "/ˈbaɪndɪŋ/", "BÁIN-ding", "vinculante", "The agreement is legally binding.", "El acuerdo es jurídicamente vinculante.")
                ],
                listening: {
                  tip: "El subjuntivo casi no se oye: be y attend son formas breves y sin -s. Escucha el verbo que sigue a that y compáralo con la tercera persona normal.",
                  phrases: [
                    ex("It is essential that all candidates be treated equally.", "Es esencial que todos los candidatos sean tratados por igual."),
                    ex("The committee recommended that the report be published.", "El comité recomendó que el informe se publicara."),
                    ex("Were the plan to fail, we would need an alternative.", "Si el plan fallara, necesitaríamos una alternativa."),
                    ex("Should you have any questions, do not hesitate to ask.", "Si tiene alguna pregunta, no dude en preguntar."),
                    ex("It is high time the company revised its policy.", "Ya es hora de que la empresa revise su política.")
                  ],
                  shadow: [
                    shadow("It is essential that all candidates be treated equally.", "Es esencial que todos los candidatos sean tratados por igual.", "Enlaza that all y pronuncia be sin alargar; acentúa equally."),
                    shadow("Were the plan to fail, we would need an alternative.", "Si el plan fallara, necesitaríamos una alternativa.", "Were the plan suena junto; pausa breve tras fail.")
                  ]
                },
                exercises: [
                  choice("It is essential that he ___ on time.", ["be", "is", "will be"], 0, "El subjuntivo mandativo usa la base verbal be para todas las personas."),
                  fill("The board recommended that the policy ___ reviewed.", ["be"], "Recommend that + sujeto + base verbal: be reviewed.", "verbo to be en subjuntivo"),
                  choice("___ you need help, please call me.", ["Should", "Would", "If"], 0, "Should + sujeto + infinitivo sustituye a If you should en registro formal."),
                  fill("Were the company to expand, it ___ need more staff.", ["would"], "La consecuencia de Were to lleva would + infinitivo.", "would / could / might"),
                  build("Ordena: «Es esencial que cada miembro asista».", ["It", "is", "essential", "that", "every", "member", "attend"], "It is essential that every member attend. Attend va en forma base, sin -s.", ["attends", "attended"]),
                  build("Ordena: «Si yo estuviera en tu lugar, aceptaría la oferta».", ["Were", "I", "in", "your", "position,", "I", "would", "accept", "the", "offer"], "Were I in your position, I would accept the offer. Inversión formal de If I were.", ["If", "am"])
                ],
                writing: {
                  prompt: "Escribe una recomendación formal (5–7 oraciones) para mejorar tu centro de trabajo o estudio. Usa dos estructuras con subjuntivo, una inversión con Were o Should y high time.",
                  minWords: 70,
                  checklist: ["Uso base verbal tras that (be, attend, review)", "Incluyo Were/Should sin if", "Uso high time + pasado"],
                  model: "It is essential that every new employee receive a structured induction. The committee recommends that the current onboarding process be reviewed before the next intake. Were the organisation to invest in mentoring, retention would improve significantly. Should additional funding be required, a detailed proposal should be submitted by June. It is also imperative that managers be trained to recognise early signs of burnout. It is high time we treated wellbeing as a strategic priority rather than an optional benefit. These measures would create a more stable and committed workforce."
                }
              })
            ]
          },
          {
            id: "C1-M2",
            title: "Matices modales y colocaciones",
            icon: "🎚️",
            summary: "Deduce el pasado con modales y combina palabras como un hablante competente.",
            lessons: [
              lesson({
                id: "c1-m2-l1",
                title: "Must have been · Modales avanzados",
                subtitle: "Modales avanzados (advanced modals): deduce, critica y especula sobre el pasado con precisión.",
                duration: "17 min",
                goals: ["Deducir con must/can't have", "Criticar con should have", "Distinguir needn't have"],
                rule: {
                  intro: "Los modales avanzados (advanced modals, modal verbs) combinan un modal con have + participio. Permiten especular sobre el pasado, expresar crítica o indicar que algo era innecesario pero ocurrió.",
                  points: [
                    p("Deducción", "Must have + participio indica una conclusión fuerte: She must have forgotten. Can't have + participio indica imposibilidad: He can't have finished so quickly."),
                    p("Posibilidad", "May/might/could have + participio expresa posibilidad pasada: They might have taken the wrong turn."),
                    p("Crítica y arrepentimiento", "Should/ought to have + participio critica una acción no realizada: You should have warned me. Could have sugiere una alternativa no usada."),
                    p("Needn't have vs didn't need to", "Needn't have + participio: se hizo algo innecesario. Didn't need to: no era necesario y no se hizo. I needn't have paid. / I didn't need to pay.")
                  ],
                  table: table(
                    ["Significado", "Forma", "Ejemplo"],
                    [
                      ["Deducción positiva", "must have + participio", "They must have left early."],
                      ["Deducción negativa", "can't have + participio", "She can't have seen the message."],
                      ["Posibilidad", "may/might/could have + participio", "He might have missed the train."],
                      ["Crítica", "should have + participio", "You should have told me."],
                      ["Innecesario pero hecho", "needn't have + participio", "We needn't have booked."]
                    ]
                  ),
                  warning: "No uses mustn't have para una deducción negativa: la forma correcta es can't have. Mustn't expresa prohibición. Tampoco confundas needn't have (se hizo sin necesidad) con didn't need to (no hacía falta y no se hizo).",
                  examples: [
                    ex("You must have left your keys at the office.", "Debes de haber dejado las llaves en la oficina."),
                    ex("She can't have finished already; the report is due tomorrow.", "No puede haber terminado ya; el informe se entrega mañana."),
                    ex("He might have misunderstood the instructions.", "Puede que haya malinterpretado las instrucciones."),
                    ex("You should have told me about the change.", "Deberías habérmelo dicho lo del cambio."),
                    ex("We needn't have booked a table; the restaurant was empty.", "No hacía falta reservar mesa; el restaurante estaba vacío."),
                    ex("I didn't need to pay because the ticket was free.", "No necesité pagar porque la entrada era gratuita.")
                  ]
                },
                vocab: [
                  v("speculate", "/ˈspekjuleɪt/", "SPÉ-kiu-leit", "especular", "We can only speculate about the cause.", "Solo podemos especular sobre la causa."),
                  v("deduce", "/dɪˈdjuːs/", "di-DIÚS", "deducir", "From the evidence, we can deduce what happened.", "A partir de la evidencia, podemos deducir qué pasó."),
                  v("plausible", "/ˈplɔːzəbl/", "PLÓ-zo-bl", "verosímil, plausible", "That is a plausible explanation.", "Es una explicación plausible."),
                  v("oversight", "/ˈəʊvəsaɪt/", "ÓU-va-sait", "descuido, omisión", "The missing signature was an oversight.", "La firma que faltaba fue un descuido."),
                  v("unwittingly", "/ʌnˈwɪtɪŋli/", "an-UÍ-ting-li", "sin darse cuenta", "He unwittingly revealed the plan.", "Reveló el plan sin darse cuenta."),
                  v("account for", "/əˈkaʊnt fɔː/", "a-KÁUNT for", "explicar, justificar", "How do you account for the discrepancy?", "¿Cómo explicas la discrepancia?")
                ],
                listening: {
                  tip: "Escucha la reducción de have a /əv/: must have → MUST-av, should have → SHUD-av. El participio lleva el acento principal.",
                  phrases: [
                    ex("They must have taken a different route.", "Deben de haber tomado otra ruta."),
                    ex("She can't have known about the decision.", "No puede haber sabido lo de la decisión."),
                    ex("You should have asked for permission.", "Deberías haber pedido permiso."),
                    ex("We needn't have worried so much.", "No hacía falta que nos preocupáramos tanto."),
                    ex("He might have been trying to protect her.", "Puede que estuviera intentando protegerla.")
                  ],
                  shadow: [
                    shadow("They must have taken a different route.", "Deben de haber tomado otra ruta.", "Reduce must have a must-av y acentúa taken y route."),
                    shadow("We needn't have worried so much.", "No hacía falta que nos preocupáramos tanto.", "Needn't have suena como NÍI-dnt-av; no separes las palabras.")
                  ]
                },
                exercises: [
                  choice("The lights are off; they ___ have gone out.", ["must", "can't", "should"], 0, "Must have expresa una deducción fuerte sobre el pasado."),
                  fill("She can't ___ received the message; she would have replied.", ["have"], "La deducción negativa usa can't have + participio.", "auxiliar perfecto"),
                  choice("You ___ have warned me; I would have prepared.", ["should", "must", "can"], 0, "Should have expresa crítica por algo que no se hizo."),
                  fill("We needn't ___ booked the tickets; there were plenty left.", ["have"], "Needn't have + participio indica algo innecesario que se hizo.", "auxiliar perfecto"),
                  build("Ordena: «Debe de haber olvidado la reunión».", ["He", "must", "have", "forgotten", "about", "the", "meeting"], "He must have forgotten about the meeting. Must have + participio expresa deducción.", ["can't", "forgot"]),
                  build("Ordena: «No hacía falta que compraras tanta comida».", ["You", "needn't", "have", "bought", "so", "much", "food"], "You needn't have bought so much food. Indica que se compró aunque no era necesario.", ["didn't", "buy"])
                ],
                writing: {
                  prompt: "Describe una situación en la que algo salió mal y especula sobre las causas. Usa must/can't have, might have, should have y needn't have en 4–6 oraciones.",
                  minWords: 65,
                  checklist: ["Uso must/can't have para deducciones", "Uso should have para criticar", "Distingo needn't have de didn't need to"],
                  model: "The presentation failed because the projector stopped working. Someone must have unplugged the wrong cable during the break. It can't have been a software problem, since the laptop worked perfectly. The organiser might have forgotten to check the equipment beforehand. She should have tested everything an hour earlier. We needn't have rushed the final slides, because the delay gave us extra time. Next time, I will prepare a backup plan and a printed handout."
                }
              }),
              lesson({
                id: "c1-m2-l2",
                title: "Pose a threat · Colocaciones complejas",
                subtitle: "Colocaciones complejas (complex collocations): combina verbos, sustantivos y adjetivos como un hablante avanzado.",
                duration: "16 min",
                goals: ["Usar verbos precisos con sustantivos", "Evitar verbos comodín", "Reconocer colocaciones académicas"],
                rule: {
                  intro: "Una colocación es una combinación de palabras que los hablantes nativos usan de forma habitual. En niveles avanzados, la precisión no consiste en usar palabras raras, sino en elegir la combinación correcta.",
                  points: [
                    p("Verbo + sustantivo", "Draw a distinction, pose a threat, reach a consensus, take measures, make a case. El verbo no se traduce literalmente del español."),
                    p("Adjetivo + sustantivo", "A vested interest, a sweeping statement, a compelling argument, a viable option. Cambiar el adjetivo cambia el matiz."),
                    p("Adverbio + adjetivo", "Highly unlikely, painfully aware, widely regarded, deeply concerned. Evita very + adjetivo en escritura formal."),
                    p("Evita verbos comodín", "En lugar de do a study, usa conduct a study; en lugar de make a problem, usa create a problem. La precisión mejora la claridad.")
                  ],
                  table: table(
                    ["Colocación", "Significado", "Ejemplo"],
                    [
                      ["draw a distinction", "distinguir", "We must draw a distinction between fact and opinion."],
                      ["pose a threat", "representar una amenaza", "The virus poses a threat to public health."],
                      ["reach a consensus", "llegar a un consenso", "The committee reached a consensus."],
                      ["take measures", "tomar medidas", "The city took measures to reduce traffic."],
                      ["vested interest", "interés creado", "Stakeholders have a vested interest in the result."]
                    ]
                  ),
                  warning: "No traduzcas «hacer una pregunta» como do a question: es ask a question. Tampoco digas «take a decision» en inglés americano estándar; make a decision es la opción más segura. Una colocación incorrecta suena más extraña que una palabra sencilla bien usada.",
                  examples: [
                    ex("We need to draw a distinction between correlation and causation.", "Debemos distinguir entre correlación y causalidad."),
                    ex("Climate change poses a serious threat to coastal communities.", "El cambio climático representa una amenaza grave para las comunidades costeras."),
                    ex("The committee finally reached a consensus after hours of debate.", "El comité finalmente llegó a un consenso tras horas de debate."),
                    ex("The government must take decisive measures to reduce emissions.", "El gobierno debe tomar medidas decisivas para reducir las emisiones."),
                    ex("Several stakeholders have a vested interest in the outcome.", "Varias partes interesadas tienen intereses creados en el resultado."),
                    ex("That is a sweeping statement unsupported by the data.", "Esa es una afirmación generalizadora que los datos no respaldan.")
                  ]
                },
                vocab: [
                  v("draw a distinction", "/drɔː ə dɪˈstɪŋkʃn/", "dro a dis-TÍNK-shon", "establecer una distinción", "We should draw a distinction between the two cases.", "Deberíamos distinguir entre los dos casos."),
                  v("pose a threat", "/pəʊz ə θret/", "póuz a zret", "representar una amenaza", "Misinformation poses a threat to democracy.", "La desinformación amenaza la democracia."),
                  v("reach a consensus", "/riːtʃ ə kənˈsensəs/", "riich a kon-SÉN-sas", "llegar a un consenso", "The group reached a consensus on the budget.", "El grupo llegó a un consenso sobre el presupuesto."),
                  v("take measures", "/teɪk ˈmeʒəz/", "téik MÉ-zas", "tomar medidas", "The school took measures to improve safety.", "La escuela tomó medidas para mejorar la seguridad."),
                  v("vested interest", "/ˈvestɪd ˈɪntrəst/", "VÉS-tid ÍN-trest", "interés creado", "Politicians may have a vested interest in the decision.", "Los políticos pueden tener intereses creados en la decisión."),
                  v("sweeping statement", "/ˈswiːpɪŋ ˈsteɪtmənt/", "SUÍI-ping STÉIT-ment", "afirmación generalizadora", "Avoid sweeping statements without evidence.", "Evita las generalizaciones sin pruebas.")
                ],
                listening: {
                  tip: "Escucha las colocaciones como unidades: pose a threat, reach a consensus. Si separas las palabras, pierdes el ritmo natural del inglés académico.",
                  phrases: [
                    ex("The report draws a clear distinction between risk and uncertainty.", "El informe distingue claramente entre riesgo e incertidumbre."),
                    ex("The new policy poses a threat to small businesses.", "La nueva política representa una amenaza para las pequeñas empresas."),
                    ex("The panel reached a consensus after a lengthy discussion.", "El panel llegó a un consenso tras una larga discusión."),
                    ex("Authorities have taken measures to prevent further damage.", "Las autoridades han tomado medidas para evitar más daños."),
                    ex("That is a sweeping statement that requires much stronger evidence.", "Es una afirmación generalizadora que requiere pruebas mucho más sólidas.")
                  ],
                  shadow: [
                    shadow("The report draws a clear distinction between risk and uncertainty.", "El informe distingue claramente entre riesgo e incertidumbre.", "Enlaza draws a y acentúa distinction y uncertainty."),
                    shadow("The panel reached a consensus after a lengthy discussion.", "El panel llegó a un consenso tras una larga discusión.", "Pronuncia reached a consensus como un bloque; acentúa lengthy.")
                  ]
                },
                exercises: [
                  choice("The report ___ a serious threat to public health.", ["poses", "makes", "does"], 0, "La colocación correcta es pose a threat."),
                  fill("The committee reached a ___ after a long debate.", ["consensus"], "Reach a consensus significa llegar a un acuerdo general.", "acuerdo"),
                  choice("We must ___ a distinction between the two cases.", ["draw", "make", "take"], 0, "La colocación es draw a distinction."),
                  fill("The government took decisive ___ to control inflation.", ["measures"], "Take measures significa tomar medidas.", "acciones"),
                  build("Ordena: «El cambio climático representa una amenaza grave».", ["Climate", "change", "poses", "a", "serious", "threat"], "Climate change poses a serious threat. La colocación es pose a threat.", ["makes", "danger"]),
                  build("Ordena: «Varias partes tienen intereses creados en el resultado».", ["Several", "stakeholders", "have", "a", "vested", "interest", "in", "the", "outcome"], "Several stakeholders have a vested interest in the outcome. Vested interest es un interés personal o creado.", ["taken", "result"])
                ],
                writing: {
                  prompt: "Escribe un párrafo de 5–7 oraciones sobre un problema social o medioambiental. Usa cuatro colocaciones de la lección y evita los verbos comodín do/make cuando exista una opción más precisa.",
                  minWords: 70,
                  checklist: ["Uso al menos cuatro colocaciones exactas", "Evito do/make genéricos", "Aporto una distinción o una medida concreta"],
                  model: "Air pollution poses a serious threat to public health in many cities. Policymakers must draw a distinction between short-term economic pressure and long-term environmental damage. Although the evidence is compelling, local authorities have been slow to reach a consensus on transport policy. Some industry groups have a vested interest in delaying stricter regulation. As a result, governments should take decisive measures to reduce emissions and invest in public transport. A sweeping statement about individual responsibility is not enough; structural change is required. The cost of inaction will be far greater than the cost of reform."
                }
              })
            ]
          },
          {
            id: "C1-M3",
            title: "Registro y persuasión",
            icon: "🎭",
            summary: "Adapta el registro y construye discursos persuasivos con recursos retóricos.",
            lessons: [
              lesson({
                id: "c1-m3-l1",
                title: "Formal or casual? · Registro",
                subtitle: "Registro (register): elige el tono adecuado para correos, informes y conversaciones.",
                duration: "16 min",
                goals: ["Distinguir formal e informal", "Usar nominalización", "Escribir correos profesionales"],
                rule: {
                  intro: "El registro es la variedad de lengua que eliges según el contexto, el destinatario y el propósito. No se trata solo de palabras formales, sino de densidad, distancia y precisión.",
                  points: [
                    p("Formalidad léxica", "Los verbos de origen latino suenan más formales: commence en lugar de start, request en lugar de ask for, inform en lugar de tell. Los phrasal verbs son más coloquiales."),
                    p("Nominalización", "Convertir verbos en sustantivos aumenta la densidad: They decided to expand → The decision to expand. Úsalo con moderación para no hacer el texto pesado."),
                    p("Contracciones y pronombres", "En escritura formal evita contracciones y reduce el uso de I/you. En un correo profesional, I would appreciate es más adecuado que I'd love."),
                    p("Fórmulas de cortesía", "We regret to inform you…, Please do not hesitate to contact us…, At your earliest convenience… Son fórmulas fijas, no traducciones literales.")
                  ],
                  table: table(
                    ["Informal", "Formal", "Contexto"],
                    [
                      ["start", "commence", "Informe o discurso"],
                      ["ask for", "request", "Correo profesional"],
                      ["tell", "inform", "Notificación oficial"],
                      ["get in touch", "contact", "Carta formal"],
                      ["find out", "establish", "Investigación"]
                    ]
                  ),
                  warning: "No mezcles registros en el mismo texto: «We regret to inform you that we can't make it» combina una fórmula formal con una contracción coloquial. Elige un nivel y mantenlo. Tampoco uses «Dear Sir/Madam» con un nombre propio.",
                  examples: [
                    ex("We would like to inform you that your application has been received.", "Nos gustaría informarle de que su solicitud ha sido recibida."),
                    ex("Please do not hesitate to contact us should you require further assistance.", "No dude en ponerse en contacto con nosotros si necesita más ayuda."),
                    ex("The meeting has been postponed until further notice.", "La reunión se ha pospuesto hasta nuevo aviso."),
                    ex("I'm afraid we can't make it on Friday.", "Me temo que no podemos el viernes."),
                    ex("The project was delayed due to unforeseen circumstances.", "El proyecto se retrasó debido a circunstancias imprevistas."),
                    ex("We regret to inform you that the position has been filled.", "Lamentamos informarle de que el puesto ha sido cubierto.")
                  ]
                },
                vocab: [
                  v("commence", "/kəˈmens/", "ko-MÉNS", "comenzar (formal)", "The ceremony will commence at noon.", "La ceremonia comenzará al mediodía."),
                  v("enquiry", "/ɪnˈkwaɪəri/", "in-KUÁI-ri", "consulta, averiguación", "Thank you for your enquiry.", "Gracias por su consulta."),
                  v("inform", "/ɪnˈfɔːm/", "in-FÓRM", "informar", "We will inform you of the outcome.", "Le informaremos del resultado."),
                  v("get in touch", "/ɡet ɪn tʌtʃ/", "guet in TACH", "ponerse en contacto", "Please get in touch if you have questions.", "Póngase en contacto si tiene preguntas."),
                  v("follow up", "/ˈfɒləʊ ʌp/", "FÓ-lou ap", "hacer seguimiento", "I'm following up on our conversation.", "Hago seguimiento de nuestra conversación."),
                  v("at your earliest convenience", "/ət jɔːr ˈɜːliɪst kənˈviːniəns/", "at ior ÉR-li-est kon-VÍI-niens", "a la mayor brevedad posible", "Please reply at your earliest convenience.", "Responda a la mayor brevedad posible.")
                ],
                listening: {
                  tip: "El registro formal tiene un ritmo más pausado y menos contracciones. Compara I'd love to help con I would be happy to assist y observa la diferencia de distancia.",
                  phrases: [
                    ex("We would like to inform you that your application has been received.", "Nos gustaría informarle de que su solicitud ha sido recibida."),
                    ex("Please do not hesitate to contact us if you require further assistance.", "No dude en contactarnos si necesita más ayuda."),
                    ex("The meeting has been postponed until further notice.", "La reunión se ha pospuesto hasta nuevo aviso."),
                    ex("We regret to inform you that the position has been filled.", "Lamentamos informarle de que el puesto ha sido cubierto."),
                    ex("I am writing to follow up on our previous conversation.", "Le escribo para hacer seguimiento de nuestra conversación anterior.")
                  ],
                  shadow: [
                    shadow("We would like to inform you that your application has been received.", "Nos gustaría informarle de que su solicitud ha sido recibida.", "Mantén un ritmo pausado y pronuncia would like sin contraer."),
                    shadow("Please do not hesitate to contact us if you require further assistance.", "No dude en contactarnos si necesita más ayuda.", "Agrupa do not hesitate y acentúa further assistance.")
                  ]
                },
                exercises: [
                  choice("Formal equivalent of «start»: ___", ["commence", "kick off", "get going"], 0, "Commence es el equivalente formal de start."),
                  fill("We regret ___ inform you that the position has been filled.", ["to"], "La fórmula fija es regret to inform."),
                  choice("Choose the most formal request:", ["We would appreciate your feedback.", "Give us your feedback.", "Tell us what you think."], 0, "We would appreciate your feedback es la opción más formal y cortés."),
                  fill("Please do not hesitate to ___ us if you need help.", ["contact"], "La fórmula es do not hesitate to contact us."),
                  build("Ordena: «Le informamos de que su solicitud ha sido recibida».", ["We", "would", "like", "to", "inform", "you", "that", "your", "application", "has", "been", "received"], "We would like to inform you that your application has been received. Registro formal y sin contracciones.", ["tell", "got"]),
                  build("Ordena: «No dude en contactarnos».", ["Please", "do", "not", "hesitate", "to", "contact", "us"], "Please do not hesitate to contact us. Fórmula de cortesía formal.", ["don't", "call"])
                ],
                writing: {
                  prompt: "Escribe un correo profesional (5–7 oraciones) para solicitar información sobre un curso o servicio. Usa fórmulas formales, evita contracciones y cierra con una despedida adecuada.",
                  minWords: 70,
                  checklist: ["Incluyo saludo y despedida formales", "Evito contracciones y phrasal verbs informales", "Uso una fórmula de cortesía y una petición clara"],
                  model: "Dear Ms Alvarez, I am writing to enquire about the advanced writing course advertised on your website. I would appreciate further information regarding the schedule, the admission requirements and the fee. I would also like to know whether the course is available online. Please do not hesitate to contact me should you require any additional details. Thank you for your time and assistance. I look forward to your reply. Yours sincerely, Daniel Romero."
                }
              }),
              lesson({
                id: "c1-m3-l2",
                title: "The time to act · Persuasión",
                subtitle: "Discurso persuasivo (persuasive discourse): combina ethos, pathos y logos para construir un mensaje eficaz.",
                duration: "18 min",
                goals: ["Estructurar un discurso", "Usar recursos retóricos", "Conceder y contraargumentar"],
                rule: {
                  intro: "Persuadir no es manipular: es presentar razones de forma clara, creíble y emocionalmente relevante. Un buen discurso combina credibilidad (ethos), lógica (logos) y conexión humana (pathos).",
                  points: [
                    p("Regla de tres", "Agrupa ideas en tríos para dar ritmo y memorabilidad: clarity, consistency and courage. No abuses: tres elementos bastan."),
                    p("Pregunta retórica", "Can we really afford to ignore this evidence? No espera respuesta; invita al público a reflexionar. Úsala al inicio o antes de una conclusión."),
                    p("Concesión estratégica", "While the critics raise valid concerns, the cost of inaction is far greater. Reconocer la objeción aumenta tu credibilidad."),
                    p("Llamada a la acción", "Cierra con una instrucción concreta: The time for half-measures is over; we must act now. Debe ser específica y realista.")
                  ],
                  table: table(
                    ["Recurso", "Función", "Ejemplo"],
                    [
                      ["Triada", "ritmo y memoria", "Clarity, consistency and courage."],
                      ["Pregunta retórica", "implicar al público", "Can we afford to wait?"],
                      ["Concesión", "ganar credibilidad", "While the concerns are valid…"],
                      ["Llamada a la acción", "mover a actuar", "We must act now."]
                    ]
                  ),
                  warning: "No sustituyas argumentos por eslóganes. Una frase impactante sin evidencia se convierte en un sound bite vacío. Tampoco uses tres recursos retóricos en la misma oración: el efecto se pierde y el texto suena artificial.",
                  examples: [
                    ex("Three principles guide our approach: clarity, consistency and courage.", "Tres principios guían nuestro enfoque: claridad, coherencia y valentía."),
                    ex("Can we really afford to ignore this evidence?", "¿De verdad podemos permitirnos ignorar esta evidencia?"),
                    ex("While the critics raise valid concerns, the cost of inaction is far greater.", "Aunque los críticos plantean preocupaciones válidas, el coste de no actuar es mucho mayor."),
                    ex("Imagine a city where every child can walk to school safely.", "Imagina una ciudad donde cada niño pueda ir caminando al colegio con seguridad."),
                    ex("It is not merely a question of funding; it is a question of priorities.", "No es solo una cuestión de financiación; es una cuestión de prioridades."),
                    ex("The time for half-measures is over; we must act now.", "El tiempo de las medias tintas ha terminado; debemos actuar ahora.")
                  ]
                },
                vocab: [
                  v("persuasive", "/pəˈsweɪsɪv/", "per-SUÉI-siv", "persuasivo", "She made a persuasive argument.", "Presentó un argumento persuasivo."),
                  v("rhetoric", "/ˈretərɪk/", "RÉ-to-rik", "retórica", "The speech was full of rhetoric but short on facts.", "El discurso tenía mucha retórica pero pocos hechos."),
                  v("anecdote", "/ˈænɪkdəʊt/", "Á-nik-dout", "anécdota", "He opened with a personal anecdote.", "Comenzó con una anécdota personal."),
                  v("counterargument", "/ˈkaʊntərɑːɡjumənt/", "KÁUN-ter-ar-giu-ment", "contraargumento", "She addressed the main counterargument directly.", "Abordó directamente el principal contraargumento."),
                  v("call to action", "/kɔːl tu ˈækʃn/", "kol tu ÁK-shon", "llamada a la acción", "The speech ended with a clear call to action.", "El discurso terminó con una llamada a la acción clara."),
                  v("sound bite", "/ˈsaʊnd baɪt/", "SÁUND bait", "frase breve y llamativa", "The policy was reduced to a sound bite.", "La política se redujo a una frase llamativa.")
                ],
                listening: {
                  tip: "Escucha el ritmo de la tríada: tres elementos con pausas similares. Después fíjate en la concesión (while…) y en el cambio de tono hacia la llamada a la acción.",
                  phrases: [
                    ex("Clarity, consistency and courage: these are the values we need.", "Claridad, coherencia y valentía: estos son los valores que necesitamos."),
                    ex("Can we really afford to wait any longer?", "¿De verdad podemos permitirnos esperar más?"),
                    ex("While the concerns are valid, the cost of inaction is greater.", "Aunque las preocupaciones son válidas, el coste de no actuar es mayor."),
                    ex("Imagine a generation that grows up without this fear.", "Imagina una generación que crezca sin este miedo."),
                    ex("The time for debate is over; the time for action is now.", "El tiempo del debate ha terminado; el tiempo de la acción es ahora.")
                  ],
                  shadow: [
                    shadow("Clarity, consistency and courage: these are the values we need.", "Claridad, coherencia y valentía: estos son los valores que necesitamos.", "Haz tres pausas breves y sube ligeramente el tono en courage."),
                    shadow("The time for debate is over; the time for action is now.", "El tiempo del debate ha terminado; el tiempo de la acción es ahora.", "Contrasta debate y action con una pausa clara en el punto y coma.")
                  ]
                },
                exercises: [
                  choice("«Can we really afford to ignore this?» is a ___ question.", ["rhetorical", "rhetoric", "direct"], 0, "Una pregunta retórica no busca respuesta literal."),
                  fill("The speech ended with a powerful call to ___.", ["action"], "La expresión fija es call to action."),
                  choice("A group of three parallel phrases is called a ___.", ["triad", "trilogy", "triple"], 0, "Una triad es una agrupación de tres elementos con efecto retórico."),
                  fill("While the critics raise valid points, the cost of ___ is greater.", ["inaction"], "Inaction es la falta de acción; contrasta con la propuesta."),
                  build("Ordena: «No es solo una cuestión de dinero; es una cuestión de prioridades».", ["It", "is", "not", "merely", "a", "question", "of", "money;", "it", "is", "a", "question", "of", "priorities"], "It is not merely a question of money; it is a question of priorities. El contraste refuerza la tesis.", ["only", "budget"]),
                  build("Ordena: «El tiempo de las medias tintas ha terminado».", ["The", "time", "for", "half-measures", "is", "over"], "The time for half-measures is over. Half-measures significa medidas insuficientes.", ["ended", "complete"])
                ],
                writing: {
                  prompt: "Escribe un discurso breve (6–8 oraciones) para convencer a tu comunidad de adoptar una medida concreta. Incluye una tríada, una pregunta retórica, una concesión y una llamada a la acción.",
                  minWords: 80,
                  checklist: ["Uso una tríada con tres elementos paralelos", "Concedo una objeción antes de refutarla", "Cierro con una acción concreta y realista"],
                  model: "Our neighbourhood faces a simple choice: invest in safer streets, support local businesses and protect our children, or accept another year of avoidable accidents. Can we honestly say that convenience matters more than safety? While some residents worry about the cost, the evidence shows that preventative measures save money in the long run. A well-designed plan would also make the area more attractive to families and small businesses. This is not a radical proposal; it is a practical one. The council should approve the pilot project this month, publish the results and consult residents before making it permanent. The time for delay is over. Let us act now, together."
                }
              })
            ]
          },
          {
            id: "C1-M4",
            title: "Lectura y estilo",
            icon: "📚",
            summary: "Interpreta textos complejos, detecta la postura del autor y sintetiza fuentes con rigor.",
            lessons: [
              lesson({
                id: "c1-m4-l1",
                title: "Reading between the lines",
                subtitle: "Lectura compleja (complex reading): infiere actitudes, detecta matices y sigue la cohesión de un texto.",
                duration: "18 min",
                goals: ["Inferir significados implícitos", "Identificar la postura del autor", "Analizar cohesión y referencia"],
                rule: {
                  intro: "En textos avanzados, gran parte del significado no está en una sola frase, sino en la relación entre frases. Leer entre líneas exige atender a la actitud, las concesiones, el vocabulario valorativo y las referencias.",
                  points: [
                    p("Inferencia", "No busques la respuesta literal. Pregúntate qué se sugiere: «The report remains cautiously optimistic» implica reservas, no entusiasmo."),
                    p("Postura y tono", "Adjetivos y adverbios revelan la actitud: allegedly, remarkably, unfortunately, far from. Distingue entre hechos y valoraciones."),
                    p("Cohesión y referencia", "Pronombres y demostrativos remiten a información anterior: this, such a claim, the former, the latter. Sigue la cadena para no perder el referente."),
                    p("Nominalización y densidad", "«The implementation of the reform» concentra información. Descompón mentalmente: alguien implementó la reforma.")
                  ],
                  table: table(
                    ["Señal", "Función", "Ejemplo"],
                    [
                      ["cautiously optimistic", "postura matizada", "The tone is cautiously optimistic."],
                      ["far from", "corrección de expectativa", "Far from being minor, the change is radical."],
                      ["the former / the latter", "referencia ordenada", "The former is cheaper; the latter is safer."],
                      ["allegedly", "distancia del autor", "He allegedly ignored the warning."]
                    ]
                  ),
                  warning: "No confundas inferencia con invención. Una inferencia debe apoyarse en pistas del texto, no en tu opinión personal. Tampoco interpretes una concesión como acuerdo total: «Although the report acknowledges the risks» no significa que el autor apruebe el plan.",
                  examples: [
                    ex("Although the report acknowledges the risks, its overall tone remains cautiously optimistic.", "Aunque el informe reconoce los riesgos, su tono general sigue siendo cautelosamente optimista."),
                    ex("The author's reluctance to endorse the proposal suggests a deeper concern about its feasibility.", "La reticencia del autor a respaldar la propuesta sugiere una preocupación más profunda por su viabilidad."),
                    ex("Far from being a minor adjustment, the reform would fundamentally alter the balance of power.", "Lejos de ser un ajuste menor, la reforma alteraría fundamentalmente el equilibrio de poder."),
                    ex("What is presented as a technical necessity is, in fact, a political choice.", "Lo que se presenta como una necesidad técnica es, de hecho, una elección política."),
                    ex("The very precision of the figures lends the argument an air of authority it may not deserve.", "La propia precisión de las cifras confiere al argumento una apariencia de autoridad que quizá no merezca."),
                    ex("Only by reading the footnotes does the scale of the omission become apparent.", "Solo al leer las notas al pie se hace evidente la magnitud de la omisión.")
                  ]
                },
                vocab: [
                  v("infer", "/ɪnˈfɜː/", "in-FÉR", "inferir, deducir", "We can infer that the author disagrees.", "Podemos inferir que el autor no está de acuerdo."),
                  v("stance", "/stæns/", "stans", "postura", "The article takes a critical stance.", "El artículo adopta una postura crítica."),
                  v("nuance", "/ˈnjuːɑːns/", "NIÚ-ans", "matiz", "The translation loses an important nuance.", "La traducción pierde un matiz importante."),
                  v("cohesion", "/kəʊˈhiːʒn/", "kou-JÍI-shon", "cohesión", "Linking words improve cohesion.", "Los conectores mejoran la cohesión."),
                  v("implication", "/ˌɪmplɪˈkeɪʃn/", "im-pli-KÉI-shon", "implicación, consecuencia", "The implications of the decision are enormous.", "Las implicaciones de la decisión son enormes."),
                  v("ambiguous", "/æmˈbɪɡjuəs/", "am-BÍ-giu-as", "ambiguo", "The conclusion is deliberately ambiguous.", "La conclusión es deliberadamente ambigua.")
                ],
                listening: {
                  tip: "Al escuchar un texto argumentativo, identifica primero la postura y después las concesiones. Las palabras although, while y admittedly suelen anunciar un matiz importante.",
                  phrases: [
                    ex("Although the report acknowledges the risks, it remains cautiously optimistic.", "Aunque el informe reconoce los riesgos, sigue siendo cautelosamente optimista."),
                    ex("The author's reluctance suggests a deeper concern about feasibility.", "La reticencia del autor sugiere una preocupación más profunda por la viabilidad."),
                    ex("Far from being a minor adjustment, the reform would alter the balance of power.", "Lejos de ser un ajuste menor, la reforma alteraría el equilibrio de poder."),
                    ex("What is presented as a technical necessity is, in fact, a political choice.", "Lo que se presenta como una necesidad técnica es, de hecho, una elección política."),
                    ex("Only by reading the footnotes does the scale of the omission become apparent.", "Solo al leer las notas al pie se hace evidente la magnitud de la omisión.")
                  ],
                  shadow: [
                    shadow("Although the report acknowledges the risks, it remains cautiously optimistic.", "Aunque el informe reconoce los riesgos, sigue siendo cautelosamente optimista.", "Haz una pausa tras risks y baja el tono en optimistic."),
                    shadow("Far from being a minor adjustment, the reform would alter the balance of power.", "Lejos de ser un ajuste menor, la reforma alteraría el equilibrio de poder.", "Acentúa far, minor y balance; enlaza would alter.")
                  ]
                },
                exercises: [
                  choice("The phrase «cautiously optimistic» suggests the author is ___.", ["reservedly positive", "completely opposed", "indifferent"], 0, "Cautiously optimistic implica una postura positiva pero con reservas."),
                  fill("The author's ___ towards the reform is critical but not hostile.", ["stance"], "Stance significa postura o posición ante un tema.", "postura"),
                  choice("«Far from being minor» emphasizes that the change is ___.", ["significant", "irrelevant", "temporary"], 0, "Far from corrige la expectativa: el cambio es importante, no menor."),
                  fill("We can ___ from the footnotes that the data was incomplete.", ["infer"], "Infer significa deducir a partir de pistas.", "deducir"),
                  build("Ordena: «Aunque el informe reconoce los riesgos, su tono sigue siendo optimista».", ["Although", "the", "report", "acknowledges", "the", "risks,", "its", "tone", "remains", "optimistic"], "Although the report acknowledges the risks, its tone remains optimistic. La concesión no elimina la postura principal.", ["despite", "pessimistic"]),
                  build("Ordena: «Lo que se presenta como necesidad técnica es una elección política».", ["What", "is", "presented", "as", "a", "technical", "necessity", "is", "a", "political", "choice"], "What is presented as a technical necessity is a political choice. La estructura enfática define el contraste.", ["present", "technically"])
                ],
                writing: {
                  prompt: "Lee mentalmente este titular: «City approves controversial housing plan despite warnings». Escribe un párrafo de 5–7 oraciones que analice qué se implica, qué postura adopta el titular y qué información falta.",
                  minWords: 75,
                  checklist: ["Distingo hechos de valoraciones", "Explico al menos dos inferencias", "Analizo una palabra cargada (controversial, despite, warnings)"],
                  model: "The headline reports a decision but also frames it negatively. The word controversial implies that the plan has significant opposition, although it does not say who objects or why. The phrase despite warnings suggests that the council ignored expert advice, which may or may not be accurate. By choosing warnings rather than concerns, the headline gives the objections greater authority. The reader is invited to see the decision as risky, but the text provides no evidence about the plan's content. A more neutral headline would specify the number of homes, the location and the nature of the warnings. This example shows how word choice can shape interpretation before any facts are presented."
                }
              }),
              lesson({
                id: "c1-m4-l2",
                title: "Synthesis and style",
                subtitle: "Resume, parafrasea y combina fuentes manteniendo tu propia voz.",
                duration: "18 min",
                goals: ["Parafrasear con precisión", "Sintetizar varias fuentes", "Atribuir ideas correctamente"],
                rule: {
                  intro: "Sintetizar no es encadenar resúmenes: es relacionar ideas de varias fuentes para construir una interpretación propia. La clave está en atribuir, comparar y mantener una voz coherente.",
                  points: [
                    p("Paráfrasis real", "Cambia estructura y vocabulario, no solo una palabra: «The study found that remote workers were more productive» → «According to the study, productivity increased among remote employees»."),
                    p("Síntesis", "Agrupa por ideas, no por autores: ambos estudios coinciden en X, pero discrepan en Y. Usa conectores de contraste y consecuencia."),
                    p("Atribución", "Indica la fuente con verbos precisos: argues, claims, demonstrates, acknowledges. Distingue entre lo que una fuente demuestra y lo que simplemente afirma."),
                    p("Estilo y concisión", "Elimina repeticiones, prefiere verbos fuertes y evita nominalizaciones innecesarias. Una frase clara vale más que tres frases impresionantes.")
                  ],
                  table: table(
                    ["Operación", "Pregunta guía", "Recurso"],
                    [
                      ["Parafrasear", "¿Puedo decirlo con otra estructura?", "According to…, the study suggests…"],
                      ["Sintetizar", "¿En qué coinciden o discrepan?", "Both…, whereas…, while…"],
                      ["Atribuir", "¿Quién lo afirma y con qué fuerza?", "argues, claims, demonstrates"],
                      ["Concluir", "¿Qué se sigue de todo esto?", "Taken together, these findings suggest…"]
                    ]
                  ),
                  warning: "Copiar una frase y cambiar dos palabras no es parafrasear: sigue siendo plagio si la estructura y el vocabulario son reconocibles. Cita textualmente entre comillas cuando conserves la formulación original y añade la fuente.",
                  examples: [
                    ex("While both studies acknowledge the gap, only the second proposes a testable solution.", "Aunque ambos estudios reconocen la laguna, solo el segundo propone una solución comprobable."),
                    ex("This essay synthesises findings from three sources to challenge the dominant narrative.", "Este ensayo sintetiza hallazgos de tres fuentes para cuestionar la narrativa dominante."),
                    ex("To paraphrase the author, innovation depends less on technology than on trust.", "Parafraseando al autor, la innovación depende menos de la tecnología que de la confianza."),
                    ex("The argument is coherent, yet its evidence is selectively presented.", "El argumento es coherente, pero su evidencia se presenta de forma selectiva."),
                    ex("By attributing the claim to an anonymous source, the article weakens its own credibility.", "Al atribuir la afirmación a una fuente anónima, el artículo debilita su propia credibilidad."),
                    ex("A concise summary should preserve the original stance without borrowing its exact wording.", "Un resumen conciso debe preservar la postura original sin tomar prestada su formulación exacta.")
                  ]
                },
                vocab: [
                  v("paraphrase", "/ˈpærəfreɪz/", "PÁ-ra-freiz", "parafrasear", "Please paraphrase the passage in your own words.", "Parafrasea el pasaje con tus propias palabras."),
                  v("synthesise", "/ˈsɪnθəsaɪz/", "SÍN-za-saiz", "sintetizar", "The report synthesises data from several surveys.", "El informe sintetiza datos de varias encuestas."),
                  v("attribute", "/əˈtrɪbjuːt/", "a-TRÍ-biuut", "atribuir", "Always attribute ideas to their source.", "Atribuye siempre las ideas a su fuente."),
                  v("concise", "/kənˈsaɪs/", "kon-SÁIS", "conciso", "Keep your summary concise and clear.", "Mantén tu resumen conciso y claro."),
                  v("coherent", "/kəʊˈhɪərənt/", "kou-JÍI-ront", "coherente", "The essay presents a coherent argument.", "El ensayo presenta un argumento coherente."),
                  v("plagiarism", "/ˈpleɪdʒərɪzəm/", "PLÉI-ya-ri-zem", "plagio", "Plagiarism can have serious consequences.", "El plagio puede tener consecuencias graves.")
                ],
                listening: {
                  tip: "Escucha cómo se atribuye una idea: according to, the study suggests, the author argues. Esas fórmulas te permiten usar una fuente sin copiar sus palabras.",
                  phrases: [
                    ex("According to the study, productivity increased among remote employees.", "Según el estudio, la productividad aumentó entre los empleados remotos."),
                    ex("The author argues that innovation depends on trust.", "El autor sostiene que la innovación depende de la confianza."),
                    ex("Both sources acknowledge the problem, but they propose different solutions.", "Ambas fuentes reconocen el problema, pero proponen soluciones distintas."),
                    ex("Taken together, these findings suggest a more complex picture.", "En conjunto, estos hallazgos sugieren un panorama más complejo."),
                    ex("A concise summary should preserve the original stance.", "Un resumen conciso debe preservar la postura original.")
                  ],
                  shadow: [
                    shadow("According to the study, productivity increased among remote employees.", "Según el estudio, la productividad aumentó entre los empleados remotos.", "Enlaza according to y acentúa productivity e increased."),
                    shadow("Taken together, these findings suggest a more complex picture.", "En conjunto, estos hallazgos sugieren un panorama más complejo.", "Pausa tras together y baja el tono en picture.")
                  ]
                },
                exercises: [
                  choice("To ___ a source is to express its ideas in your own words.", ["paraphrase", "quote", "copy"], 0, "Paraphrase significa reformular con tus propias palabras."),
                  fill("A ___ summary keeps the main point without unnecessary detail.", ["concise"], "Concise significa breve pero completo.", "breve"),
                  choice("Presenting someone else's idea without attribution is ___.", ["plagiarism", "paraphrase", "synthesis"], 0, "Usar ideas ajenas sin atribución es plagio."),
                  fill("The essay ___ findings from several studies.", ["synthesises", "synthesizes"], "Synthesise significa combinar y relacionar fuentes.", "verbo para combinar"),
                  build("Ordena: «Parafraseando al autor, la innovación depende de la confianza».", ["To", "paraphrase", "the", "author,", "innovation", "depends", "on", "trust"], "To paraphrase the author, innovation depends on trust. La atribución va al inicio.", ["copy", "technology"]),
                  build("Ordena: «Un resumen conciso debe preservar la postura original».", ["A", "concise", "summary", "should", "preserve", "the", "original", "stance"], "A concise summary should preserve the original stance. Concise y stance son precisos y formales.", ["long", "opinion"])
                ],
                writing: {
                  prompt: "Escribe una síntesis de 6–8 oraciones a partir de dos posturas imaginarias: una defiende el trabajo remoto y otra advierte de sus riesgos. Parafrasea, atribuye y cierra con tu propia conclusión.",
                  minWords: 85,
                  checklist: ["Parafraseo sin copiar estructuras originales", "Atribuyo cada idea con un verbo preciso", "Cierro con una conclusión propia y coherente"],
                  model: "According to proponents of remote work, flexibility increases productivity and reduces commuting costs. They argue that employees with control over their schedule tend to be more satisfied and less likely to leave. Critics, however, warn that isolation and weak informal communication can undermine collaboration. They also point out that junior employees may struggle without direct mentorship. While both sides acknowledge the importance of trust, they disagree about how it is best built. Taken together, the evidence suggests that neither full-time remote work nor a rigid office model is ideal. A hybrid arrangement with clear expectations and deliberate mentoring may offer the most coherent solution. Ultimately, the success of any policy depends on how carefully it is implemented."
                }
              })
            ]
          }
        ]
      }
  );
})();

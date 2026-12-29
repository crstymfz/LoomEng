/* =========================================================================
   LoomEng · src/data/levels/b2.js
   Nivel B2 · INTERMEDIO ALTO · Intermedio alto
   ========================================================================= */

(() => {
  'use strict';

  const { ex, v, p, shadow, table, choice, fill, build, lesson } = window.LFData;
  window.CURRICULUM_LEVELS = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM_LEVELS.push(
      {
        id: "B2",
        label: "Intermedio alto",
        tone: "blue",
        description: "Argumenta con matices, domina la hipótesis del pasado y usa un inglés profesional preciso y natural.",
        goals: ["Hipótesis complejas", "Estilo indirecto", "Tiempos perfectos", "Argumentación"],
        modules: [
          {
            id: "B2-M1",
            title: "Hipótesis del pasado",
            icon: "🧩",
            summary: "Tercer condicional y condicionales mixtos para hablar de lo que pudo ser y no fue.",
            lessons: [
              lesson({
                id: "b2-m1-l1",
                title: "If I had known · Tercer condicional",
                subtitle: "Tercer condicional (third conditional): habla de un pasado irreal y de sus consecuencias con precisión.",
                duration: "16 min",
                goals: ["Formar if + past perfect", "Usar would/could/might have", "Expresar arrepentimiento"],
                rule: {
                  intro: "El tercer condicional describe una situación pasada que no ocurrió y su consecuencia imaginaria. La cláusula if lleva past perfect y la consecuencia lleva would, could o might + have + participio.",
                  points: [
                    p("La estructura base", "If + sujeto + had + participio, sujeto + would have + participio. También puedes invertir el orden: I would have called if I had known."),
                    p("Matices con modales", "Would expresa el resultado seguro; could, la capacidad o posibilidad; might, una posibilidad más remota. If we had left earlier, we could have avoided the traffic."),
                    p("La inversión formal", "En registro formal puedes eliminar if: Had I known, I would have acted differently. Nunca digas Had I would have known.")
                  ],
                  table: table(
                    ["Parte", "Estructura", "Ejemplo"],
                    [
                      ["Condición", "if + past perfect", "If she had studied,"],
                      ["Resultado", "would/could/might + have + participio", "she would have passed."],
                      ["Negativa", "hadn't + participio", "If we hadn't missed the train,"],
                      ["Inversión", "Had + sujeto + participio", "Had I known, I would have helped."]
                    ]
                  ),
                  warning: "No uses would dentro de la cláusula if: If I would have known es incorrecto. Tampoco uses would have + pasado simple: la forma correcta es would have + participio (would have gone, no would have went).",
                  examples: [
                    ex("If I had studied harder, I would have passed the exam.", "Si hubiera estudiado más, habría aprobado el examen."),
                    ex("She would have called you if she had known.", "Ella te habría llamado si lo hubiera sabido."),
                    ex("If we hadn't missed the train, we could have arrived on time.", "Si no hubiéramos perdido el tren, podríamos haber llegado a tiempo."),
                    ex("I might have gone to the party if I hadn't been so tired.", "Podría haber ido a la fiesta si no hubiera estado tan cansado."),
                    ex("Had I known about the meeting, I would have attended.", "De haber sabido lo de la reunión, habría asistido."),
                    ex("If they had left earlier, they wouldn't have got stuck in traffic.", "Si hubieran salido antes, no se habrían quedado atrapados en el tráfico.")
                  ]
                },
                vocab: [
                  v("regret", "/rɪˈɡret/", "ri-GRÉT", "arrepentimiento; lamentar", "I regret not applying for that job.", "Lamento no haber solicitado ese trabajo."),
                  v("in hindsight", "/ɪn ˈhaɪndsaɪt/", "in JÁIND-sait", "en retrospectiva", "In hindsight, we should have waited.", "En retrospectiva, deberíamos haber esperado."),
                  v("outcome", "/ˈaʊtkʌm/", "ÁUT-kam", "resultado", "The outcome was better than expected.", "El resultado fue mejor de lo esperado."),
                  v("blame", "/bleɪm/", "bléim", "culpar; culpa", "Don't blame yourself for the delay.", "No te culpes por el retraso."),
                  v("turn out", "/tɜːn ˈaʊt/", "tern ÁUT", "resultar, acabar siendo", "The plan turned out to be a mistake.", "El plan resultó ser un error."),
                  v("make a difference", "/meɪk ə ˈdɪfrəns/", "méik a DÍ-frens", "marcar la diferencia", "One honest conversation can make a difference.", "Una conversación honesta puede marcar la diferencia.")
                ],
                listening: {
                  tip: "A 0.75x, escucha cómo had se reduce casi a /d/ entre vocales: if I'd known. Después repite la frase completa a 1.0x.",
                  phrases: [
                    ex("If I had known, I would have said something.", "Si lo hubiera sabido, habría dicho algo."),
                    ex("We could have avoided the problem.", "Podríamos haber evitado el problema."),
                    ex("She wouldn't have left without telling us.", "Ella no se habría ido sin avisarnos."),
                    ex("Had we planned better, we might have succeeded.", "Si hubiéramos planificado mejor, podríamos haber tenido éxito."),
                    ex("In hindsight, I should have asked for help.", "En retrospectiva, debería haber pedido ayuda.")
                  ],
                  shadow: [
                    shadow("If I had known, I would have said something.", "Si lo hubiera sabido, habría dicho algo.", "Encadena had known como ja-NOUN y apoya el acento en known."),
                    shadow("Had we planned better, we might have succeeded.", "Si hubiéramos planificado mejor, podríamos haber tenido éxito.", "La inversión Had we suena junta; haz una pausa breve tras better.")
                  ]
                },
                exercises: [
                  choice("If I ___ harder, I would have passed the exam.", ["had studied", "studied", "would study"], 0, "El tercer condicional usa past perfect en la cláusula if: had studied."),
                  fill("If she had known, she ___ have called you.", ["would"], "La consecuencia lleva would + have + participio: would have called.", "would / could / might"),
                  choice("___ I known about the meeting, I would have attended.", ["Had", "If", "Have"], 0, "La inversión formal elimina if y coloca Had delante del sujeto."),
                  fill("We ___ have arrived on time if we hadn't missed the bus.", ["could"], "Could expresa posibilidad pasada: could have arrived.", "modal de posibilidad"),
                  build("Ordena: «Si hubiera sabido, habría venido».", ["If", "I", "had", "known,", "I", "would", "have", "come"], "If I had known, I would have come. Condición en past perfect y resultado con would have + participio.", ["knew", "came"]),
                  build("Ordena: «Ella no habría dicho eso si no hubiera estado enfadada».", ["She", "wouldn't", "have", "said", "that", "if", "she", "hadn't", "been", "angry"], "She wouldn't have said that if she hadn't been angry. La negativa usa hadn't been.", ["didn't", "was"])
                ],
                writing: {
                  prompt: "Escribe 4–6 oraciones sobre una decisión pasada que cambiarías. Usa el tercer condicional, al menos un modal (could/might) y una expresión como in hindsight.",
                  minWords: 55,
                  checklist: ["Uso if + past perfect en la condición", "Uso would/could/might + have + participio", "Incluyo una consecuencia clara y una reflexión"],
                  model: "Last year I turned down a course that could have changed my career. If I had accepted it, I would have met experts in my field and might have found a better job. In hindsight, I was afraid of the workload rather than the content itself. If I had organised my time better, I could have completed it without stress. I cannot change the past, but I can apply that lesson to my next opportunity."
                }
              }),
              lesson({
                id: "b2-m1-l2",
                title: "Mixed conditionals · Pasado y presente",
                subtitle: "Conecta una causa pasada con un resultado actual, y viceversa.",
                duration: "17 min",
                goals: ["Mezclar marcos temporales", "Elegir la forma verbal correcta", "Expresar consecuencias duraderas"],
                rule: {
                  intro: "Los condicionales mixtos combinan dos tiempos distintos porque la causa y la consecuencia no pertenecen al mismo momento. Lo importante no es la etiqueta, sino la lógica temporal.",
                  points: [
                    p("Causa pasada, resultado presente", "If + past perfect, would + infinitivo. If I had taken that job, I would be living in Berlin now. La decisión fue ayer; la situación sigue hoy."),
                    p("Causa presente, resultado pasado", "If + past simple, would have + participio. If she weren't so shy, she would have spoken at the meeting. Su timidez es actual; la ocasión ya pasó."),
                    p("Coherencia antes que fórmula", "Pregúntate cuándo ocurre cada parte. Si el resultado es ahora, usa would + infinitivo; si terminó, usa would have + participio.")
                  ],
                  table: table(
                    ["Tipo", "Condición", "Resultado", "Ejemplo"],
                    [
                      ["Pasado → presente", "if + past perfect", "would + infinitivo", "If I had saved more, I would be relaxed now."],
                      ["Presente → pasado", "if + past simple", "would have + participio", "If he were careful, he wouldn't have crashed."],
                      ["Pasado → pasado", "if + past perfect", "would have + participio", "If we had booked, we would have saved money."]
                    ]
                  ),
                  warning: "No mezcles tiempos al azar. «If I had studied medicine, I would be a doctor now» es lógico; «If I had studied medicine, I would be a doctor yesterday» no lo es. El marcador temporal debe encajar con la forma verbal.",
                  examples: [
                    ex("If I had taken that job, I would be living in Berlin now.", "Si hubiera aceptado ese trabajo, ahora viviría en Berlín."),
                    ex("If she weren't so shy, she would have spoken at the meeting.", "Si no fuera tan tímida, habría hablado en la reunión."),
                    ex("If we hadn't spent all our money, we could afford a holiday now.", "Si no nos hubiéramos gastado todo el dinero, ahora podríamos permitirnos unas vacaciones."),
                    ex("If he were more organised, he wouldn't have missed the deadline.", "Si fuera más organizado, no habría perdido la fecha límite."),
                    ex("If they had trained harder, they might be champions today.", "Si hubieran entrenado más, quizá serían campeones hoy."),
                    ex("If I didn't love this city, I would have moved years ago.", "Si no amara esta ciudad, me habría mudado hace años.")
                  ]
                },
                vocab: [
                  v("ongoing", "/ˈɒnˌɡəʊɪŋ/", "ÓN-gou-ing", "en curso, continuo", "The project is still ongoing.", "El proyecto sigue en curso."),
                  v("consequence", "/ˈkɒnsɪkwəns/", "KÓN-si-kuens", "consecuencia", "Every choice has a consequence.", "Cada elección tiene una consecuencia."),
                  v("otherwise", "/ˈʌðəwaɪz/", "Á-da-waiz", "de lo contrario", "Leave now; otherwise, we'll be late.", "Sal ahora; de lo contrario, llegaremos tarde."),
                  v("afford", "/əˈfɔːd/", "a-FÓRD", "permitirse económicamente", "We can't afford a new car this year.", "No podemos permitirnos un coche nuevo este año."),
                  v("deadline", "/ˈdedlaɪn/", "DÉD-lain", "fecha límite", "The deadline was extended by a week.", "La fecha límite se amplió una semana."),
                  v("as a result", "/əz ə rɪˈzʌlt/", "as a ri-ZÁLT", "como resultado", "He apologised; as a result, we moved on.", "Se disculpó; como resultado, seguimos adelante.")
                ],
                listening: {
                  tip: "Marca mentalmente los dos momentos: now indica resultado presente; last year indica causa pasada. Eso te ayuda a elegir would o would have.",
                  phrases: [
                    ex("If I had listened to you, I wouldn't be in this situation.", "Si te hubiera escuchado, no estaría en esta situación."),
                    ex("If he were more patient, he wouldn't have lost the client.", "Si fuera más paciente, no habría perdido al cliente."),
                    ex("We could afford a house now if we had saved earlier.", "Podríamos permitirnos una casa ahora si hubiéramos ahorrado antes."),
                    ex("If she didn't enjoy teaching, she would have quit long ago.", "Si no disfrutara enseñando, habría renunciado hace mucho."),
                    ex("As a result, the team is still recovering today.", "Como resultado, el equipo sigue recuperándose hoy.")
                  ],
                  shadow: [
                    shadow("If I had listened to you, I wouldn't be in this situation.", "Si te hubiera escuchado, no estaría en esta situación.", "Contrasta had listened (pasado) con wouldn't be (presente); no los iguales."),
                    shadow("If he were more patient, he wouldn't have lost the client.", "Si fuera más paciente, no habría perdido al cliente.", "Were suena débil y rápido; el acento recae en patient y lost.")
                  ]
                },
                exercises: [
                  choice("If I had accepted the offer, I ___ in London now.", ["would be living", "would have lived", "lived"], 0, "El resultado es presente (now), así que usamos would + infinitivo continuo."),
                  fill("If she ___ more careful, she wouldn't have made that mistake.", ["were", "was"], "La condición presente irreal usa were (o was en registro informal) + wouldn't have + participio.", "to be en pasado"),
                  choice("If we hadn't spent everything, we ___ afford a holiday now.", ["could", "could have", "can"], 0, "El resultado es presente: could + infinitivo. Could have + participio describiría un pasado."),
                  fill("If he had taken the job, he ___ be living abroad today.", ["would"], "Causa pasada, resultado presente: would be living.", "would / could / might"),
                  build("Ordena: «Si no fuera tan tímida, habría hablado».", ["If", "she", "weren't", "so", "shy,", "she", "would", "have", "spoken"], "If she weren't so shy, she would have spoken. Condición presente y resultado pasado.", ["wasn't", "spoke"]),
                  build("Ordena: «Si hubiera ahorrado, ahora podría permitirme un coche».", ["If", "I", "had", "saved,", "I", "could", "afford", "a", "car", "now"], "If I had saved, I could afford a car now. Causa pasada y resultado presente.", ["can", "afforded"])
                ],
                writing: {
                  prompt: "Describe una decisión pasada que todavía afecta tu presente. Escribe 4–6 oraciones usando al menos dos condicionales mixtos y un marcador temporal (now, today, at the moment).",
                  minWords: 60,
                  checklist: ["Combino pasado y presente de forma lógica", "Uso would/could + infinitivo para resultados actuales", "Uso would have + participio para resultados terminados"],
                  model: "Two years ago I decided not to move to another city. If I had moved, I would probably be working in a larger company now. I might also have a higher salary, but I would be far from my family. If I didn't value my free time so much, I would have accepted the offer immediately. Today I still wonder what would have happened, yet I know the decision gave me stability. If I had chosen differently, my life would look very different now."
                }
              })
            ]
          },
          {
            id: "B2-M2",
            title: "Contar lo que dijeron",
            icon: "🗣️",
            summary: "Estilo indirecto para reproducir afirmaciones, preguntas, órdenes y advertencias.",
            lessons: [
              lesson({
                id: "b2-m2-l1",
                title: "She said that… · Reported speech",
                subtitle: "Reporta afirmaciones (reported statements) ajustando tiempos, pronombres y referencias.",
                duration: "15 min",
                goals: ["Aplicar el backshift", "Distinguir say y tell", "Ajustar tiempo y lugar"],
                rule: {
                  intro: "Cuando cuentas lo que alguien dijo, normalmente retrocedes un tiempo verbal porque el momento original ya pasó. También cambian pronombres, lugares y expresiones de tiempo.",
                  points: [
                    p("Backshift básico", "Present → past; past → past perfect; will → would; can → could; may → might. «I'm tired» → She said she was tired."),
                    p("Say o tell", "Tell necesita objeto: She told me (that)… Say no lo necesita: She said (that)…. Nunca digas She said me."),
                    p("Ajustes de contexto", "Now → then; today → that day; tomorrow → the next day; here → there; this → that. Si la información sigue siendo verdad, el presente es aceptable: He said he lives in Madrid.")
                  ],
                  table: table(
                    ["Original", "Reported", "Cambio"],
                    [
                      ["I am busy.", "She said she was busy.", "am → was"],
                      ["I saw him.", "He said he had seen him.", "past → past perfect"],
                      ["I will call.", "She said she would call.", "will → would"],
                      ["We can help.", "They said they could help.", "can → could"]
                    ]
                  ),
                  warning: "No traduzcas say por «decir a» sin objeto. She said me that… es incorrecto; usa She told me that… o She said that…. Además, el backshift no es obligatorio si repites algo inmediatamente o si es una verdad permanente.",
                  examples: [
                    ex("«I'm exhausted,» she said. → She said she was exhausted.", "«Estoy agotada», dijo ella. → Dijo que estaba agotada."),
                    ex("«We saw the film,» they told me. → They told me they had seen the film.", "«Vimos la película», me dijeron. → Me dijeron que habían visto la película."),
                    ex("«I'll send the report tomorrow,» he said. → He said he would send the report the next day.", "«Enviaré el informe mañana», dijo. → Dijo que enviaría el informe al día siguiente."),
                    ex("«I can't come today,» she said. → She said she couldn't come that day.", "«No puedo venir hoy», dijo. → Dijo que no podía ir ese día."),
                    ex("«This is my final offer,» he told us. → He told us that was his final offer.", "«Esta es mi oferta final», nos dijo. → Nos dijo que esa era su oferta final."),
                    ex("«Water boils at 100 degrees,» the teacher said. → The teacher said water boils at 100 degrees.", "«El agua hierve a 100 grados», dijo el profesor. → El profesor dijo que el agua hierve a 100 grados.")
                  ]
                },
                vocab: [
                  v("claim", "/kleɪm/", "kléim", "afirmar; afirmación", "He claims he sent the email.", "Afirma que envió el correo."),
                  v("admit", "/ədˈmɪt/", "ad-MÍT", "admitir, reconocer", "She admitted that she had forgotten.", "Admitió que se había olvidado."),
                  v("deny", "/dɪˈnaɪ/", "di-NÁI", "negar", "They denied taking the money.", "Negaron haber tomado el dinero."),
                  v("point out", "/pɔɪnt ˈaʊt/", "póint ÁUT", "señalar, indicar", "He pointed out that the data was old.", "Señaló que los datos eran antiguos."),
                  v("according to", "/əˈkɔːdɪŋ tuː/", "a-KÓR-ding tu", "según", "According to the report, sales fell.", "Según el informe, las ventas cayeron."),
                  v("allegedly", "/əˈledʒɪdli/", "a-LÉ-yid-li", "presuntamente", "He allegedly ignored the warning.", "Presuntamente ignoró la advertencia.")
                ],
                listening: {
                  tip: "Escucha primero la frase original y luego la reportada. Fíjate en la cadena de cambios: am → was, will → would, today → that day.",
                  phrases: [
                    ex("She said she was working from home that day.", "Dijo que ese día trabajaba desde casa."),
                    ex("He told me he had already finished the report.", "Me dijo que ya había terminado el informe."),
                    ex("They said they would send the documents later.", "Dijeron que enviarían los documentos más tarde."),
                    ex("She admitted that she had made a mistake.", "Admitió que había cometido un error."),
                    ex("According to the manager, the meeting was postponed.", "Según el gerente, la reunión se pospuso.")
                  ],
                  shadow: [
                    shadow("He told me he had already finished the report.", "Me dijo que ya había terminado el informe.", "Enlaza told me he y reduce had a /d/; acentúa already y finished."),
                    shadow("She said she would send the documents later.", "Dijo que enviaría los documentos más tarde.", "Would send suena como uud-SEND; no pronuncies la -d de would por separado.")
                  ]
                },
                exercises: [
                  choice("«I'm tired,» she said. → She said she ___ tired.", ["was", "is", "were"], 0, "El presente am retrocede a was en estilo indirecto."),
                  fill("«I will call you,» he said. → He said he ___ call me.", ["would"], "Will retrocede a would.", "will en pasado"),
                  choice("He ___ me that the train had left.", ["told", "said", "spoke"], 0, "Tell necesita objeto: told me. Say no lleva objeto indirecto sin to."),
                  fill("«We saw her yesterday,» they said. → They said they ___ seen her the day before.", ["had"], "El pasado simple retrocede a past perfect: had seen.", "auxiliar del past perfect"),
                  build("Ordena el estilo indirecto: «Dijo que estaba trabajando».", ["She", "said", "she", "was", "working"], "She said she was working. Say no necesita objeto y el presente continuo retrocede a past continuous.", ["told", "is"]),
                  build("Ordena: «Me dijeron que habían terminado».", ["They", "told", "me", "they", "had", "finished"], "They told me they had finished. Tell requiere el objeto me y el pasado retrocede a past perfect.", ["said", "have"])
                ],
                writing: {
                  prompt: "Imagina una conversación reciente con un compañero de trabajo o estudio. Resume en 4–6 oraciones lo que dijo, usando say/tell, backshift y al menos tres cambios de tiempo o lugar.",
                  minWords: 55,
                  checklist: ["Uso told + persona o said sin objeto", "Retrocedo los tiempos verbales", "Ajusto today, tomorrow, here o this"],
                  model: "My colleague told me that she had applied for a new position. She said she was nervous because the interview was the next day. She explained that she had prepared for weeks and that she could answer most questions. She also admitted that she hadn't slept well the night before. I told her that she would do well and that I would help her practise. According to her, the process was much stricter than she had expected."
                }
              }),
              lesson({
                id: "b2-m2-l2",
                title: "She asked if… · Reported questions",
                subtitle: "Reporta preguntas (reported questions) sin auxiliares y órdenes (reported commands) con to + infinitivo.",
                duration: "16 min",
                goals: ["Reportar yes/no questions", "Ordenar wh- questions", "Usar ask/tell + to"],
                rule: {
                  intro: "Al reportar preguntas, la pregunta deja de ser pregunta: desaparece el auxiliar do/does/did y el orden vuelve a ser sujeto + verbo. Para órdenes usamos tell/ask + persona + to + infinitivo.",
                  points: [
                    p("Preguntas de sí o no", "Usa if o whether: «Are you ready?» → She asked if I was ready. No uses that con preguntas."),
                    p("Preguntas con wh-", "Mantén la palabra wh- y el orden afirmativo: «Where do you live?» → He asked where I lived. No digas where did I live."),
                    p("Órdenes y peticiones", "Tell/ask + objeto + to + infinitivo: She told me to wait. Para negativas: He asked me not to smoke. Para invitaciones: She invited me to join them.")
                  ],
                  table: table(
                    ["Tipo", "Original", "Reported"],
                    [
                      ["Yes/No", "Are you coming?", "She asked if I was coming."],
                      ["Wh-", "Where did you go?", "He asked where I had gone."],
                      ["Orden", "Close the door.", "She told me to close the door."],
                      ["Petición negativa", "Please don't wait.", "He asked me not to wait."]
                    ]
                  ),
                  warning: "No conserves la inversión ni el auxiliar: «He asked where did I live» es incorrecto. Tampoco uses say para órdenes: «She said me to go» debe ser She told me to go.",
                  examples: [
                    ex("«Are you ready?» → She asked if I was ready.", "«¿Estás listo?» → Preguntó si estaba listo."),
                    ex("«Where do you work?» → He asked where I worked.", "«¿Dónde trabajas?» → Preguntó dónde trabajaba."),
                    ex("«Did you receive my email?» → She asked whether I had received her email.", "«¿Recibiste mi correo?» → Preguntó si había recibido su correo."),
                    ex("«Please wait outside,» she said. → She asked me to wait outside.", "«Espera fuera, por favor», dijo. → Me pidió que esperara fuera."),
                    ex("«Don't touch the equipment,» he said. → He warned us not to touch the equipment.", "«No toquéis el equipo», dijo. → Nos advirtió que no tocáramos el equipo."),
                    ex("«Could you send it again?» → She asked me to send it again.", "«¿Podrías enviarlo de nuevo?» → Me pidió que lo enviara otra vez.")
                  ]
                },
                vocab: [
                  v("inquire", "/ɪnˈkwaɪə/", "in-KUÁI-a", "preguntar, indagar", "She inquired about the schedule.", "Preguntó por el horario."),
                  v("wonder", "/ˈwʌndə/", "UÁN-da", "preguntarse", "I wonder whether he understood.", "Me pregunto si entendió."),
                  v("request", "/rɪˈkwest/", "ri-KUÉST", "solicitar; solicitud", "They requested a copy of the contract.", "Solicitaron una copia del contrato."),
                  v("warn", "/wɔːn/", "uórn", "advertir", "He warned us not to be late.", "Nos advirtió que no llegáramos tarde."),
                  v("insist", "/ɪnˈsɪst/", "in-SÍST", "insistir", "She insisted on paying.", "Insistió en pagar."),
                  v("remind", "/rɪˈmaɪnd/", "ri-MÁIND", "recordar a alguien", "He reminded me to call the client.", "Me recordó llamar al cliente.")
                ],
                listening: {
                  tip: "En preguntas reportadas, escucha la entonación plana: ya no hay subida final de pregunta. La palabra wh- se mantiene, pero el orden es afirmativo.",
                  phrases: [
                    ex("She asked if I had received the invitation.", "Preguntó si había recibido la invitación."),
                    ex("He wanted to know where I was staying.", "Quería saber dónde me alojaba."),
                    ex("They asked us not to park in front of the entrance.", "Nos pidieron que no aparcáramos delante de la entrada."),
                    ex("She reminded me to submit the form before Friday.", "Me recordó entregar el formulario antes del viernes."),
                    ex("I wonder whether they understood the instructions.", "Me pregunto si entendieron las instrucciones.")
                  ],
                  shadow: [
                    shadow("She asked if I had received the invitation.", "Preguntó si había recibido la invitación.", "Une asked if como ask-tif y mantén el acento en received."),
                    shadow("They asked us not to park in front of the entrance.", "Nos pidieron que no aparcáramos delante de la entrada.", "Agrupa not to park y baja la entonación al final."),
                  ]
                },
                exercises: [
                  choice("«Are you ready?» → She asked ___ I was ready.", ["if", "that", "what"], 0, "Las preguntas de sí/no se reportan con if o whether."),
                  fill("«Where do you live?» → He asked where I ___.", ["lived"], "Se elimina do y el verbo vuelve al orden afirmativo en pasado: lived.", "live en pasado"),
                  choice("She ___ me to close the window.", ["told", "said", "asked that"], 0, "Tell + persona + to + infinitivo expresa una orden."),
                  fill("«Don't be late,» he said. → He warned us ___ to be late.", ["not"], "La orden negativa se reporta con not + to + infinitivo.", "negación"),
                  build("Ordena: «Me preguntó si había terminado».", ["She", "asked", "me", "if", "I", "had", "finished"], "She asked me if I had finished. Pregunta de sí/no con if y past perfect.", ["that", "did"]),
                  build("Ordena: «Me pidieron que esperara fuera».", ["They", "asked", "me", "to", "wait", "outside"], "They asked me to wait outside. Ask + objeto + to + infinitivo para una petición.", ["said", "waited"])
                ],
                writing: {
                  prompt: "Escribe un diálogo breve y luego resúmelo en estilo indirecto (4–6 oraciones). Incluye una pregunta de sí/no, una pregunta wh- y una orden o petición.",
                  minWords: 60,
                  checklist: ["Uso if/whether sin inversión", "Mantengo el orden sujeto + verbo en preguntas wh-", "Uso told/asked + persona + to + infinitivo"],
                  model: "A new colleague asked me if I had worked there for long. I said I had joined two years earlier. She then asked where the meeting room was and whether the manager was strict. I explained that he was demanding but fair. Before she left, I asked her to send me her contact details and reminded her not to miss the induction session. She thanked me and said she would arrive early the next day."
                }
              })
            ]
          },
          {
            id: "B2-M3",
            title: "Duración y verbos compuestos",
            icon: "⏳",
            summary: "Perfect continuous para procesos y phrasal verbs avanzados para sonar natural.",
            lessons: [
              lesson({
                id: "b2-m3-l1",
                title: "I've been working · Perfect continuous",
                subtitle: "Expresa duración, procesos recientes y causas visibles.",
                duration: "15 min",
                goals: ["Usar present perfect continuous", "Contrastar con perfect simple", "Narrar procesos largos"],
                rule: {
                  intro: "El perfect continuous pone el foco en la duración o en el proceso, no en el resultado terminado. Se forma con have/has been + verbo en -ing.",
                  points: [
                    p("Present perfect continuous", "Have/has been + -ing para acciones que empezaron antes y continúan, o que acaban de terminar con efecto visible: I've been studying all morning."),
                    p("Simple o continuous", "El simple destaca el resultado o la cantidad: I've read three chapters. El continuous destaca el proceso: I've been reading all afternoon."),
                    p("Pasado y futuro perfect continuous", "Past perfect continuous (had been + -ing) para un proceso anterior a otro pasado; future perfect continuous (will have been + -ing) para la duración acumulada hasta un punto futuro: By June, I will have been working here for a year.")
                  ],
                  table: table(
                    ["Tiempo", "Forma", "Ejemplo"],
                    [
                      ["Present", "have/has been + -ing", "She has been training since January."],
                      ["Past", "had been + -ing", "They had been waiting for hours."],
                      ["Future", "will have been + -ing", "By Friday, we will have been negotiating for a month."],
                      ["Negativa", "haven't/hasn't been + -ing", "I haven't been sleeping well."]
                    ]
                  ),
                  warning: "No uses el perfect continuous con verbos de estado como know, belong o own: «I have been knowing him» es incorrecto; di I have known him. Tampoco lo uses para acciones completas y cerradas con un número exacto: I've written three emails.",
                  examples: [
                    ex("I've been studying English for three years.", "He estado estudiando inglés durante tres años."),
                    ex("She's been working on the report since Monday.", "Ha estado trabajando en el informe desde el lunes."),
                    ex("They had been waiting for over an hour when the bus finally arrived.", "Habían estado esperando más de una hora cuando por fin llegó el autobús."),
                    ex("My eyes are tired because I've been staring at the screen.", "Me duelen los ojos porque he estado mirando la pantalla."),
                    ex("By next month, he will have been living here for a decade.", "El mes que viene hará una década que vive aquí."),
                    ex("We haven't been getting much sleep lately.", "Últimamente no hemos estado durmiendo mucho.")
                  ]
                },
                vocab: [
                  v("for ages", "/fər ˈeɪdʒɪz/", "for ÉI-yis", "desde hace mucho tiempo", "I haven't seen her for ages.", "No la veo desde hace mucho tiempo."),
                  v("lately", "/ˈleɪtli/", "LÉIT-li", "últimamente", "Have you been exercising lately?", "¿Has estado haciendo ejercicio últimamente?"),
                  v("keep up", "/kiːp ʌp/", "kíip ap", "mantener el ritmo", "It's hard to keep up with the changes.", "Es difícil mantener el ritmo de los cambios."),
                  v("burn out", "/bɜːn ˈaʊt/", "bern ÁUT", "agotarse por exceso de trabajo", "She burned out after months of overtime.", "Se agotó tras meses de horas extra."),
                  v("sustained", "/səˈsteɪnd/", "sa-STÉIND", "sostenido, mantenido", "The project needs sustained effort.", "El proyecto necesita un esfuerzo sostenido."),
                  v("duration", "/djuˈreɪʃn/", "diu-RÉI-shon", "duración", "The duration of the course is six weeks.", "La duración del curso es de seis semanas.")
                ],
                listening: {
                  tip: "El auxiliar have/has se reduce mucho: I've been → /aɪv bɪn/. Escucha la duración al final (for three years, since Monday) y repite el bloque completo.",
                  phrases: [
                    ex("I've been working on this project since January.", "He estado trabajando en este proyecto desde enero."),
                    ex("She's been feeling much better lately.", "Se ha estado sintiendo mucho mejor últimamente."),
                    ex("They had been travelling for months before they settled down.", "Habían estado viajando durante meses antes de establecerse."),
                    ex("We haven't been getting enough sleep for ages.", "No hemos estado durmiendo lo suficiente desde hace mucho."),
                    ex("By December, I will have been teaching for ten years.", "En diciembre hará diez años que enseño.")
                  ],
                  shadow: [
                    shadow("I've been working on this project since January.", "He estado trabajando en este proyecto desde enero.", "Reduce I've been a /aiv-bin/ y alarga January."),
                    shadow("They had been travelling for months before they settled down.", "Habían estado viajando durante meses antes de establecerse.", "Encadena had been travelling y haz pausa antes de before.")
                  ]
                },
                exercises: [
                  choice("I ___ English for three years.", ["have been studying", "have studied", "am studying"], 0, "For three years destaca la duración del proceso: present perfect continuous."),
                  fill("She ___ been working since Monday.", ["has"], "Con she usamos has been + -ing.", "have o has"),
                  choice("My eyes hurt because I ___ at the screen all day.", ["have been staring", "stare", "had stared"], 0, "El efecto visible ahora justifica el present perfect continuous."),
                  fill("They ___ been waiting for hours when the bus arrived.", ["had"], "Un proceso anterior a otro pasado usa had been + -ing.", "auxiliar del past perfect"),
                  build("Ordena: «He estado aprendiendo inglés desde enero».", ["I", "have", "been", "learning", "English", "since", "January"], "I have been learning English since January. Since marca el punto de inicio.", ["am", "learned"]),
                  build("Ordena: «No hemos estado durmiendo bien últimamente».", ["We", "haven't", "been", "sleeping", "well", "lately"], "We haven't been sleeping well lately. La negativa usa haven't been + -ing.", ["didn't", "slept"])
                ],
                writing: {
                  prompt: "Escribe sobre un proyecto o hábito que llevas tiempo desarrollando. Usa 4–6 oraciones con present perfect continuous, una contrastación con perfect simple y una expresión de duración.",
                  minWords: 55,
                  checklist: ["Uso have/has been + -ing", "Incluyo for o since correctamente", "Contrasto proceso y resultado al menos una vez"],
                  model: "I have been learning to play the guitar for about a year. I have been practising scales and simple songs every evening, although I haven't had much free time lately. In the last month, I have learned three complete pieces, which feels like real progress. I have also been listening to professional guitarists to improve my rhythm. Sometimes I get frustrated, but I keep practising because the process itself is rewarding."
                }
              }),
              lesson({
                id: "b2-m3-l2",
                title: "Put up with · Phrasal verbs avanzados",
                subtitle: "Verbos compuestos separables, inseparables y de tres palabras.",
                duration: "16 min",
                goals: ["Separar partículas correctamente", "Usar phrasal verbs de tres partes", "Elegir registro adecuado"],
                rule: {
                  intro: "Los phrasal verbs combinan verbo y partícula y su significado suele ser figurado. Algunos son separables, otros inseparables y otros tienen dos partículas que nunca se separan.",
                  points: [
                    p("Separables", "El objeto puede ir entre verbo y partícula o después: turn the light off / turn off the light. Con pronombres es obligatorio separar: turn it off, no turn off it."),
                    p("Inseparables", "El objeto va siempre después de la partícula: look after the children, no look the children after. Lo mismo ocurre con get away with something."),
                    p("Tres partes", "Put up with, look forward to y come up with llevan verbo + partícula + preposición. Nunca separan el objeto: put up with the noise."),
                    p("Registro", "Muchos phrasal verbs son informales. En escritura formal puedes preferir tolerate, investigate o conduct: carry out a study → conduct a study.")
                  ],
                  table: table(
                    ["Tipo", "Ejemplo", "Correcto", "Incorrecto"],
                    [
                      ["Separable", "turn off the light", "turn it off", "turn off it"],
                      ["Inseparable", "look after the baby", "look after her", "look her after"],
                      ["Tres partes", "put up with the noise", "put up with it", "put it up with"]
                    ]
                  ),
                  warning: "No traduzcas literalmente. «Put up with» no significa «poner arriba con», sino tolerar. «Look forward to» va seguido de sustantivo o -ing: I look forward to hearing from you, no to hear.",
                  examples: [
                    ex("I can't put up with the constant noise anymore.", "Ya no puedo soportar el ruido constante."),
                    ex("She came up with an elegant solution to the problem.", "Se le ocurrió una solución elegante al problema."),
                    ex("He got away with cheating because nobody checked the figures.", "Se salió con la suya haciendo trampa porque nadie revisó las cifras."),
                    ex("We're looking forward to hearing from you.", "Esperamos tener noticias suyas."),
                    ex("The team carried out a detailed survey before launching the product.", "El equipo realizó una encuesta detallada antes de lanzar el producto."),
                    ex("My car broke down on the motorway, so I had to call a mechanic.", "Mi coche se averió en la autopista, así que tuve que llamar a un mecánico.")
                  ]
                },
                vocab: [
                  v("put up with", "/pʊt ʌp wɪð/", "put ap UÍD", "soportar, tolerar", "I won't put up with that behaviour.", "No soportaré ese comportamiento."),
                  v("come up with", "/kʌm ʌp wɪð/", "kam ap UÍD", "idear, proponer", "They came up with a brilliant idea.", "Se les ocurrió una idea brillante."),
                  v("get away with", "/ɡet əˈweɪ wɪð/", "guet a-UÉI uid", "salirse con la suya", "You can't get away with lying.", "No puedes salirte con la tuya mintiendo."),
                  v("look forward to", "/lʊk ˈfɔːwəd tuː/", "luk FÓR-uard tu", "esperar con ganas", "I look forward to working with you.", "Espero con ganas trabajar con usted."),
                  v("carry out", "/ˈkæri ˈaʊt/", "KÁ-ri ÁUT", "llevar a cabo", "We carried out the plan successfully.", "Llevamos a cabo el plan con éxito."),
                  v("break down", "/breɪk ˈdaʊn/", "bréik DÁUN", "averiarse; desglosar", "The negotiation broke down.", "La negociación se rompió.")
                ],
                listening: {
                  tip: "Escucha cómo la partícula cambia el significado. Repite el phrasal verb como un bloque y después úsalo en una frase propia.",
                  phrases: [
                    ex("I can't put up with this noise any longer.", "Ya no puedo soportar este ruido."),
                    ex("She came up with a practical solution.", "Se le ocurrió una solución práctica."),
                    ex("They got away with a minor warning.", "Se salieron con la suya con una advertencia menor."),
                    ex("We look forward to hearing from you.", "Esperamos tener noticias suyas."),
                    ex("The research was carried out over six months.", "La investigación se llevó a cabo durante seis meses.")
                  ],
                  shadow: [
                    shadow("I can't put up with this noise any longer.", "Ya no puedo soportar este ruido.", "Enlaza put up with como put-ap-uid y acentúa noise y longer."),
                    shadow("We look forward to hearing from you.", "Esperamos tener noticias suyas.", "Enlaza forward to y pronuncia hearing con -ing claro: to hearing.")
                  ]
                },
                exercises: [
                  choice("I can't ___ with this noise.", ["put up", "put on", "put off"], 0, "Put up with significa tolerar. Aquí la partícula up forma parte del verbo de tres partes."),
                  fill("She came ___ with a clever solution.", ["up"], "Come up with significa idear o proponer.", "partícula de dirección"),
                  choice("Please turn ___ the light before you leave.", ["off", "up", "away"], 0, "Turn off significa apagar."),
                  fill("We're looking forward to ___ from you.", ["hearing"], "Look forward to va seguido de -ing: hearing.", "verbo en -ing"),
                  build("Ordena: «Se les ocurrió una idea brillante».", ["They", "came", "up", "with", "a", "brilliant", "idea"], "They came up with a brilliant idea. El objeto va después de la preposición with.", ["put", "on"]),
                  build("Ordena: «No puedo soportar ese comportamiento».", ["I", "can't", "put", "up", "with", "that", "behaviour"], "I can't put up with that behaviour. Put up with es un phrasal verb inseparable de tres partes.", ["stand", "on"])
                ],
                writing: {
                  prompt: "Escribe 4–6 oraciones sobre un problema reciente en el trabajo o los estudios. Usa tres phrasal verbs diferentes y explica cómo se resolvió.",
                  minWords: 55,
                  checklist: ["Uso al menos tres phrasal verbs", "Coloco bien los pronombres en los separables", "Mantengo un registro coherente"],
                  model: "Last month our team had to carry out a difficult survey with very little time. At first, nobody could come up with a realistic plan, and the discussion broke down twice. One colleague refused to put up with the chaotic schedule, so she proposed a simpler approach. We followed her idea and managed to get away with a smaller sample than planned. In the end, we looked forward to presenting the results, and the client was satisfied."
                }
              })
            ]
          },
          {
            id: "B2-M4",
            title: "Idioms y argumentación",
            icon: "💬",
            summary: "Expresiones figuradas y recursos profesionales para defender una postura con matices.",
            lessons: [
              lesson({
                id: "b2-m4-l1",
                title: "Break the ice · Idioms y collocations",
                subtitle: "Usa expresiones figuradas sin perder claridad ni naturalidad.",
                duration: "15 min",
                goals: ["Interpretar idioms frecuentes", "Usar collocations naturales", "Evitar traducciones literales"],
                rule: {
                  intro: "Un idiom es una expresión cuyo significado no se deduce palabra por palabra. Una collocation es una combinación frecuente de palabras que suena natural. Ambos recursos enriquecen el inglés, pero deben usarse con precisión y sin abusar.",
                  points: [
                    p("No traduzcas literalmente", "«Break the ice» no es «romper el hielo» en sentido físico, sino iniciar una conversación. «Cost an arm and a leg» significa ser muy caro."),
                    p("Collocations frecuentes", "Make a decision, take a risk, pay attention, draw a conclusion. El verbo no siempre coincide con el español."),
                    p("Registro y frecuencia", "Los idioms son más comunes en conversación y prensa que en informes técnicos. En escritura formal, elige equivalentes claros.")
                  ],
                  table: table(
                    ["Expresión", "Significado", "Ejemplo"],
                    [
                      ["a blessing in disguise", "algo bueno que parecía malo", "Losing that job was a blessing in disguise."],
                      ["take with a pinch of salt", "no creer del todo", "Take his promises with a pinch of salt."],
                      ["hit the nail on the head", "acertar exactamente", "You hit the nail on the head."],
                      ["in the long run", "a largo plazo", "It will save money in the long run."]
                    ]
                  ),
                  warning: "No cambies las palabras de un idiom: «break the ice» no es «break the frozen». Tampoco mezcles dos idioms en una misma frase. Si dudas, usa una versión literal clara: it was very expensive es preferible a un idiom mal colocado.",
                  examples: [
                    ex("Losing that contract turned out to be a blessing in disguise.", "Perder ese contrato resultó ser algo bueno disfrazado de desgracia."),
                    ex("Take his promises with a pinch of salt; he often exaggerates.", "No te creas del todo sus promesas; a menudo exagera."),
                    ex("You hit the nail on the head with that analysis.", "Diste en el clavo con ese análisis."),
                    ex("That designer bag must have cost an arm and a leg.", "Ese bolso de diseño debe de haber costado un ojo de la cara."),
                    ex("A simple question helped break the ice at the meeting.", "Una pregunta sencilla ayudó a romper el hielo en la reunión."),
                    ex("In the long run, investing in training pays off.", "A largo plazo, invertir en formación vale la pena.")
                  ]
                },
                vocab: [
                  v("a blessing in disguise", "/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/", "a BLÉ-sing in dis-GÁIZ", "una desgracia que resulta ser buena", "The delay was a blessing in disguise.", "El retraso fue una bendición disfrazada."),
                  v("take with a pinch of salt", "/teɪk wɪð ə pɪntʃ əv sɔːlt/", "téik uid a pinch ov sólt", "tomar con escepticismo", "Take the reviews with a pinch of salt.", "Tómate las reseñas con cautela."),
                  v("hit the nail on the head", "/hɪt ðə neɪl ɒn ðə hed/", "jit da néil on da jéd", "dar en el clavo", "Her comment hit the nail on the head.", "Su comentario dio en el clavo."),
                  v("cost an arm and a leg", "/kɒst ən ɑːm ənd ə leɡ/", "kost an arm and a leg", "costar un ojo de la cara", "The tickets cost an arm and a leg.", "Las entradas costaron un ojo de la cara."),
                  v("break the ice", "/breɪk ði aɪs/", "bréik di áis", "romper el hielo", "He told a joke to break the ice.", "Contó un chiste para romper el hielo."),
                  v("in the long run", "/ɪn ðə lɒŋ rʌn/", "in da long ran", "a largo plazo", "Honesty wins in the long run.", "La honestidad gana a largo plazo.")
                ],
                listening: {
                  tip: "Los idioms se aprenden como bloques. Escucha la frase completa y repite sin separar las palabras. Después comprueba si el contexto es formal o informal.",
                  phrases: [
                    ex("Losing that job was a blessing in disguise.", "Perder ese trabajo fue una bendición disfrazada."),
                    ex("Take his advice with a pinch of salt.", "Tómate su consejo con cautela."),
                    ex("You hit the nail on the head.", "Diste en el clavo."),
                    ex("The renovation cost an arm and a leg.", "La reforma costó un ojo de la cara."),
                    ex("In the long run, quality matters more than price.", "A largo plazo, la calidad importa más que el precio.")
                  ],
                  shadow: [
                    shadow("Losing that job was a blessing in disguise.", "Perder ese trabajo fue una bendición disfrazada.", "Acentúa blessing y disguise; mantén el resto rápido."),
                    shadow("Take his advice with a pinch of salt.", "Tómate su consejo con cautela.", "Agrupa pinch of salt como pinch-a-solt.")
                  ]
                },
                exercises: [
                  choice("The tickets cost ___ arm and a leg.", ["an", "a", "the"], 0, "La expresión fija es cost an arm and a leg."),
                  fill("Take his story with a pinch of ___.", ["salt"], "La collocation completa es take something with a pinch of salt.", "condimento"),
                  choice("Her analysis really ___ the nail on the head.", ["hit", "broke", "took"], 0, "La expresión es hit the nail on the head: dar en el clavo."),
                  fill("The delay was a blessing in ___.", ["disguise"], "La expresión es a blessing in disguise.", "disfraz"),
                  build("Ordena: «A largo plazo, la calidad importa».", ["In", "the", "long", "run,", "quality", "matters"], "In the long run, quality matters. In the long run significa a largo plazo.", ["short", "longer"]),
                  build("Ordena: «Él contó un chiste para romper el hielo».", ["He", "told", "a", "joke", "to", "break", "the", "ice"], "He told a joke to break the ice. Break the ice es la expresión fija.", ["make", "freeze"])
                ],
                writing: {
                  prompt: "Escribe un texto breve (4–6 oraciones) sobre una experiencia que parecía negativa pero resultó positiva. Usa dos idioms de la lección y al menos dos collocations naturales.",
                  minWords: 55,
                  checklist: ["Uso dos idioms con la forma exacta", "Incluyo collocations como make a decision o take a risk", "El registro es coherente y claro"],
                  model: "Two years ago I failed an important exam, and at first I felt devastated. Looking back, it was a blessing in disguise because it forced me to change my study habits. I took the feedback with a pinch of salt, since some comments were unfair, but I made a decision to focus on my weakest areas. In the long run, that failure taught me more than an easy pass would have. Now I take fewer risks with my preparation, and I pay attention to details."
                }
              }),
              lesson({
                id: "b2-m4-l2",
                title: "A compelling case · Argumentar con matices",
                subtitle: "Concede, matiza y refuta con un registro profesional.",
                duration: "17 min",
                goals: ["Introducir concesiones", "Refutar con evidencia", "Usar hedging profesional"],
                rule: {
                  intro: "El lenguaje argumentativo (argumentative language) no consiste en repetir tu opinión, sino en reconocer objeciones, matizar afirmaciones y responder con evidencia. El registro profesional usa conectores precisos y verbos de atribución.",
                  points: [
                    p("Conceder antes de refutar", "Admittedly, the cost is high. Nevertheless, the long-term savings are significant. Conceder credibilidad hace que tu postura parezca más honesta."),
                    p("Hedging", "Expresiones como arguably, it seems likely, to some extent o the evidence suggests suavizan afirmaciones y evitan generalizaciones absolutas."),
                    p("Estructura argumental", "Tesis → evidencia → objeción → respuesta → conclusión. Los conectores nevertheless, whereas, in contrast y consequently marcan cada movimiento.")
                  ],
                  table: table(
                    ["Función", "Expresiones", "Ejemplo"],
                    [
                      ["Conceder", "admittedly, it is true that", "Admittedly, the initial cost is high."],
                      ["Matizar", "arguably, to some extent", "The policy is arguably too rigid."],
                      ["Contrastar", "nevertheless, whereas", "The plan is risky; nevertheless, it is necessary."],
                      ["Concluir", "on balance, consequently", "On balance, the benefits outweigh the risks."]
                    ]
                  ),
                  warning: "Evita afirmaciones absolutas sin evidencia: «This is obviously the best solution» suena dogmático. Usa «The evidence suggests that…» o «This is arguably the most practical option». Tampoco uses however y but juntos en la misma frase.",
                  examples: [
                    ex("Admittedly, the initial cost is high; nevertheless, the long-term savings are considerable.", "Ciertamente, el coste inicial es alto; sin embargo, los ahorros a largo plazo son considerables."),
                    ex("The policy is arguably too rigid to adapt to local needs.", "Podría argumentarse que la política es demasiado rígida para adaptarse a las necesidades locales."),
                    ex("Whereas the first study focused on cost, the second examined user satisfaction.", "Mientras que el primer estudio se centró en el coste, el segundo examinó la satisfacción del usuario."),
                    ex("It is true that remote work can isolate employees; on balance, however, it offers greater flexibility.", "Es cierto que el trabajo remoto puede aislar a los empleados; sin embargo, en conjunto, ofrece mayor flexibilidad."),
                    ex("The evidence suggests that early intervention reduces long-term costs.", "La evidencia sugiere que la intervención temprana reduce los costes a largo plazo."),
                    ex("This objection is valid, but it does not undermine the central argument.", "Esta objeción es válida, pero no socava el argumento central.")
                  ]
                },
                vocab: [
                  v("arguably", "/ˈɑːɡjuəbli/", "ÁR-giu-a-bli", "podría decirse que", "This is arguably the best option.", "Podría decirse que esta es la mejor opción."),
                  v("nevertheless", "/ˌnevəðəˈles/", "ne-va-da-LÉS", "sin embargo", "It is expensive; nevertheless, it works.", "Es caro; sin embargo, funciona."),
                  v("concede", "/kənˈsiːd/", "kon-SÍID", "conceder, admitir", "She conceded that the plan had flaws.", "Admitió que el plan tenía fallos."),
                  v("undermine", "/ˌʌndəˈmaɪn/", "an-da-MÁIN", "socavar, debilitar", "The scandal undermined public trust.", "El escándalo socavó la confianza pública."),
                  v("compelling", "/kəmˈpelɪŋ/", "kom-PÉ-ling", "convincente, poderoso", "They presented a compelling case.", "Presentaron un argumento convincente."),
                  v("draw a distinction", "/drɔː ə dɪˈstɪŋkʃn/", "dro a dis-TÍNK-shon", "establecer una distinción", "We must draw a distinction between fact and opinion.", "Debemos distinguir entre hecho y opinión.")
                ],
                listening: {
                  tip: "Fíjate en las pausas retóricas: tras Admittedly o Nevertheless suele venir una coma y un cambio de dirección. Esas pausas te ayudan a seguir el argumento.",
                  phrases: [
                    ex("Admittedly, the plan has risks; nevertheless, doing nothing is worse.", "Ciertamente, el plan tiene riesgos; sin embargo, no hacer nada es peor."),
                    ex("The evidence suggests that the policy is working.", "La evidencia sugiere que la política está funcionando."),
                    ex("This is arguably the most practical solution available.", "Podría decirse que es la solución más práctica disponible."),
                    ex("We should draw a distinction between cost and value.", "Deberíamos distinguir entre coste y valor."),
                    ex("The objection is valid, but it does not undermine the main argument.", "La objeción es válida, pero no socava el argumento principal.")
                  ],
                  shadow: [
                    shadow("Admittedly, the plan has risks; nevertheless, doing nothing is worse.", "Ciertamente, el plan tiene riesgos; sin embargo, no hacer nada es peor.", "Haz una pausa clara tras risks y baja la entonación en worse."),
                    shadow("The evidence suggests that early intervention reduces long-term costs.", "La evidencia sugiere que la intervención temprana reduce los costes a largo plazo.", "Acentúa evidence, suggests y reduces; enlaza long-term como long-term.")
                  ]
                },
                exercises: [
                  choice("The plan is expensive; ___, it is the only viable option.", ["nevertheless", "because", "whereas"], 0, "Nevertheless introduce un contraste concesivo."),
                  fill("The evidence ___ that remote work improves retention.", ["suggests"], "Suggests es el verbo habitual para presentar evidencia sin afirmar certeza absoluta.", "verbo de atribución"),
                  choice("___ the initial cost is high, the savings are significant.", ["Admittedly", "Consequently", "Similarly"], 0, "Admittedly reconoce una objeción antes de responder."),
                  fill("We must draw a ___ between opinion and evidence.", ["distinction"], "La collocation es draw a distinction between.", "diferencia"),
                  build("Ordena: «Podría decirse que es la mejor opción».", ["This", "is", "arguably", "the", "best", "option"], "This is arguably the best option. Arguably suaviza la afirmación.", ["absolutely", "worst"]),
                  build("Ordena: «La objeción no socava el argumento».", ["The", "objection", "does", "not", "undermine", "the", "argument"], "The objection does not undermine the argument. Undermine significa debilitar.", ["supports", "improve"])
                ],
                writing: {
                  prompt: "Escribe un párrafo argumentativo de 5–7 oraciones sobre una decisión de tu entorno (trabajo, estudio o ciudad). Incluye una concesión, una refutación, dos conectores y una conclusión ponderada.",
                  minWords: 70,
                  checklist: ["Reconozco una objeción con admittedly o it is true that", "Refuto con evidencia o un contraargumento", "Cierro con on balance o consequently"],
                  model: "Admittedly, requiring employees to return to the office three days a week may improve collaboration. It is true that informal conversations often generate ideas that video calls miss. Nevertheless, the evidence suggests that forced attendance can reduce satisfaction and increase commuting costs. A more balanced policy would allow teams to choose their days while protecting core hours. Whereas junior employees may benefit from direct mentorship, experienced staff often work better at home. On balance, flexibility combined with clear coordination seems more compelling than a rigid rule. Consequently, the company should test a hybrid model before making it permanent."
                }
              })
            ]
          }
        ]
      }
  );
})();

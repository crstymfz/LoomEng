/* =========================================================================
   LoomEng · src/data/tenses.js
   Tiempos gramaticales (y estructuras verbales avanzadas) organizados por
   nivel MCER. Cada ficha incluye fórmula, usos, formas, ejemplos con audio,
   señales, error típico y lección relacionada.
   ========================================================================= */

(() => {
  'use strict';

  const { ex } = window.LFData;

  window.LF_TENSES = {
    meta: {
      title: 'Tiempos gramaticales',
      updated: 'Diciembre 2026'
    },
    tenses: [
      /* ------------------------------------------------------------------
         A1 · Principiante
         ------------------------------------------------------------------ */
      {
        id: 'present-simple',
        name: 'Present Simple',
        nameEs: 'Presente simple',
        level: 'A1',
        formula: 'Sujeto + verbo base (+ -s/-es con he/she/it)',
        use: 'Rutinas, hábitos, verdades generales y horarios.',
        uses: [
          'Acciones que repetimos con frecuencia: rutinas y hábitos.',
          'Verdades generales, gustos y estados permanentes.',
          'Horarios y eventos programados: trenes, clases, tiendas.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: 'I/you/we/they work · he/she/it works' },
          { label: 'Negativa', pattern: "I/you/we/they don't work · he/she/it doesn't work" },
          { label: 'Pregunta', pattern: 'Do/Does + sujeto + work…? · Does she work here?' }
        ],
        examples: [
          ex('She works from home every Friday.', 'Ella trabaja desde casa todos los viernes.'),
          ex('We usually have dinner at eight.', 'Normalmente cenamos a las ocho.'),
          ex('The train leaves at 7:30.', 'El tren sale a las 7:30.')
        ],
        signals: ['every day', 'usually', 'always', 'on Mondays', 'never'],
        mistake: 'En tercera persona singular el verbo lleva -s: She works, no She work. En negativa y pregunta vuelve la forma base: Does she work?',
        lessonId: 'a1-m3-l2'
      },
      {
        id: 'present-continuous',
        name: 'Present Continuous',
        nameEs: 'Presente continuo',
        level: 'A1',
        formula: 'Sujeto + am/is/are + verbo en -ing',
        use: 'Algo que ocurre ahora, una situación temporal o un plan ya acordado.',
        uses: [
          'Acciones que están pasando en este momento.',
          'Situaciones temporales de estos días o semanas.',
          'Planes o citas ya organizados para el futuro cercano.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I'm working · she's studying · they're playing" },
          { label: 'Negativa', pattern: "I'm not working · she isn't studying · they aren't playing" },
          { label: 'Pregunta', pattern: 'Am/Is/Are + sujeto + -ing…? · Are you listening?' }
        ],
        examples: [
          ex("I'm studying English right now.", 'Estoy estudiando inglés ahora mismo.'),
          ex("She's staying with her sister this week.", 'Se está quedando con su hermana esta semana.'),
          ex("We're meeting the teacher tomorrow at five.", 'Quedamos con la profesora mañana a las cinco.')
        ],
        signals: ['now', 'right now', 'at the moment', 'this week', 'Look!'],
        mistake: 'No uses el presente continuo con verbos de estado como know, like o want: I know the answer, no I\'m knowing the answer.',
        lessonId: 'a1-m3-l1'
      },

      /* ------------------------------------------------------------------
         A2 · Elemental
         ------------------------------------------------------------------ */
      {
        id: 'past-simple',
        name: 'Past Simple',
        nameEs: 'Pasado simple',
        level: 'A2',
        formula: 'Sujeto + verbo en pasado (-ed o forma irregular)',
        use: 'Acciones terminadas en un momento concreto del pasado.',
        uses: [
          'Hechos completos con un tiempo pasado conocido o implícito.',
          'Estados o situaciones pasadas que ya terminaron.',
          'Una secuencia de acciones en una historia o relato.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: 'I worked · she went · they saw' },
          { label: 'Negativa', pattern: "I didn't work · she didn't go · they didn't see" },
          { label: 'Pregunta', pattern: 'Did + sujeto + verbo base…? · Did you go?' }
        ],
        examples: [
          ex('We visited Granada last summer.', 'Visitamos Granada el verano pasado.'),
          ex("She didn't come to the meeting yesterday.", 'Ella no vino a la reunión ayer.'),
          ex('Did you see the match last night?', '¿Viste el partido anoche?')
        ],
        signals: ['yesterday', 'last week', 'in 2020', 'two days ago', 'when I was a child'],
        mistake: 'Con did y didn\'t el verbo vuelve a la forma base: Did you go?, no Did you went? El pasado ya lo marca did.',
        lessonId: 'a2-m1-l1'
      },
      {
        id: 'past-continuous',
        name: 'Past Continuous',
        nameEs: 'Pasado continuo',
        level: 'A2',
        formula: 'Sujeto + was/were + verbo en -ing',
        use: 'Una acción que estaba en curso en un momento concreto del pasado.',
        uses: [
          'Acción en progreso en un momento pasado: at eight o\'clock.',
          'Acción de fondo interrumpida por otra acción más corta.',
          'Dos acciones simultáneas que ocurrían a la vez.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: 'I/he/she was working · we/you/they were working' },
          { label: 'Negativa', pattern: "I wasn't working · they weren't working" },
          { label: 'Pregunta', pattern: 'Was/Were + sujeto + -ing…? · Were they waiting?' }
        ],
        examples: [
          ex('I was cooking when the phone rang.', 'Estaba cocinando cuando sonó el teléfono.'),
          ex("They were watching TV at nine o'clock.", 'Estaban viendo la tele a las nueve.'),
          ex('While she was reading, he was listening to music.', 'Mientras ella leía, él escuchaba música.')
        ],
        signals: ['while', 'when', 'at 8 p.m.', 'at that moment'],
        mistake: 'Usa was con I/he/she/it y were con you/we/they: They were waiting, no They was waiting. El verbo principal siempre lleva -ing.',
        lessonId: null
      },
      {
        id: 'future-will',
        name: 'Future Simple (will)',
        nameEs: 'Futuro simple con will',
        level: 'A2',
        formula: 'Sujeto + will + verbo base',
        use: 'Decisiones espontáneas, predicciones, promesas y ofrecimientos.',
        uses: [
          'Decisiones que tomas en el momento de hablar.',
          'Predicciones basadas en una opinión o creencia: I think, probably.',
          'Promesas, ofrecimientos y peticiones corteses.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I will help · she'll call · we'll stay" },
          { label: 'Negativa', pattern: "I won't be late · she will not come" },
          { label: 'Pregunta', pattern: 'Will + sujeto + verbo base…? · Will you open the window?' }
        ],
        examples: [
          ex("I'll answer the phone.", 'Yo contesto el teléfono.'),
          ex('I think it will rain this afternoon.', 'Creo que lloverá esta tarde.'),
          ex("Don't worry, I won't be late.", 'No te preocupes, no llegaré tarde.')
        ],
        signals: ['I think', 'probably', 'perhaps', "I'll…", 'tomorrow (prediction)'],
        mistake: 'Will no cambia con la persona: She will come, no She wills come. Para un plan ya decidido es más natural going to.',
        lessonId: 'a2-m2-l1'
      },
      {
        id: 'future-going-to',
        name: 'Future with going to',
        nameEs: 'Futuro con going to',
        level: 'A2',
        formula: 'Sujeto + am/is/are + going to + verbo base',
        use: 'Planes e intenciones ya decididos y predicciones con evidencia presente.',
        uses: [
          'Planes e intenciones que ya has decidido antes de hablar.',
          'Predicciones basadas en algo que ves o sabes ahora.',
          'Objetivos personales y proyectos próximos.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I'm going to travel · she's going to study" },
          { label: 'Negativa', pattern: "I'm not going to travel · she isn't going to study" },
          { label: 'Pregunta', pattern: 'Am/Is/Are + sujeto + going to + verbo…? · Are you going to move?' }
        ],
        examples: [
          ex("We're going to move house next month.", 'Nos vamos a mudar de casa el mes que viene.'),
          ex("She's going to study medicine.", 'Ella va a estudiar medicina.'),
          ex("Look at those clouds! It's going to rain.", '¡Mira esas nubes! Va a llover.')
        ],
        signals: ['next week', 'this weekend', 'plan', 'Look!', "I've decided…"],
        mistake: 'No olvides el verbo to be: I\'m going to study, no I going to study. Después de going to va siempre el verbo en forma base.',
        lessonId: 'a2-m2-l1'
      },

      /* ------------------------------------------------------------------
         B1 · Intermedio
         ------------------------------------------------------------------ */
      {
        id: 'present-perfect',
        name: 'Present Perfect',
        nameEs: 'Pretérito perfecto (have/has + participio)',
        level: 'B1',
        formula: 'Sujeto + have/has + participio pasado',
        use: 'Experiencias de vida, resultados presentes y situaciones que continúan hasta ahora.',
        uses: [
          'Experiencias vitales sin decir exactamente cuándo ocurrieron.',
          'Acciones recientes con un resultado visible en el presente.',
          'Situaciones que empezaron en el pasado y continúan ahora (for/since).'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I've visited · she has finished · they've lived" },
          { label: 'Negativa', pattern: "I haven't visited · she hasn't finished" },
          { label: 'Pregunta', pattern: 'Have/Has + sujeto + participio…? · Have you ever tried sushi?' }
        ],
        examples: [
          ex("I've lived in Madrid for six years.", 'He vivido en Madrid durante seis años.'),
          ex('She has just finished her homework.', 'Ella acaba de terminar sus deberes.'),
          ex('Have you ever tried sushi?', '¿Alguna vez has probado el sushi?')
        ],
        signals: ['ever', 'never', 'already', 'yet', 'just', 'for', 'since', 'so far'],
        mistake: 'No uses present perfect con un tiempo pasado terminado: I saw her yesterday, no I have seen her yesterday.',
        lessonId: 'b1-m1-l1'
      },
      {
        id: 'past-perfect',
        name: 'Past Perfect',
        nameEs: 'Pasado perfecto (had + participio)',
        level: 'B1',
        formula: 'Sujeto + had + participio pasado',
        use: 'Una acción pasada anterior a otra acción pasada.',
        uses: [
          'El «pasado del pasado»: lo que ya había ocurrido antes de otro momento pasado.',
          'Para explicar por qué o cómo estaba algo en el pasado.',
          'En estilo indirecto y en el tercer condicional.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I had finished · she'd left · they had eaten" },
          { label: 'Negativa', pattern: "I hadn't finished · she had not left" },
          { label: 'Pregunta', pattern: 'Had + sujeto + participio…? · Had you met him before?' }
        ],
        examples: [
          ex('When we arrived, the film had already started.', 'Cuando llegamos, la película ya había empezado.'),
          ex('She had never flown before that trip.', 'Ella nunca había volado antes de ese viaje.'),
          ex('I realized I had left my keys at home.', 'Me di cuenta de que había dejado las llaves en casa.')
        ],
        signals: ['before', 'after', 'by the time', 'already', 'never … before'],
        mistake: 'El past perfect necesita un segundo momento pasado como referencia: When I got home, she had left. No lo uses para una acción pasada aislada.',
        lessonId: 'b2-m2-l1'
      },
      {
        id: 'future-continuous',
        name: 'Future Continuous',
        nameEs: 'Futuro continuo (will be + -ing)',
        level: 'B1',
        formula: 'Sujeto + will be + verbo en -ing',
        use: 'Una acción que estará en progreso en un momento concreto del futuro.',
        uses: [
          'Acción en curso en un momento futuro: at this time tomorrow.',
          'Situaciones futuras que ocurrirán de forma esperada o natural.',
          'Preguntas corteses sobre los planes de alguien.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I'll be working · she will be studying" },
          { label: 'Negativa', pattern: "I won't be working · she will not be studying" },
          { label: 'Pregunta', pattern: 'Will + sujeto + be + -ing…? · Will you be using the car?' }
        ],
        examples: [
          ex("At this time tomorrow, I'll be flying to London.", 'Mañana a esta hora estaré volando a Londres.'),
          ex("Don't call at eight; we'll be having dinner.", 'No llames a las ocho; estaremos cenando.'),
          ex('Will you be using the car this afternoon?', '¿Vas a usar el coche esta tarde?')
        ],
        signals: ['at this time tomorrow', 'all day tomorrow', 'at 8 tonight'],
        mistake: 'No confundas will be + -ing con will + verbo base: I\'ll be working at ten describe una acción en curso; I\'ll work tomorrow indica una decisión o hecho.',
        lessonId: null
      },

      /* ------------------------------------------------------------------
         B2 · Intermedio alto
         ------------------------------------------------------------------ */
      {
        id: 'present-perfect-continuous',
        name: 'Present Perfect Continuous',
        nameEs: 'Pretérito perfecto continuo (have been + -ing)',
        level: 'B2',
        formula: 'Sujeto + have/has been + verbo en -ing',
        use: 'Una acción que empezó en el pasado y continúa, con foco en la duración.',
        uses: [
          'Acción que comenzó en el pasado y sigue ocurriendo ahora.',
          'Resultado reciente que explica el estado presente.',
          'Acciones repetidas que continúan hasta el momento actual.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I've been working · she has been learning" },
          { label: 'Negativa', pattern: "I haven't been working · she hasn't been learning" },
          { label: 'Pregunta', pattern: 'Have/Has + sujeto + been + -ing…? · How long have you been waiting?' }
        ],
        examples: [
          ex("I've been learning English for three years.", 'Llevo tres años aprendiendo inglés.'),
          ex("She's been working since eight o'clock.", 'Ella lleva trabajando desde las ocho.'),
          ex('Why are your eyes red? Have you been cutting onions?', '¿Por qué tienes los ojos rojos? ¿Has estado cortando cebolla?')
        ],
        signals: ['for', 'since', 'all day', 'how long', 'lately'],
        mistake: 'Con verbos de estado como know o belong no se usa la forma continua: I\'ve known her for years, no I\'ve been knowing her.',
        lessonId: 'b2-m3-l1'
      },
      {
        id: 'past-perfect-continuous',
        name: 'Past Perfect Continuous',
        nameEs: 'Pasado perfecto continuo (had been + -ing)',
        level: 'B2',
        formula: 'Sujeto + had been + verbo en -ing',
        use: 'Una acción que llevaba un tiempo en curso antes de otro momento pasado.',
        uses: [
          'Duración de una acción anterior a otro momento pasado.',
          'Explicar la causa de una situación pasada.',
          'Acciones repetidas que continuaron hasta un punto del pasado.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I had been waiting · she'd been working" },
          { label: 'Negativa', pattern: "I hadn't been waiting · she had not been working" },
          { label: 'Pregunta', pattern: 'Had + sujeto + been + -ing…? · How long had you been waiting?' }
        ],
        examples: [
          ex('The ground was wet because it had been raining all night.', 'El suelo estaba mojado porque había estado lloviendo toda la noche.'),
          ex('She had been studying for hours before the exam started.', 'Ella había estado estudiando durante horas antes de que empezara el examen.'),
          ex('How long had you been waiting when the bus arrived?', '¿Cuánto tiempo llevabas esperando cuando llegó el autobús?')
        ],
        signals: ['for', 'since', 'all day', 'before', 'by the time'],
        mistake: 'Si la acción se interrumpe o se completa en el momento pasado, usa past perfect simple: I had written three emails when the phone rang.',
        lessonId: 'b2-m3-l1'
      },
      {
        id: 'future-perfect',
        name: 'Future Perfect',
        nameEs: 'Futuro perfecto (will have + participio)',
        level: 'B2',
        formula: 'Sujeto + will have + participio pasado',
        use: 'Una acción que estará terminada antes de un momento concreto del futuro.',
        uses: [
          'Acciones completadas antes de una fecha o un plazo futuro.',
          'Logros o totales alcanzados antes de un momento dado.',
          'Predicciones sobre acciones que ya habrán terminado.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I'll have finished · she will have left" },
          { label: 'Negativa', pattern: "I won't have finished · she will not have left" },
          { label: 'Pregunta', pattern: 'Will + sujeto + have + participio…? · Will you have finished by Friday?' }
        ],
        examples: [
          ex('By Friday, we will have finished the project.', 'Para el viernes, habremos terminado el proyecto.'),
          ex("By the time you arrive, she'll have left.", 'Cuando tú llegues, ella ya se habrá ido.'),
          ex('How many countries will you have visited by next year?', '¿Cuántos países habrás visitado para el año que viene?')
        ],
        signals: ['by', 'by the time', 'before', 'by then', 'by next year'],
        mistake: 'Future perfect (will have done) indica que la acción ya estará terminada; future continuous (will be doing) indica que estará en progreso.',
        lessonId: null
      },

      /* ------------------------------------------------------------------
         C1 · Avanzado
         ------------------------------------------------------------------ */
      {
        id: 'future-perfect-continuous',
        name: 'Future Perfect Continuous',
        nameEs: 'Futuro perfecto continuo (will have been + -ing)',
        level: 'C1',
        formula: 'Sujeto + will have been + verbo en -ing',
        use: 'Duración de una acción que seguirá en curso hasta un punto concreto del futuro.',
        uses: [
          'Enfatizar cuánto tiempo habrá durado algo en un momento futuro.',
          'Acciones que continúan hasta un plazo: by… for…',
          'Proyecciones y estimaciones de largo plazo.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: "I'll have been working · she will have been studying" },
          { label: 'Negativa', pattern: "I won't have been working · she will not have been studying" },
          { label: 'Pregunta', pattern: 'Will + sujeto + have been + -ing…? · How long will you have been living there?' }
        ],
        examples: [
          ex('By July, I will have been working here for five years.', 'Para julio, llevaré cinco años trabajando aquí.'),
          ex("When you arrive, we'll have been waiting for two hours.", 'Cuando llegues, llevaremos dos horas esperando.'),
          ex('By 2030, she will have been living in Canada for a decade.', 'Para 2030, ella llevará una década viviendo en Canadá.')
        ],
        signals: ['by … for …', 'by the time … for …', 'by next summer'],
        mistake: 'La estructura es will have been + -ing. No uses will be been ni will been; el foco está en la duración, no solo en la finalización.',
        lessonId: null
      },
      {
        id: 'future-in-the-past',
        name: 'Future in the Past',
        nameEs: 'Futuro en el pasado (was going to / would)',
        level: 'C1',
        formula: 'Sujeto + was/were going to + verbo base · would + verbo base',
        use: 'Planes, intenciones o predicciones vistas desde un momento pasado.',
        uses: [
          'Intenciones o planes pasados que finalmente no ocurrieron.',
          'Predicciones hechas en el pasado sobre el futuro.',
          'Estilo indirecto: lo que alguien dijo que haría.'
        ],
        forms: [
          { label: 'Afirmativa', pattern: 'I was going to call · she would arrive' },
          { label: 'Negativa', pattern: "I wasn't going to call · she wouldn't arrive" },
          { label: 'Pregunta', pattern: 'Was/Were + sujeto + going to + verbo…? · Were they going to travel?' }
        ],
        examples: [
          ex('I was going to call you, but my phone died.', 'Iba a llamarte, pero se me apagó el móvil.'),
          ex('She said she would send the report the next day.', 'Dijo que enviaría el informe al día siguiente.'),
          ex('They were going to travel, but the flights were cancelled.', 'Iban a viajar, pero cancelaron los vuelos.')
        ],
        signals: ['was going to', 'were going to', 'would', 'the next day', 'at that time'],
        mistake: 'No es un futuro real: el verbo va en pasado (was/were going to, would). En estilo indirecto, will cambia a would.',
        lessonId: null
      },
      {
        id: 'perfect-modals',
        name: 'Perfect Modal Verbs',
        nameEs: 'Modales perfectos (must/might/could/should have + participio)',
        level: 'C1',
        formula: 'Modal + have + participio pasado',
        use: 'Deducciones, arrepentimiento, críticas y posibilidades sobre el pasado.',
        uses: [
          'Deducción sobre el pasado: must have, might have, can\'t have.',
          'Crítica o arrepentimiento: should (not) have + participio.',
          'Posibilidades pasadas que no se realizaron: could have + participio.'
        ],
        forms: [
          { label: 'Deducción', pattern: 'must have + participio · might/could have + participio · can\'t have + participio' },
          { label: 'Crítica / regret', pattern: "should (not) have + participio · shouldn't have said that" },
          { label: 'Posibilidad no realizada', pattern: 'could have + participio · could have won' }
        ],
        examples: [
          ex('She must have missed the train.', 'Debe de haber perdido el tren.'),
          ex('You should have told me earlier.', 'Deberías habérmelo dicho antes.'),
          ex('They could have won if they had practised more.', 'Podrían haber ganado si hubieran practicado más.')
        ],
        signals: ['must have', 'might have', 'could have', 'should have', "can't have"],
        mistake: 'Después de modal perfect siempre va el participio pasado: should have gone, no should have went. El modal no lleva -s ni to.',
        lessonId: 'c1-m2-l1'
      }
    ]
  };
})();

/* =========================================================================
   LoomEng · src/data/songs.js
   Guía «Canciones para aprender inglés» por nivel y estructura.
   Contenido estático: introducción crítica, criterios de selección,
   catálogo docente, trampas e interferencias, corpus, método de seis pasos
   y comparativa de herramientas. No incluye letras completas ni audio.
   ========================================================================= */

(() => {
  'use strict';

  window.LF_SONGS = {
    meta: {
      title: 'Canciones para aprender inglés',
      subtitle: 'Guía por nivel y estructura',
      updated: 'Diciembre de 2026',
      attribution: 'Los rangos MCER de los condicionales se atribuyen a esllaboratory.com y las etiquetas elementary/intermediate a eslprintables, tal como figuran en la selección de partida. En el resto de los casos, el nivel es orientativo: una misma canción puede servir en niveles distintos según el fragmento y la tarea.',
      countNote: 'Los recuentos de ejemplos y verbos provienen de la selección docente de partida y pueden variar según la versión, la edición de la letra o el criterio de análisis.',
      copyrightNote: 'LoomEng no reproduce letras completas ni aloja audio de las canciones. Los fragmentos citados son mínimos y tienen finalidad didáctica; escucha las canciones en fuentes legales y consulta la letra oficial.'
    },

    intro: {
      eyebrow: 'Música y gramática',
      lead: 'Una guía por nivel y estructura para escuchar con criterio, analizar la letra y convertir cada canción en práctica real.',
      paragraphs: [
        'Antes de memorizar versos, ten presente un matiz fundamental: la música comercial rara vez funciona como un manual de gramática escrita. Desde la lingüística de corpus, las letras pop constituyen un registro híbrido —escrito para ser cantado— que combina vocabulario de alta frecuencia con licencias poéticas, contracciones coloquiales, elipsis y giros dialectales. Por eso, hablar de «buena gramática» en una canción no significa perfección académica absoluta, sino elegir piezas con alta densidad de una estructura concreta y sintaxis principalmente estándar, sabiendo detectar sus excepciones.',
        'Además, la evidencia experimental disponible —centrada sobre todo en el aprendizaje léxico y de colocaciones más que en la gramática— sugiere que escuchar canciones de forma pasiva aporta ganancias limitadas y desiguales en el plano receptivo. Las canciones resultan mucho más eficaces cuando se aprovechan mediante escucha repetida, análisis explícito de la letra, contraste con el español y práctica activa.'
      ],
      promise: 'En esta guía encontrarás un catálogo organizado por estructura y nivel, las trampas gramaticales más frecuentes frente a las interferencias del español, lo que muestran los estudios de corpus sobre géneros musicales, un método de estudio de seis pasos y una comparativa de herramientas digitales actualizadas a 2025–2026.',
      ruleTitle: 'Regla de oro',
      ruleText: 'Una canción no sustituye la explicación gramatical: es un texto real para observar, contrastar y reutilizar. Si una forma se aparta del estándar, márcala como licencia poética o rasgo dialectal y no la practiques como modelo.'
    },

    criteriaTitle: 'Criterios de selección',
    criteriaIntro: 'En didáctica del inglés se recomienda elegir canciones atendiendo a cuatro factores. Antes de empezar, compruébalos en voz alta:',
    criteria: [
      {
        icon: '🎯',
        title: 'Estructura objetivo',
        text: '¿La canción repite la estructura que toca aprender varias veces y en contextos claros, no solo una vez de pasada?'
      },
      {
        icon: '🪜',
        title: 'Nivel del estudiante',
        text: '¿El vocabulario y la velocidad permiten comprender la mayor parte del fragmento con la letra delante? Los niveles son orientativos salvo las fuentes citadas.'
      },
      {
        icon: '🎧',
        title: 'Ritmo y claridad vocal',
        text: '¿Se distinguen terminaciones, palabras funcionales y contracciones? Si la mezcla o la velocidad lo impiden, empieza por un fragmento de 30–60 segundos.'
      },
      {
        icon: '🧭',
        title: 'Adecuación cultural',
        text: '¿El tema, el lenguaje y las referencias encajan con la edad y el contexto? Revisa siempre la letra completa antes de llevarla al aula o a menores.'
      }
    ],

    catalogTitle: 'Catálogo por estructura y nivel',
    catalogDescription: 'Selección principal por estructura gramatical y nivel. Filtra por nivel, elige una estructura o busca una canción, un artista o una palabra clave.',
    catalogEmpty: 'No hay selecciones que coincidan con esos filtros. Prueba con otro nivel, otra estructura o borra la búsqueda.',
    families: [
      { id: 'present', label: 'Presente' },
      { id: 'future', label: 'Futuro' },
      { id: 'past', label: 'Pasado y narración' },
      { id: 'perfect', label: 'Tiempos perfectos' },
      { id: 'conditionals', label: 'Condicionales' },
      { id: 'modals', label: 'Modales, pasiva y estilo indirecto' },
      { id: 'patterns', label: 'Patrones verbales' }
    ],
    catalog: [
      {
        id: 'present-simple-colors',
        family: 'present',
        levelLabel: 'A1–A2',
        levels: ['A1', 'A2'],
        structure: 'Presente simple, colores y adjetivos',
        songs: [
          { title: 'What a Wonderful World', artist: 'Louis Armstrong' }
        ],
        note: 'Clásico de nivel básico para presente simple, colores y adjetivos.'
      },
      {
        id: 'present-simple-pronouns',
        family: 'present',
        levelLabel: 'A1–A2',
        levels: ['A1', 'A2'],
        structure: 'Presente simple y pronombres',
        songs: [
          { title: 'Hello, Goodbye', artist: 'The Beatles', focus: 'presente simple' },
          { title: 'And I Love Her', artist: 'The Beatles', focus: 'pronombres personales y de objeto' }
        ],
        note: 'Hello, Goodbye practica presente simple; And I Love Her, pronombres personales y de objeto.'
      },
      {
        id: 'verb-to-be-fireball',
        family: 'present',
        levelLabel: 'A1–A2',
        levels: ['A1', 'A2'],
        structure: 'Verbo to be (didáctica)',
        songs: [
          { title: 'Fireball', artist: 'Alan Smith Robertson', tag: 'ESL' }
        ],
        note: 'Canción EDM creada específicamente para ESL con 22 usos distintos de to be en presente.'
      },
      {
        id: 'present-simple-adjectives-adverbs',
        family: 'present',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Presente simple, adjetivos y adverbios',
        songs: [
          { title: 'Englishman in New York', artist: 'Sting', focus: 'presente simple' },
          { title: 'The Logical Song', artist: 'Supertramp', focus: 'adjetivos y adverbios' },
          { title: 'Hand in My Pocket', artist: 'Alanis Morissette', focus: 'adjetivos' }
        ],
        note: 'Útiles para presente simple (Englishman in New York), adjetivos y adverbios (The Logical Song) y adjetivos (Hand in My Pocket).'
      },
      {
        id: 'present-continuous-toms-diner',
        family: 'present',
        levelLabel: 'A1–B1',
        levels: ['A1', 'A2', 'B1'],
        structure: 'Presente continuo',
        songs: [
          { title: 'Tom’s Diner', artist: 'Suzanne Vega' }
        ],
        note: 'Referencia clásica de presente continuo; abre con «I am sitting in the morning at the diner».'
      },
      {
        id: 'present-continuous-variants',
        family: 'present',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Presente continuo (variantes)',
        songs: [
          { title: 'Lemon Tree', artist: 'Fools Garden' },
          { title: 'I’m Only Sleeping', artist: 'The Beatles' },
          { title: 'Don’t Speak', artist: 'No Doubt' }
        ],
        note: 'Reúnen acciones en curso en contextos cotidianos (Lemon Tree abre con «I’m sitting here in the boring room»).'
      },
      {
        id: 'future-will-time-clauses',
        family: 'future',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Futuro con will y cláusulas temporales',
        songs: [
          { title: 'All My Loving', artist: 'The Beatles', focus: 'will' },
          { title: 'When I’m 64', artist: 'The Beatles', focus: 'cláusulas temporales de futuro' },
          { title: 'I’ll Be There for You', artist: 'The Rembrandts', focus: 'will' }
        ],
        note: 'All My Loving e I’ll Be There for You practican will; When I’m 64 trabaja cláusulas temporales de futuro (future time clauses).'
      },
      {
        id: 'future-going-to',
        family: 'future',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Futuro con be going to',
        songs: [
          { title: 'Next Year Baby', artist: 'Jamie Cullum', focus: '10 ejemplos de going to' },
          { title: 'We’re Going to Be Friends', artist: 'Jack Johnson' }
        ],
        note: 'Next Year Baby ofrece 10 ejemplos de going to aplicados a propósitos de Año Nuevo.'
      },
      {
        id: 'future-gonna',
        family: 'future',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Futuro coloquial (gonna)',
        songs: [
          { title: 'Never Gonna Give You Up', artist: 'Rick Astley', focus: '7 ejemplos de gonna' },
          { title: 'So What', artist: 'P!nk', focus: '7 ejemplos de gonna' }
        ],
        note: '7 ejemplos de gonna (= going to) en cada tema; útiles para comprender el habla rápida, no para escribir formalmente.'
      },
      {
        id: 'past-simple-irregular',
        family: 'past',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Pasado simple (verbos irregulares)',
        songs: [
          { title: 'A Day in the Life', artist: 'The Beatles', focus: '14 verbos irregulares' },
          { title: 'So Long, London', artist: 'Taylor Swift (2024)', focus: '20 verbos en pasado simple; 12 irregulares' }
        ],
        note: '14 verbos irregulares en A Day in the Life y 20 verbos en pasado simple (12 irregulares) en So Long, London.'
      },
      {
        id: 'past-simple-review',
        family: 'past',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        structure: 'Pasado simple y repaso verbal',
        songs: [
          { title: 'Sk8er Boi', artist: 'Avril Lavigne', focus: 'contraste pasado / presente' },
          { title: 'I Will Survive', artist: 'Gloria Gaynor', focus: 'pasado, will y tercer condicional en listas docentes' }
        ],
        note: 'Sk8er Boi contrasta pasado y presente simple; I Will Survive se emplea para repasar pasado simple, futuro con will y, en listas docentes, tercer condicional.'
      },
      {
        id: 'zero-conditional',
        family: 'conditionals',
        levelLabel: 'A2–B1',
        levels: ['A2', 'B1'],
        levelSource: 'esllaboratory.com',
        structure: 'Condicional cero',
        songs: [
          { title: 'Rain', artist: 'The Beatles', focus: 'if + presente, presente' },
          { title: 'If You Love Somebody Set Them Free', artist: 'Sting', focus: 'resultado en imperativo' },
          { title: 'Everytime', artist: 'Britney Spears', focus: 'every time en vez de if' }
        ],
        note: 'Rain muestra if + presente, presente; Sting ilustra el resultado en imperativo; Everytime usa every time en vez de if.'
      },
      {
        id: 'first-conditional',
        family: 'conditionals',
        levelLabel: 'A2–B1 / B2–C1',
        levels: ['A2', 'B1', 'B2', 'C1'],
        levelSource: 'esllaboratory.com',
        structure: 'Primer condicional',
        songs: [
          { title: 'Count on Me', artist: 'Bruno Mars', level: 'A2–B1', focus: '7 ejemplos distintos' },
          { title: 'Time After Time', artist: 'Cyndi Lauper' },
          { title: 'If You Don’t Know Me by Now', artist: 'Simply Red' },
          { title: 'I’m Your Man', artist: 'Leonard Cohen', level: 'B2–C1', focus: 'letra poética avanzada' },
          { title: 'Fix You', artist: 'Coldplay', level: 'A2–B1' },
          { title: 'If You Go Away', artist: 'Frank Sinatra' }
        ],
        note: 'Count on Me aporta 7 ejemplos distintos. Fix You (Coldplay, A2–B1) e If You Go Away (Sinatra) amplían el catálogo; Cohen combina un patrón simple con letra poética avanzada.'
      },
      {
        id: 'past-continuous-narrative',
        family: 'past',
        levelLabel: 'B1',
        levels: ['B1'],
        structure: 'Pasado continuo y tiempos narrativos',
        songs: [
          { title: 'Hotel California', artist: 'Eagles', focus: '29 verbos en 6 tiempos' },
          { title: 'Jealous Guy', artist: 'John Lennon' },
          { title: 'Last Friday Night', artist: 'Katy Perry', level: 'Elementary (eslprintables)' },
          { title: 'Don’t You Want Me', artist: 'The Human League', focus: 'phrasal verbs' },
          { title: 'Alien Superstar', artist: 'Alan Smith Robertson', tag: 'ESL', focus: '6 casos de pasado continuo y 6 de pasado perfecto' }
        ],
        note: 'Hotel California incluye 29 verbos en 6 tiempos (pasado simple y continuo); Last Friday Night es de nivel elemental y Don’t You Want Me suma phrasal verbs. Alien Superstar (Alan Smith Robertson, ESL) ofrece 6 casos de pasado continuo y 6 de pasado perfecto.'
      },
      {
        id: 'present-perfect-simple',
        family: 'perfect',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Presente perfecto simple',
        songs: [
          { title: 'I Still Haven’t Found What I’m Looking For', artist: 'U2', focus: '8 ejemplos' },
          { title: 'Glitter in the Air', artist: 'P!nk', focus: '9 ejemplos' },
          { title: 'Have You Ever?', artist: 'Brandy', focus: '8 preguntas Have you ever…?' },
          { title: 'We Are the Champions', artist: 'Queen', focus: 'modismos' }
        ],
        note: '8 ejemplos en U2 (también útil en contraste con pasado simple), 9 en P!nk y 8 preguntas Have you ever…? en Brandy. We Are the Champions (Queen) añade modismos.'
      },
      {
        id: 'present-perfect-continuous',
        family: 'perfect',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Presente perfecto continuo',
        songs: [
          { title: 'Since I’ve Been Loving You', artist: 'Led Zeppelin' },
          { title: 'Way Back into Love', artist: 'Hugh Grant y Haley Bennett' }
        ],
        note: 'Ambas están clasificadas en repertorios docentes para practicar el presente perfecto continuo.'
      },
      {
        id: 'used-to-articles-past-modals',
        family: 'modals',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Used to, artículos y modales en pasado',
        songs: [
          { title: 'This Used to Be My Playground', artist: 'Madonna', focus: 'used to' },
          { title: 'I Should Have Known Better', artist: 'The Beatles', focus: 'should have' },
          { title: 'It Must Have Been Love', artist: 'Roxette', focus: 'deducción pasada: must have' },
          { title: 'Leaving New York', artist: 'R.E.M.', focus: 'might have' },
          { title: 'Heal the Pain', artist: 'George Michael', focus: 'artículos' },
          { title: 'Angel of Harlem', artist: 'U2', focus: 'artículos' }
        ],
        note: 'Cubren hábitos pasados (used to), should have, deducción pasada (must have) y might have. Para artículos se recomiendan Heal the Pain (George Michael) y Angel of Harlem (U2).'
      },
      {
        id: 'passive-voice',
        family: 'modals',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Voz pasiva (presente, pasado y futuro)',
        songs: [
          { title: 'Sweet Dreams (Are Made of This)', artist: 'Eurythmics', focus: 'pasiva en presente' },
          { title: 'Rome Wasn’t Built in a Day', artist: 'Morcheeba', focus: 'pasiva en pasado' },
          { title: 'She Will Be Loved', artist: 'Maroon 5', level: 'Intermediate (eslprintables)', focus: 'pasiva en futuro con will' }
        ],
        note: 'Ejemplifican respectivamente pasiva en presente, en pasado y en futuro con will (nivel intermedio para She Will Be Loved).'
      },
      {
        id: 'second-conditional',
        family: 'conditionals',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        levelSource: 'esllaboratory.com',
        structure: 'Segundo condicional',
        songs: [
          { title: 'If I Were a Boy', artist: 'Beyoncé', focus: 'subjuntivo were' },
          { title: 'If You Were a Sailboat', artist: 'Katie Melua', focus: 'subjuntivo were' },
          { title: 'Tears in Heaven', artist: 'Eric Clapton' },
          { title: 'If I Had $1,000,000', artist: 'Barenaked Ladies', focus: '14 ejemplos del segundo condicional' }
        ],
        note: 'Beyoncé y Melua (B1–B2) modelan el subjuntivo estándar were; Barenaked Ladies incluye 14 ejemplos del segundo condicional.'
      },
      {
        id: 'reported-speech',
        family: 'modals',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Estilo indirecto (reported speech)',
        songs: [
          { title: 'Norwegian Wood', artist: 'The Beatles' },
          { title: 'Somebody That I Used to Know', artist: 'Gotye' },
          { title: 'She Has No Time', artist: 'Keane' }
        ],
        note: 'Contrastan discurso directo e indirecto con said, told, asked; Keane muestra una excepción en presente simple omitiendo that.'
      },
      {
        id: 'phrasal-verbs-verb-patterns',
        family: 'patterns',
        levelLabel: 'B1–B2',
        levels: ['B1', 'B2'],
        structure: 'Phrasal verbs, gerundios e infinitivos',
        songs: [
          { title: 'Hang On', artist: 'Smash Mouth', focus: '14 phrasal verbs' },
          { title: 'Rehab', artist: 'Amy Winehouse', focus: 'patrones verbales' },
          { title: 'Stop Crying Your Heart Out', artist: 'Oasis', focus: 'patrones verbales; cryin’ sin -g final' },
          { title: 'I Want to Break Free', artist: 'Queen', focus: 'patrones verbales' }
        ],
        note: 'Hang On reúne 14 phrasal verbs. Las tres últimas sirven en ejercicios de patrones verbales (infinitivo con to, infinitivo sin to tras make y gerundio; Oasis canta cryin’ sin -g final).'
      },
      {
        id: 'third-mixed-conditional',
        family: 'conditionals',
        levelLabel: 'B2–C1',
        levels: ['B2', 'C1'],
        levelSource: 'esllaboratory.com',
        structure: 'Tercer condicional y condicional mixto',
        songs: [
          { title: 'If It Hadn’t Been for Love', artist: 'The SteelDrivers / Adele', focus: '9 ejemplos del tercer condicional' },
          { title: 'She Might Have Been a Nice Girl', artist: 'The Guess Who', focus: 'might have' },
          { title: 'White Flag', artist: 'Dido', focus: 'condicionales mixtos' }
        ],
        note: 'Adele/SteelDrivers concentra 9 ejemplos del 3.º (ver advertencia temática y sobre woulda). The Guess Who practica might have; Dido trabaja condicionales mixtos.',
        warning: 'Revisa la letra completa antes de trabajarla con menores: el tema y el tono pueden no ser adecuados. La canción usa la reducción coloquial woulda (= would have); no la escribas en exámenes ni en textos formales.'
      }
    ],

    trapsTitle: 'Trampas gramaticales frecuentes',
    trapsDescription: 'Lo que suena bien en una canción no siempre sirve como modelo de examen. Estas son las trampas más habituales y su contraste con el español.',
    traps: [
      {
        id: 'contractions',
        title: 'Contracciones, elisiones y ain’t',
        inSong: 'gonna · wanna · gotta · ain’t · woulda · cryin’',
        standard: 'going to · want to · have got to / have to · am/is/are/has/have not · would have · crying',
        note: 'Son formas del habla relajada o de un dialecto. Útiles para entender listening; en escritura formal usa la forma completa. Ain’t es no estándar: no la uses como «am not» universal en exámenes.'
      },
      {
        id: 'conditionals',
        title: 'Condicionales: were, had y woulda',
        inSong: 'If I were a boy · If it hadn’t been for… · woulda · if I would have…',
        standard: 'If I were… · If it hadn’t been for…, I would have… · If I had known, I would have…',
        note: 'Woulda = would have (reducción oral); «would of» es una grafía incorrecta. En el condicional estándar la prótasis no lleva would: If I had known…, no If I would have known… Además, el estándar cuidado pide were en hipótesis irreales (If I were…), aunque was se oiga en habla informal.'
      },
      {
        id: 'double-negation',
        title: 'Doble negación',
        inSong: 'I can’t get no… (estribillos)',
        standard: 'I can’t get any… / I can’t get a…',
        note: 'En inglés estándar no se acumulan dos negaciones con el mismo verbo. El español usa «no… nada / nunca / nadie» de forma natural; al pasar al inglés, traduce con any, ever, anybody o una sola forma negativa.'
      },
      {
        id: 'questions-ellipsis',
        title: 'Preguntas sin inversión y elipsis',
        inSong: 'You don’t know? · Why you…? · sujeto o auxiliar omitido por ritmo',
        standard: 'Don’t you know? · Why do you…? · auxiliar + sujeto + verbo principal',
        note: 'En canciones se eliden sujeto o auxiliar para encajar en el compás. El español también omite el sujeto y no invierte el verbo, así que conviene revisar la estructura completa antes de dar una pregunta por buena.'
      },
      {
        id: 'used-to',
        title: 'Used to, be used to y used for',
        inSong: 'This used to be my playground…',
        standard: 'used to + infinitivo (hábito pasado) · be used to + -ing (estar acostumbrado) · be used to + infinitivo (servir para)',
        note: '«Used to» no significa «usado para». Contrasta: I used to play (solía jugar), I’m used to playing (estoy acostumbrado a jugar) y This tool is used to cut (esta herramienta se usa para cortar).'
      },
      {
        id: 'perfect-vs-past',
        title: 'Presente perfecto frente a pasado simple',
        inSong: 'I still haven’t found… · I saw… / I’ve seen…',
        standard: 'I haven’t found it yet. · I saw him yesterday.',
        note: 'El pretérito perfecto español («he visto») no siempre equivale al present perfect inglés. Con un momento terminado (yesterday, last night, in 2024) o un hecho cerrado, usa pasado simple. El present perfect conecta pasado y presente o deja el tiempo abierto (yet, already, ever, since, for).'
      },
      {
        id: 'verb-patterns',
        title: 'Gerundio, infinitivo y causativos',
        inSong: 'Stop crying… · I want to break free… · make you cry',
        standard: 'stop + -ing · want + to + infinitivo · make/let + objeto + infinitivo sin to',
        note: 'El español usa el infinitivo en muchos de estos casos («dejar de llorar», «quiero romper», «hacerte llorar»). En inglés el patrón depende del primer verbo: enjoy/stop/finish + -ing; want/decide/hope + to; make/let + bare infinitive. Oasis canta cryin’ sin -g final: es pronunciación, no otra forma verbal.'
      },
      {
        id: 'prepositions',
        title: 'Preposiciones que no se traducen literalmente',
        inSong: 'listen to… · wait for… · good at… · depend on…',
        standard: 'listen to music · wait for someone · good at something · married to someone',
        note: 'El español dice «escuchar algo», «esperar a alguien», «bueno en algo», «casado con alguien». Aprende el bloque completo (verbo o adjetivo + preposición) como una unidad; la canción ayuda a fijar el ritmo del chunk.'
      },
      {
        id: 'articles-tense',
        title: 'Artículos, plurales y expresiones con tener',
        inSong: 'sustantivos generales con the · people con verbo en singular · I have… years',
        standard: 'Life is beautiful. · People are… · I’m 20 years old.',
        note: 'En inglés los sustantivos generales suelen ir sin artículo («Life is…», no «The life is…»), people lleva verbo en plural y la edad se expresa con be («I’m 20»), no con have. El español interfiere con «la vida», «la gente es» y «tengo 20 años».'
      },
      {
        id: 'poetic-order',
        title: 'Orden poético e inversión',
        inSong: 'inversiones, vocativos y frases partidas entre versos',
        standard: 'sujeto + verbo + complementos (orden no marcado)',
        note: 'La letra puede adelantar un complemento, posponer el sujeto o partir una oración para rimar. No es un error si funciona en el verso, pero no lo copies en prosa o en un examen sin una razón expresiva. Comprueba si puedes decir la misma idea en orden estándar.'
      }
    ],

    corpus: {
      title: 'Lo que muestran los estudios de corpus',
      intro: 'Los estudios de corpus sobre letras de canciones describen tendencias, no reglas fijas. El retrato es más matizado que «las canciones son mal inglés» o «las canciones lo enseñan todo».',
      findings: [
        {
          icon: '🎼',
          title: 'Registro híbrido',
          text: 'La letra pop se escribe para ser cantada: toma vocabulario frecuente y rasgos del habla, pero se organiza con rima, compás y repetición. No es conversación espontánea ni prosa académica.'
        },
        {
          icon: '🔁',
          title: 'Alta frecuencia y repetición',
          text: 'Predominan las palabras frecuentes, las fórmulas y los estribillos que repiten estructuras. Eso favorece la memorización de chunks, pero reduce la variedad léxica y sintáctica si solo escuchas un género.'
        },
        {
          icon: '🎯',
          title: 'Sintaxis al servicio del ritmo',
          text: 'La rima y el compás explican inversiones, elipsis, contracciones y cambios de orden. Algunos son estándar en registro informal; otros son licencias poéticas o rasgos dialectales.'
        },
        {
          icon: '🗣️',
          title: 'Rasgos del habla real',
          text: 'Los corpus encuentran contracciones, formas reducidas, vocativos, imperativos y marcadores informales. Son excelentes para entrenar oído y reconocer registro; no todos sirven como modelo de escritura.'
        },
        {
          icon: '🧪',
          title: 'Evidencia de aprendizaje desigual',
          text: 'La investigación experimental se ha centrado más en vocabulario y colocaciones que en gramática. Escuchar de forma pasiva produce ganancias limitadas y variables; el beneficio crece con repetición, análisis explícito, contraste con la lengua materna y práctica activa.'
        }
      ],
      genresTitle: 'Tendencias por género o formato',
      genres: [
        {
          name: 'Pop comercial y baladas',
          traits: 'Vocabulario frecuente, estribillos repetitivos, presente y segunda persona; a veces sintaxis forzada por la rima.',
          use: 'A1–B1 para vocabulario, chunks y estructuras básicas.',
          caution: 'La repetición puede dar una falsa sensación de dominio; revisa las excepciones.'
        },
        {
          name: 'Rock, folk, country y blues',
          traits: 'Narración en pasado, contracciones y elisión; country y blues muestran rasgos dialectales (ain’t, doble negación, formas reducidas).',
          use: 'A2–B2 para narrar, entrenar connected speech y estudiar variación.',
          caution: 'El dialecto no es un error, pero no debe imitarse en exámenes ni en escritura formal.'
        },
        {
          name: 'Hip-hop y rap',
          traits: 'Mayor densidad léxica, juegos de palabras y velocidad alta; presencia habitual de rasgos del inglés afroamericano (AAVE) y slang.',
          use: 'B1 o superior con transcripción y fragmentos cortos; útil para ritmo, estrés y vocabulario.',
          caution: 'Poco accesible en A1–A2 sin apoyo; evita imitar rasgos culturalmente marcados sin contexto.'
        },
        {
          name: 'Cantautor, soul y acústico',
          traits: 'Voz al frente, frases más completas y léxico emocional; aparecen condicionales, perfectos y modales.',
          use: 'A2–C1 según la canción; buena base para análisis de letra y contraste de tiempos.',
          caution: 'Metáforas y elipsis frecuentes; el nivel léxico puede ser alto aunque la estructura sea sencilla.'
        },
        {
          name: 'Musicales, cine y canciones ESL',
          traits: 'Dicción clara y estructuras repetidas deliberadamente; algunas piezas se componen para enseñar un punto concreto.',
          use: 'A1–B1 para introducir o consolidar una forma con poca carga léxica.',
          caution: 'Pueden sonar artificiales o anticuadas; contrástalas después con habla y música no didáctica.'
        }
      ],
      note: 'Síntesis cualitativa y orientativa: los resultados varían según el corpus, el género y el artista. No hay un género «gramaticalmente perfecto»; hay usos más o menos estándar y más o menos útiles para cada objetivo.'
    },

    method: {
      title: 'Método de estudio en seis pasos',
      intro: 'Una sesión de 15–20 minutos. Una canción, una estructura objetivo y un fragmento corto suelen bastar; mejor poco material bien trabajado que una lista entera.',
      steps: [
        {
          n: 1,
          title: 'Elige y acota',
          time: '3 min',
          text: 'Selecciona una canción y una sola estructura. Empieza por un fragmento de 30–60 segundos (verso, estrofa o estribillo) y revisa antes el contenido y el lenguaje.',
          action: 'Escribe tu objetivo: «Voy a observar [estructura] en [canción]».'
        },
        {
          n: 2,
          title: 'Escucha sin leer',
          time: '2–3 min',
          text: 'Escucha el fragmento una o dos veces sin mirar la letra. No pares en cada palabra: busca la idea general, el estado de ánimo y las palabras que reconoces.',
          action: 'Anota tres cosas que hayas entendido y una duda.'
        },
        {
          n: 3,
          title: 'Lee y caza la estructura',
          time: '4 min',
          text: 'Con la letra oficial delante, marca la forma objetivo y cuenta sus apariciones. Separa lo que sigue la norma de lo que es contracción, elipsis, dialecto o licencia poética.',
          action: 'Subraya la estructura con un color y las excepciones con otro; anota qué hace cada excepción.'
        },
        {
          n: 4,
          title: 'Contrasta con el español y transforma',
          time: '3 min',
          text: 'Traduce el sentido, no palabra por palabra, y pregunta qué cambia: tiempo, aspecto, orden, artículo o preposición. Después transforma las frases: afirmativa → negativa → pregunta, otro sujeto, otro tiempo.',
          action: 'Escribe dos transformaciones propias y compáralas con el patrón estándar.'
        },
        {
          n: 5,
          title: 'Escucha, repite y haz shadowing',
          time: '3–4 min',
          text: 'Vuelve al audio: lee a la vez, pausa y repite, y después imita el ritmo y la entonación sin leer. Si puedes, baja a 0.75x y fíjate en terminaciones y grupos fónicos.',
          action: 'Repite tres veces seguidas un verso corto; grábalo si quieres comparar.'
        },
        {
          n: 6,
          title: 'Produce, revisa y espacia',
          time: '2–3 min',
          text: 'Usa la estructura para escribir tres o cinco frases sobre tu vida o tu opinión. Dilas en voz alta y repásalas a las 24–48 horas y a la semana. Guarda los chunks útiles en tarjetas.',
          action: 'Añade tus frases nuevas al cuaderno o a las tarjetas de repaso de LoomEng.'
        }
      ],
      note: 'Para A1–A2, haz el paso 2 más breve y pasa pronto a leer la letra; prioriza fragmentos de 20–30 segundos y una sola estructura por sesión.'
    },

    tools: {
      title: 'Herramientas digitales: panorama 2025–2026',
      intro: 'Ninguna herramienta sustituye el análisis y la producción. Esta comparativa es orientativa: las funciones, los catálogos y los planes cambian con frecuencia; comprueba disponibilidad y precio antes de registrarte o pagar.',
      rows: [
        {
          name: 'LyricsTraining',
          url: 'https://lyricstraining.com/',
          bestFor: 'Rellenar huecos y modo karaoke con vídeos musicales.',
          fit: 'Paso 5 · Escucha repetida y reconocimiento de palabras',
          limit: 'Gratuita con límites y anuncios; catálogo aportado por usuarios; no explica gramática.'
        },
        {
          name: 'YouTube',
          url: 'https://www.youtube.com/',
          bestFor: 'Reproducir la canción, activar subtítulos y usar velocidad o bucle.',
          fit: 'Pasos 2 y 5 · Escucha global y shadowing',
          limit: 'Gratuito con anuncios; los subtítulos automáticos suelen fallar con canciones; prioriza vídeos oficiales o con letra fiable.'
        },
        {
          name: 'Spotify',
          url: 'https://www.spotify.com/',
          bestFor: 'Escuchar música y ver la letra sincronizada donde esté disponible.',
          fit: 'Pasos 2 y 5 · Escucha y seguimiento de la letra',
          limit: 'Gratuito con anuncios; letras y funciones varían según país, dispositivo y plan; para analizar, contrasta con una letra oficial.'
        },
        {
          name: 'Musixmatch',
          url: 'https://www.musixmatch.com/',
          bestFor: 'Letras sincronizadas y traducciones en algunos temas.',
          fit: 'Pasos 3 y 4 · Lectura, contraste y traducción de sentido',
          limit: 'Gratuito con anuncios y funciones de pago; traducciones y disponibilidad variables por región y canción.'
        },
        {
          name: 'YouGlish',
          url: 'https://youglish.com/',
          bestFor: 'Escuchar una palabra o un chunk en vídeos reales, con velocidad ajustable.',
          fit: 'Pasos 4 y 5 · Pronunciación y colocaciones',
          limit: 'Gratuito; corpus de vídeos, no de canciones; útil para comparar la pronunciación real con la del aula.'
        },
        {
          name: 'Language Reactor',
          url: 'https://www.languagereactor.com/',
          bestFor: 'Subtítulos dobles, repetición y control de velocidad en vídeos compatibles.',
          fit: 'Pasos 2, 3 y 5 · Comprensión y shadowing con vídeo',
          limit: 'Extensión de navegador con plan gratuito y funciones de pago; depende de que el vídeo tenga subtítulos fiables.'
        },
        {
          name: 'Anki',
          url: 'https://apps.ankiweb.net/',
          bestFor: 'Repetición espaciada de vocabulario y chunks extraídos de canciones.',
          fit: 'Paso 6 · Revisión a largo plazo',
          limit: 'Escritorio y AnkiDroid gratuitos; AnkiMobile es de pago; requiere que tú crees o adaptes las tarjetas.'
        },
        {
          name: 'LoomEng (esta app)',
          url: '#/flashcards',
          internal: true,
          bestFor: 'Guardar vocabulario de las lecciones y repasarlo con tarjetas; consultar tiempos, verbos y esta guía.',
          fit: 'Pasos 3, 4 y 6 · Gramática y repaso',
          limit: 'No reproduce canciones ni aloja letras completas; no guarda análisis de letras.'
        }
      ],
      note: 'Elige una herramienta para escuchar y una para repasar; no hace falta instalar todas. Si ya usas LoomEng para vocabulario, empieza por YouTube o LyricsTraining para el audio.'
    },

    notesTitle: 'Fuentes, atribuciones y límites'
  };
})();

/* =========================================================================
   LoomEng · src/data/resources.js
   Directorio curado de referencias gratuitas para ampliar el inglés:
   cursos oficiales, gramática, verbos, listening, escritura y redes.
   Los enlaces externos se abren en una pestaña nueva.
   ========================================================================= */

(() => {
  'use strict';

  window.LF_RESOURCES = {
    meta: {
      title: 'Recursos gratuitos',
      updated: 'Diciembre 2026',
      note: 'Enlaces revisados en diciembre de 2026. Algunos servicios piden una cuenta gratuita para guardar progreso; el contenido principal es de acceso libre.'
    },
    groups: [
      {
        id: 'oficiales',
        title: 'Cursos y explicaciones oficiales',
        icon: '🏛️',
        description: 'Instituciones y editoriales con materiales gratuitos y fiables para escuchar inglés real.',
        items: [
          {
            id: 'bbc-learning-english',
            name: 'BBC Learning English',
            url: 'https://www.bbc.co.uk/learningenglish/',
            description: 'Cursos, vídeos, podcasts y explicaciones de gramática y pronunciación con inglés real. Empieza por su sección Grammar o elige un nivel.',
            level: 'A1–C1',
            tags: ['Curso', 'Vídeo', 'Audio'],
            note: 'Gratuito · Sin registro para la mayoría de contenidos'
          },
          {
            id: 'british-council-learnenglish',
            name: 'British Council · LearnEnglish',
            url: 'https://learnenglish.britishcouncil.org/',
            description: 'Plataforma oficial del British Council con gramática, vocabulario, listening y ejercicios interactivos organizados por nivel.',
            level: 'A1–C1',
            tags: ['Gramática', 'Listening', 'Ejercicios'],
            note: 'Gratuito · Cuenta opcional para guardar progreso'
          },
          {
            id: 'cambridge-grammar',
            name: 'Cambridge Dictionary · English Grammar Today',
            url: 'https://dictionary.cambridge.org/grammar/british-grammar/',
            description: 'Gramática de referencia basada en el Cambridge English Corpus: más de 500 temas con ejemplos reales de uso.',
            level: 'B1–C1',
            tags: ['Referencia', 'Gramática'],
            note: 'Gratuito'
          },
          {
            id: 'voa-learning-english',
            name: 'VOA Learning English',
            url: 'https://learningenglish.voanews.com/',
            description: 'Noticias y reportajes leídos a velocidad pausada, con transcripciones y vocabulario para ampliar tu comprensión.',
            level: 'A2–C1',
            tags: ['Listening', 'Noticias', 'Vocabulario'],
            note: 'Gratuito · Contenido de dominio público'
          }
        ]
      },
      {
        id: 'gramatica',
        title: 'Gramática y verbos',
        icon: '📐',
        description: 'Para comparar tiempos verbales, resolver dudas concretas y practicar verbos irregulares.',
        items: [
          {
            id: 'perfect-english-grammar',
            name: 'Perfect English Grammar',
            url: 'https://www.perfect-english-grammar.com/',
            description: 'Explicaciones claras de todos los tiempos verbales y ejercicios prácticos gratuitos, con listas de verbos irregulares.',
            level: 'A1–C1',
            tags: ['Tiempos', 'Ejercicios'],
            note: 'Gratuito'
          },
          {
            id: 'perfect-english-irregular',
            name: 'Perfect English Grammar · Irregular Verbs',
            url: 'https://www.perfect-english-grammar.com/irregular-verbs.html',
            description: 'Listas de verbos irregulares agrupadas por patrón y ejercicios para memorizarlas sin repetir tablas interminables.',
            level: 'A1–C1',
            tags: ['Verbos', 'Ejercicios'],
            note: 'Gratuito'
          },
          {
            id: 'woodward-english',
            name: 'Woodward English',
            url: 'https://www.woodwardenglish.com/',
            description: 'Lecciones visuales de gramática, vocabulario y verbos irregulares con explicaciones muy directas.',
            level: 'A1–B2',
            tags: ['Gramática', 'Visual'],
            note: 'Gratuito'
          },
          {
            id: 'test-english',
            name: 'Test-English',
            url: 'https://test-english.com/',
            description: 'Ejercicios de gramática, listening y reading organizados por nivel MCER, con corrección automática.',
            level: 'A1–C1',
            tags: ['Práctica', 'Exámenes'],
            note: 'Gratuito con opciones de pago'
          }
        ]
      },
      {
        id: 'practica',
        title: 'Escucha, pronunciación y escritura',
        icon: '🎧',
        description: 'Herramientas para pasar de entender la regla a usarla con oído y voz propias.',
        items: [
          {
            id: 'elllo',
            name: 'ELLLO',
            url: 'https://www.elllo.org/',
            description: 'Miles de grabaciones reales de hablantes de todo el mundo, clasificadas por nivel y con transcripciones.',
            level: 'A2–C1',
            tags: ['Listening', 'Acentos'],
            note: 'Gratuito'
          },
          {
            id: 'youglish',
            name: 'YouGlish',
            url: 'https://youglish.com/',
            description: 'Escucha cualquier palabra o expresión en miles de vídeos reales para practicar su pronunciación en contexto.',
            level: 'A2–C1',
            tags: ['Pronunciación', 'Vídeo'],
            note: 'Gratuito'
          },
          {
            id: 'esl-lab',
            name: "Randall's ESL Cyber Listening Lab",
            url: 'https://www.esl-lab.com/',
            description: 'Actividades de listening con preguntas de comprensión y guiones para distintos niveles.',
            level: 'A2–C1',
            tags: ['Listening', 'Comprensión'],
            note: 'Gratuito'
          },
          {
            id: 'write-and-improve',
            name: 'Write & Improve (Cambridge)',
            url: 'https://writeandimprove.com/',
            description: 'Envía textos breves y recibe comentarios automáticos para mejorar tu escritura en inglés.',
            level: 'A2–C1',
            tags: ['Escritura', 'Feedback'],
            note: 'Gratuito · Registro necesario'
          },
          {
            id: 'purdue-owl-esl',
            name: 'Purdue OWL · ESL',
            url: 'https://owl.purdue.edu/owl/english_as_a_second_language/index.html',
            description: 'Guías de escritura académica para estudiantes de inglés: estructura, citación y errores frecuentes.',
            level: 'B1–C1',
            tags: ['Escritura', 'Referencia'],
            note: 'Gratuito'
          }
        ]
      },
      {
        id: 'redes',
        title: 'Canales y redes gratuitas',
        icon: '📱',
        description: 'Píldoras cortas para repasar en el móvil o en YouTube sin perder el hilo.',
        items: [
          {
            id: 'bbc-youtube',
            name: 'BBC Learning English · YouTube',
            url: 'https://www.youtube.com/@bbclearningenglish',
            description: 'Vídeos cortos de gramática, vocabulario y pronunciación con subtítulos.',
            level: 'A1–C1',
            tags: ['YouTube', 'Vídeo'],
            note: 'Gratuito'
          },
          {
            id: 'bbc-instagram',
            name: 'BBC Learning English · Instagram',
            url: 'https://www.instagram.com/bbclearningenglish/',
            description: 'Publicaciones breves con expresiones, phrasal verbs y retos diarios.',
            level: 'A1–C1',
            tags: ['Instagram', 'Expresiones'],
            note: 'Gratuito'
          },
          {
            id: 'bbc-tiktok',
            name: 'BBC Learning English · TikTok',
            url: 'https://www.tiktok.com/@bbclearningenglish',
            description: 'Vídeos muy cortos para repasar pronunciación y expresiones del día a día.',
            level: 'A1–B2',
            tags: ['TikTok', 'Pronunciación'],
            note: 'Gratuito'
          },
          {
            id: 'woodward-youtube',
            name: 'Woodward English · YouTube',
            url: 'https://www.youtube.com/@woodwardenglish',
            description: 'Explicaciones visuales de gramática y vocabulario en vídeos cortos.',
            level: 'A1–B2',
            tags: ['YouTube', 'Gramática'],
            note: 'Gratuito'
          },
          {
            id: 'cambridge-youtube',
            name: 'Learn English with Cambridge · YouTube',
            url: 'https://www.youtube.com/@LearnEnglishwithCambridge',
            description: 'Consejos de profesores de Cambridge para mejorar gramática, pronunciación y expresión oral.',
            level: 'A1–C1',
            tags: ['YouTube', 'Consejos'],
            note: 'Gratuito'
          },
          {
            id: 'english-with-lucy-youtube',
            name: 'English with Lucy · YouTube',
            url: 'https://www.youtube.com/@EnglishwithLucy',
            description: 'Clases gratuitas de pronunciación, vocabulario y gramática con acento británico.',
            level: 'A2–C1',
            tags: ['YouTube', 'Pronunciación'],
            note: 'Gratuito'
          }
        ]
      }
    ],
    sources: [
      {
        name: 'Marco Común Europeo de Referencia (MCER)',
        note: 'Los niveles A1–C1 y la progresión de objetivos siguen la lógica del MCER.'
      },
      {
        name: 'Cambridge English Grammar Today',
        note: 'Contraste de estructuras verbales, usos y errores frecuentes.'
      },
      {
        name: 'British Council LearnEnglish y BBC Learning English',
        note: 'Referencia para secuenciar temas y buenas prácticas de práctica guiada.'
      },
      {
        name: 'Perfect English Grammar y Woodward English',
        note: 'Referencia para listas de verbos irregulares y señalizadores de tiempos.'
      }
    ]
  };
})();

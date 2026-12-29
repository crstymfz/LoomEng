# LoomEng · Inglés A1–C1

Aplicación web local y autocontenida para aprender inglés de **A1 a C1**, con lecciones breves, audio, práctica guiada, escritura y una guía de canciones para aprender por nivel y estructura. Está diseñada con accesibilidad cognitiva para personas con TDAH y autismo nivel 1: pasos pequeños, jerarquía clara, poco ruido visual y control total del ritmo.

No necesita instalación, cuenta, conexión a internet ni compilación. Todo el currículo y la lógica viven en este proyecto.

## Cómo usarla

1. Abre `index.html` con doble clic en tu navegador (funciona con `file://`).
2. O, si prefieres servirla en local:

   ```bash
   python -m http.server 8000
   ```

   y visita `http://localhost:8000/`.

La voz de práctica usa la API de síntesis de voz del navegador (`speechSynthesis`). El shadowing graba tu voz localmente con `getUserMedia` y `MediaRecorder` para que puedas escucharla y compararla con el modelo; el audio no sale del navegador. La primera vez el navegador pedirá permiso para usar el micrófono. Si no hay micrófono, se deniega el permiso o el navegador no permite grabar, incluye una comparación manual escribiendo lo que has dicho.

## Qué incluye

- **Ruta completa A1–C1**: 5 niveles, 20 módulos, 40 lecciones y 200 micro-pasos.
- **Cinco pasos por lección**:
  1. Regla y ejemplos
  2. Vocabulario clave
  3. Escucha y voz
  4. Práctica guiada
  5. Escritura corta
- **Cada lección** incluye al menos:
  - 6 ejemplos en inglés con traducción y audio.
  - 6 elementos de vocabulario con pronunciación aproximada y audio.
  - Frases de escucha y tarjetas de shadowing.
  - 6 ejercicios variados: opción múltiple, completar y construir oraciones.
  - Un reto de escritura con checklist, contador de palabras en vivo y texto modelo.
- **Práctica interactiva**: corrección inmediata, explicaciones, pistas, reintentos, opción de reiniciar y resumen final.
- **Escucha y voz**: velocidad 1.0x / 0.75x, selección de voz del sistema, audio por frase, grabación de shadowing con reproducción local y comparación manual como alternativa.
- **Progreso local**: pasos completados, lecciones completadas, racha diaria y estadísticas por nivel.
- **Vocabulario guardado**: guarda palabras o frases desde las lecciones y repásalas en tarjetas que giran; incluye siguiente/anterior, mezclar y eliminar.
- **Modo Enfoque**: oculta la barra lateral y los elementos secundarios para concentrarte en la lección.
- **Tema oscuro suave por defecto y tema claro blanco**: cambia con un botón y se recuerda en el navegador.
- **Copia de seguridad**: exporta e importa todo el progreso en JSON, o reinícialo sin perder el tema elegido.
- **Buscador instantáneo**: busca lecciones, tiempos, verbos, recursos, canciones y secciones desde la cabecera; incluye navegación con teclado.
- **Biblioteca de referencia**:
  - 15 tiempos gramaticales mapeados por nivel MCER.
  - 460 verbos esenciales A1–C1 con base, pasado, participio, gerundio, significado, ejemplo, audio y progreso de aprendizaje.
    - Incluye los 450 verbos de la lista «450 Verbos Esenciales en Inglés (A1 – C1)», repartidos por nivel MCER orientativo, más 10 verbos irregulares avanzados que ya estaban en la biblioteca (`arise`, `withdraw`, `forsake`, `mislead`, `offset`, `partake`, `strive`, `undergo`, `uphold`, `withstand`).
    - El buscador y los filtros de la página de verbos funcionan sobre los 460 verbos (por nivel, por texto en inglés o español y por pendientes).
  - 19 recursos gratuitos en 4 grupos y 4 fuentes de referencia.
  - **Canciones para aprender inglés** (`#/songs`): guía por nivel y estructura con 22 estructuras (selecciones) y 65 canciones (recuento por estructura y nivel: A1 4, A2 13, B1 18, B2 9, C1 2), 4 criterios de selección, 10 trampas gramaticales frente al español, 5 hallazgos de corpus, 5 tendencias por género o formato, método de estudio en 6 pasos y comparativa de 8 herramientas digitales actualizada a 2025–2026. Incluye filtros por nivel, estructura y texto, y búsqueda instantánea de canciones.
    - Los rangos MCER de los condicionales se atribuyen a `esllaboratory.com` y las etiquetas elementary/intermediate a `eslprintables`, tal como figuran en la selección de partida; el resto de niveles son orientativos.
    - No reproduce letras completas ni aloja audio: solo cita fragmentos mínimos con finalidad didáctica y enlaza fuentes legales de escucha.

## Mapa MCER

| Nivel | Módulos | Lecciones | Micro-pasos | Tiempos | Verbos |
| --- | ---: | ---: | ---: | ---: | ---: |
| A1 · Principiante | 4 | 8 | 40 | 2 | 55 |
| A2 · Elemental | 4 | 8 | 40 | 4 | 117 |
| B1 · Intermedio | 4 | 8 | 40 | 3 | 143 |
| B2 · Intermedio alto | 4 | 8 | 40 | 3 | 97 |
| C1 · Avanzado | 4 | 8 | 40 | 3 | 48 |
| **Total** | **20** | **40** | **200** | **15** | **460** |

La secuenciación sigue la lógica del Marco Común Europeo de Referencia (MCER): de presentaciones y rutinas cotidianas en A1 hasta estructuras formales y matices avanzados en C1.

La biblioteca de verbos cubre las 450 filas numeradas de la lista de referencia (incluidas las variantes con matiz entre paréntesis: `draw (out)`, `mean (to)`, `hope (for)`, `offer (help)` y `summarize (key points)`) y conserva 10 irregulares avanzados extra. El nivel de cada verbo es orientativo y se muestra con el filtro de nivel de la propia página.

## Sistema de diseño y accesibilidad

- Paleta base: azules `#0B1120`, `#162033`, `#3B82F6`, `#93C5FD`; morados `#7C3AED`, `#A78BFA`, `#EDE9FE`; amarillos `#F59E0B`, `#FACC15`, `#FEF3C7`.
- Modo oscuro suave por defecto y modo claro con fondo blanco real (`#FFFFFF`).
- Tokens CSS en `src/css/tokens.css`, bordes redondeados de 12px, interlineado base 1.65 y transiciones de 200 ms.
- **Sin subrayados**: los enlaces y botones se distinguen por color, peso y contraste, no por líneas bajo el texto.
- **Tipografía aireada**: espaciado positivo entre letras, más espacio entre líneas en títulos y párrafos, y marca **LoomEng** con separación clara entre nombre y subtítulo.
- **Marca**: símbolo de la L con destello sobre un cuadrado amarillo con acento ámbar. En la cabecera, el wordmark separa **Loom** (color de texto) y **Eng** (acento amarillo en oscuro y ámbar oscuro accesible en claro). El mismo símbolo se usa como favicon desde `src/assets/logo-mark.svg`.
- **Contraste auditado**: se revisaron más de 3000 nodos de texto por tema (incluyendo fondos con degradados) en las rutas principales; todos los textos visibles cumplen al menos 4.5:1.
- **Modo Enfoque**, enlace “Saltar al contenido principal”, estados accesibles (`aria-pressed`, `aria-current`, regiones en vivo) y respeto por `prefers-reduced-motion`.
- **Responsive**: probado a 320, 375 y 390 px sin desbordamiento horizontal; el panel de voz se adapta al ancho disponible.
- Sin desplazamientos automáticos bruscos ni animaciones innecesarias.

## Nombre y datos guardados

El sitio se llama **LoomEng** (marca gráfica con la L y su destello). El título, la marca, la meta descripción, los títulos de página, las exportaciones y el nombre del archivo exportado usan ese nombre.

- El progreso se guarda en `localStorage` bajo la clave `loomeng.v1`.
- Si existe progreso de la versión anterior (`linguaflow.v1`), se migra de forma transparente la primera vez.
- Exportación: `loomeng-progreso-YYYY-MM-DD.json`, con `"app": "LoomEng"`.
- La importación acepta exportaciones nuevas y antiguas: solo necesita el objeto `state`.

## Estructura del proyecto

```text
LoomEng/
├─ index.html                  Estructura de la app y orden de carga
├─ README.md
└─ src/
   ├─ assets/
   │  └─ logo-mark.svg         Símbolo L con destello (cabecera y favicon)
   ├─ css/
   │  ├─ tokens.css            Variables de color, tipografía y espaciado
   │  ├─ base.css              Reset, tipografía base y enlaces sin subrayado
   │  ├─ layout.css            Cabecera, marca, barra lateral y estructura
   │  ├─ components.css        Botones, tarjetas, píldoras, pasos y progreso
   │  ├─ lesson.css            Ejemplos, vocabulario, escucha, práctica y escritura
   │  ├─ features.css          Tarjetas, progreso y modo Enfoque
   │  ├─ reference.css         Tiempos, verbos, canciones, recursos y buscador
   │  └─ responsive.css        Adaptación móvil y movimiento reducido
   ├─ data/
   │  ├─ helpers.js            Utilidades para construir los datos
   │  ├─ levels/a1.js … c1.js  Currículo completo por nivel
   │  ├─ curriculum.js         Ensambla los 5 niveles
   │  ├─ tenses.js             15 tiempos gramaticales
   │  ├─ verbs.js              460 verbos esenciales A1–C1
   │  ├─ resources.js          19 recursos gratuitos y fuentes
   │  └─ songs.js              Guía de canciones: 22 selecciones y 65 canciones
   └─ js/
      └─ app.js                Navegación, estado, ejercicios, TTS, progreso y referencia
```

`index.html` carga los estilos y los scripts clásicos con `defer` en el orden necesario. No hay módulos ES, `fetch`, dependencias externas ni paso de compilación.

## Decisión de arquitectura: HTML, CSS y JavaScript vanilla

En lugar de migrar a Next.js y Tailwind, LoomEng se ha mantenido como una app vanilla de cero dependencias. La razón principal es el requisito de funcionar directamente desde `file://` y sin conexión: un proyecto Next.js necesita un servidor o un proceso de build y un export estático con rutas y recursos que pueden romperse al abrir el archivo local. Con scripts clásicos y rutas relativas, basta con abrir `index.html`; además el proyecto queda más ligero, fácil de auditar y de mantener en cualquier equipo sin instalar Node.

## Datos, contenido y recursos externos

El contenido de las lecciones y de las referencias gramaticales se ha redactado y organizado específicamente para LoomEng. Las fuentes de referencia consultadas para secuenciar temas y contrastar explicaciones son:

- Marco Común Europeo de Referencia (MCER) para los niveles A1–C1.
- Cambridge English Grammar Today para estructuras verbales, usos y errores frecuentes.
- British Council LearnEnglish y BBC Learning English para secuenciación y práctica guiada.
- Perfect English Grammar y Woodward English para listas de verbos irregulares y señalizadores de tiempos.
- Lista «450 Verbos Esenciales en Inglés (A1 – C1)» aportada para esta actualización: base de las formas verbales y significados de la biblioteca de verbos; los ejemplos y su distribución por nivel MCER se han redactado y revisado para LoomEng.
- Guía «Canciones en inglés con buena gramática para aprender: guía por nivel y estructura» aportada para esta actualización: base del catálogo, las trampas, la síntesis de corpus, el método y la comparativa de herramientas. Los rangos MCER de los condicionales se atribuyen a `esllaboratory.com` y las etiquetas elementary/intermediate a `eslprintables`; el resto de niveles son orientativos. Los recuentos provienen de la selección de partida y pueden variar según la versión o edición de la letra. La comparativa de herramientas es orientativa (revisada en diciembre de 2026), no incluye precios y debe comprobarse antes de registrarse o pagar.

La biblioteca de recursos enlaza 19 sitios y canales gratuitos (BBC Learning English, British Council, Cambridge Dictionary, VOA Learning English, Perfect English Grammar, Woodward English, Test-English, ELLLO, YouGlish, Randall's ESL Cyber Listening Lab, Write & Improve, Purdue OWL y canales de YouTube/redes). La guía de canciones enlaza además LyricsTraining, YouTube, Spotify, Musixmatch, YouGlish, Language Reactor y Anki. LoomEng no reproduce letras completas ni aloja audio de las canciones; los fragmentos citados son mínimos y tienen finalidad didáctica. Los enlaces externos se abren en pestañas nuevas y pueden cambiar de contenido, disponibilidad o planes con el tiempo; LoomEng no aloja ni copia sus materiales.

## Aviso de independencia

LoomEng es un proyecto independiente y gratuito. No está afiliado, patrocinado ni respaldado por BBC, British Council, Cambridge University Press & Assessment, VOA, Purdue University, Perfect English Grammar, Woodward English, LyricsTraining, Spotify, YouTube, Musixmatch, Anki ni el resto de sitios enlazados. Todas las marcas, canciones y contenidos externos pertenecen a sus respectivos titulares.

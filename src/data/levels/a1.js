/* =========================================================================
   LoomEng · src/data/levels/a1.js
   Nivel A1 · PRINCIPIANTE · Principiante
   ========================================================================= */

(() => {
  'use strict';

  const { ex, v, p, shadow, table, choice, fill, build, lesson } = window.LFData;
  window.CURRICULUM_LEVELS = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM_LEVELS.push(
      {
        id: "A1",
        label: "Principiante",
        tone: "blue",
        description: "Frases esenciales para presentarte, hablar de tu día y resolver situaciones cotidianas con seguridad.",
        goals: ["Presentarte", "Rutinas", "Números y familia", "Pedir y orientarte"],
        modules: [
          {
            id: "A1-M1",
            title: "Primeros pasos",
            icon: "👋",
            summary: "Saludos, presentaciones, países y nacionalidades con el verbo to be.",
            lessons: [
              lesson({
                id: "a1-m1-l1",
                title: "Hello! Saludos y presentaciones",
                subtitle: "Presentarte con el verbo to be y sus contracciones más naturales.",
                duration: "10 min",
                goals: ["Usar am, is, are", "Presentarte con I'm", "Preguntar How are you?"],
                rule: {
                  intro: "El verbo to be significa ser o estar. En inglés casi siempre necesitas un sujeto: I, you, he, she, it, we, they. La contracción hace que la frase suene natural.",
                  points: [
                    p("Una forma para cada sujeto", "I am · you are · he/she/it is · we/you/they are. No cambies la forma según el género del adjetivo."),
                    p("Contracciones naturales", "I'm, you're, he's, she's, it's, we're, they're. En conversación se usan muchísimo."),
                    p("Para presentarte", "Usa I'm + tu nombre y I'm from + país. Para preguntar: What's your name? Where are you from?")
                  ],
                  table: table(
                    ["Sujeto", "To be", "Contracción", "Ejemplo"],
                    [
                      ["I", "am", "I'm", "I'm Ana."],
                      ["You", "are", "you're", "You're my friend."],
                      ["He / She / It", "is", "he's / she's / it's", "She's Laura."],
                      ["We / They", "are", "we're / they're", "We're students."]
                    ]
                  ),
                  warning: "No traduzcas literalmente «tengo 25 años» como I have 25 years. La edad usa to be: I am 25 years old. Tampoco digas I am agree: la expresión correcta es I agree.",
                  examples: [
                    ex("Hello, I'm Ana.", "Hola, soy Ana."),
                    ex("Nice to meet you.", "Encantado/a de conocerte."),
                    ex("How are you?", "¿Cómo estás?"),
                    ex("I'm fine, thank you.", "Estoy bien, gracias."),
                    ex("This is my friend Tom.", "Este es mi amigo Tom."),
                    ex("We're from Spain.", "Somos de España.")
                  ]
                },
                vocab: [
                  v("hello", "/həˈləʊ/", "je-LÓU", "hola", "Hello, I'm Ana.", "Hola, soy Ana."),
                  v("good morning", "/ɡʊd ˈmɔːnɪŋ/", "gud MÓR-ning", "buenos días", "Good morning, class.", "Buenos días, clase."),
                  v("nice to meet you", "/naɪs tə miːt juː/", "náis tu MÍIT iu", "encantado/a de conocerte", "Nice to meet you, Tom.", "Encantada de conocerte, Tom."),
                  v("how are you?", "/haʊ ɑː juː/", "jáu ar iú", "¿cómo estás?", "How are you today?", "¿Cómo estás hoy?"),
                  v("I'm fine", "/aɪm faɪn/", "aim FÁIN", "estoy bien", "I'm fine, thank you.", "Estoy bien, gracias."),
                  v("goodbye", "/ɡʊdˈbaɪ/", "gud-BÁI", "adiós", "Goodbye, see you tomorrow.", "Adiós, hasta mañana.")
                ],
                listening: {
                  tip: "Escucha primero a velocidad 0.75x. Fíjate en cómo I'm se une a la palabra siguiente.",
                  phrases: [
                    ex("Hello, I'm Ana. Nice to meet you.", "Hola, soy Ana. Encantada de conocerte."),
                    ex("How are you today?", "¿Cómo estás hoy?"),
                    ex("I'm fine, thank you. And you?", "Estoy bien, gracias. ¿Y tú?"),
                    ex("This is my friend, Tom.", "Este es mi amigo, Tom."),
                    ex("We're from Spain.", "Somos de España.")
                  ],
                  shadow: [
                    shadow("Hello, I'm Ana. Nice to meet you.", "Hola, soy Ana. Encantada de conocerte.", "Une I'm con Ana y alarga la primera sílaba de Ana."),
                    shadow("I'm fine, thank you. And you?", "Estoy bien, gracias. ¿Y tú?", "Baja la entonación en thank you y súbela en And you?")
                  ]
                },
                exercises: [
                  choice("Ana ___ my sister.", ["is", "are", "am"], 0, "Con he, she o it usamos is. Ana equivale a she."),
                  fill("They ___ my classmates.", ["are", "'re"], "Con they usamos are. También puedes escribir they're como contracción.", "they + to be"),
                  choice("___ from Spain.", ["I'm", "I are", "Me is"], 0, "La forma correcta es I am o I'm. El sujeto I siempre lleva am."),
                  fill("I ___ 25 years old.", ["am", "'m"], "La edad se expresa con to be: I am 25 years old. No uses have.", "I + to be"),
                  build("Ordena la presentación: «Hola, soy Ana».", ["Hello,", "I'm", "Ana"], "Hello, I'm Ana. El saludo va primero y después la presentación.", ["are", "am"]),
                  build("Ordena la frase: «Ellos son mis amigos».", ["They", "are", "my", "friends"], "They are my friends. Con they usamos are y friends va en plural.", ["is", "we"])
                ],
                writing: {
                  prompt: "Preséntate en 3–5 oraciones. Incluye tu nombre, de dónde eres, tu edad y cómo estás hoy.",
                  minWords: 22,
                  checklist: ["Uso I am o I'm para presentarme", "Incluyo de dónde soy con I'm from…", "Escribo entre 3 y 5 oraciones completas"],
                  model: "Hello, I'm Carla. I'm from Spain. I'm 24 years old. I'm a student. I'm fine today, thank you. Nice to meet you!"
                }
              }),
              lesson({
                id: "a1-m1-l2",
                title: "Who are you? Países y nacionalidades",
                subtitle: "Preguntas con to be, negaciones y artículos a/an.",
                duration: "11 min",
                goals: ["Preguntar y responder con to be", "Usar a/an", "Hablar de países y nacionalidades"],
                rule: {
                  intro: "Para preguntar con to be cambiamos el orden: el verbo pasa delante del sujeto. Para negar añadimos not después del verbo.",
                  points: [
                    p("Preguntas: verbo + sujeto", "Are you a student? Is she from Italy? Are they teachers? La respuesta corta usa el mismo verbo: Yes, I am. No, she isn't."),
                    p("Negaciones", "I'm not · you aren't · he/she/it isn't · we/they aren't. En inglés hablado las contracciones son la norma."),
                    p("A o an", "Usa a antes de sonido consonántico (a student, a teacher) y an antes de sonido vocal (an engineer, an artist).")
                  ],
                  table: table(
                    ["Tipo", "Estructura", "Ejemplo"],
                    [
                      ["Afirmativa", "sujeto + to be + complemento", "She is Italian."],
                      ["Negativa", "sujeto + to be + not + complemento", "She isn't Spanish."],
                      ["Pregunta", "to be + sujeto + complemento?", "Is she Italian?"],
                      ["Respuesta corta", "Yes, sujeto + to be / No, sujeto + to be + n't", "Yes, she is. / No, she isn't."]
                    ]
                  ),
                  warning: "No confundas país y nacionalidad: I'm from Spain, but I'm Spanish. Tampoco digas I am Spain. Las nacionalidades en inglés se escriben con mayúscula.",
                  examples: [
                    ex("Where are you from?", "¿De dónde eres?"),
                    ex("I'm from Mexico.", "Soy de México."),
                    ex("She isn't Spanish; she's Italian.", "Ella no es española; es italiana."),
                    ex("Are you a student? Yes, I am.", "¿Eres estudiante? Sí."),
                    ex("He's an engineer.", "Él es ingeniero."),
                    ex("We're not from the UK.", "No somos del Reino Unido.")
                  ]
                },
                vocab: [
                  v("country", "/ˈkʌntri/", "KÁN-tri", "país", "Spain is a beautiful country.", "España es un país bonito."),
                  v("nationality", "/ˌnæʃəˈnæləti/", "na-sho-NÁ-lə-ti", "nacionalidad", "What's your nationality?", "¿Cuál es tu nacionalidad?"),
                  v("from", "/frɒm/", "from", "de / desde", "I'm from Peru.", "Soy de Perú."),
                  v("student", "/ˈstjuːdənt/", "STIÚ-dent", "estudiante", "She's a student.", "Ella es estudiante."),
                  v("teacher", "/ˈtiːtʃə/", "TÍI-cha", "profesor/a", "He's a teacher.", "Él es profesor."),
                  v("engineer", "/ˌendʒɪˈnɪə/", "en-yi-NÍR", "ingeniero/a", "I'm an engineer.", "Soy ingeniero.")
                ],
                listening: {
                  tip: "Las preguntas con to be suelen subir al final. Compara la entonación de una afirmación y de una pregunta.",
                  phrases: [
                    ex("Where are you from?", "¿De dónde eres?"),
                    ex("Are you a student?", "¿Eres estudiante?"),
                    ex("She's from Italy, but she isn't Italian.", "Ella es de Italia, pero no es italiana."),
                    ex("They're teachers.", "Ellos son profesores."),
                    ex("Is he an engineer?", "¿Es él ingeniero?")
                  ],
                  shadow: [
                    shadow("Where are you from?", "¿De dónde eres?", "Sube la entonación en from. Une where are como uér-ar."),
                    shadow("She isn't Spanish; she's Italian.", "Ella no es española; es italiana.", "Haz una pausa breve después de Spanish.")
                  ]
                },
                exercises: [
                  choice("___ you from Canada?", ["Are", "Is", "Am"], 0, "Con you usamos are. En preguntas, are va antes del sujeto."),
                  fill("She ___ a doctor. (negativa)", ["isn't", "is not"], "Para negar con she usamos isn't o is not.", "she + to be + not"),
                  choice("He's ___ engineer.", ["an", "a", "the"], 0, "Engineer empieza por sonido vocal, por eso usamos an."),
                  fill("They ___ from Brazil.", ["are", "'re"], "Con they usamos are. La contracción they're también es correcta.", "they + to be"),
                  build("Ordena la pregunta: «¿Eres estudiante?».", ["Are", "you", "a", "student"], "Are you a student? En preguntas, el verbo va antes del sujeto.", ["is", "am"]),
                  build("Ordena la frase: «Ella no es española».", ["She", "isn't", "Spanish"], "She isn't Spanish. La nacionalidad va con to be, no con from.", ["not", "Spain"])
                ],
                writing: {
                  prompt: "Escribe un perfil breve de 3–5 oraciones: nombre, país, nacionalidad, profesión y una pregunta para otra persona.",
                  minWords: 24,
                  checklist: ["Uso I'm from + país", "Uso una nacionalidad con to be", "Incluyo al menos una pregunta con to be"],
                  model: "Hi, I'm Daniel. I'm from Colombia, so I'm Colombian. I'm a student, and I'm also a waiter. Are you a student too? Nice to meet you!"
                }
              })
            ]
          },
          {
            id: "A1-M2",
            title: "Mi mundo",
            icon: "🏠",
            summary: "Familia, números, objetos cotidianos y preposiciones de lugar.",
            lessons: [
              lesson({
                id: "a1-m2-l1",
                title: "Family & numbers",
                subtitle: "Habla de tu familia con adjetivos posesivos y números.",
                duration: "11 min",
                goals: ["Usar my, your, his, her", "Formar plurales", "Decir números del 1 al 100"],
                rule: {
                  intro: "Los adjetivos posesivos indican de quién hablamos. En inglés no cambian con el número del sustantivo: my brother y my brothers.",
                  points: [
                    p("Posesivos", "my, your, his, her, its, our, their. His se usa con un poseedor masculino; her, con uno femenino."),
                    p("Plural regular", "Añade -s a la mayoría de sustantivos: brother → brothers. Con -s, -sh, -ch, -x añade -es: watches. Algunos son irregulares: child → children."),
                    p("Números", "1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten. 20 twenty, 30 thirty, 40 forty, 50 fifty.")
                  ],
                  table: table(
                    ["Persona", "Posesivo", "Ejemplo"],
                    [
                      ["I", "my", "my mother"],
                      ["you", "your", "your brother"],
                      ["he", "his", "his sister"],
                      ["she", "her", "her parents"],
                      ["we", "our", "our family"],
                      ["they", "their", "their children"]
                    ]
                  ),
                  warning: "No digas the my mother. El posesivo sustituye al artículo: my mother. Tampoco uses his para una mujer: her name, no his name.",
                  examples: [
                    ex("This is my mother.", "Esta es mi madre."),
                    ex("Her brother is twelve.", "Su hermano tiene doce años."),
                    ex("We have two children.", "Tenemos dos hijos."),
                    ex("Their grandparents live in Lima.", "Sus abuelos viven en Lima."),
                    ex("My cousin is twenty-five.", "Mi primo tiene veinticinco años."),
                    ex("How old is your sister?", "¿Cuántos años tiene tu hermana?")
                  ]
                },
                vocab: [
                  v("mother", "/ˈmʌðə/", "MÁ-da", "madre", "My mother is a teacher.", "Mi madre es profesora."),
                  v("father", "/ˈfɑːðə/", "FÁ-da", "padre", "His father works here.", "Su padre trabaja aquí."),
                  v("sister", "/ˈsɪstə/", "SÍS-ta", "hermana", "Her sister is ten.", "Su hermana tiene diez años."),
                  v("brother", "/ˈbrʌðə/", "BRÁ-da", "hermano", "My brother is a student.", "Mi hermano es estudiante."),
                  v("grandparents", "/ˈɡrænpeərənts/", "GRAN-pe-rents", "abuelos", "My grandparents are retired.", "Mis abuelos están jubilados."),
                  v("cousin", "/ˈkʌzn/", "KÁ-sen", "primo/a", "Our cousin lives in Chile.", "Nuestro primo vive en Chile.")
                ],
                listening: {
                  tip: "Fíjate en la -s final de los plurales y en la diferencia entre his y her.",
                  phrases: [
                    ex("This is my family.", "Esta es mi familia."),
                    ex("My brother is twelve years old.", "Mi hermano tiene doce años."),
                    ex("Her grandparents live in Lima.", "Sus abuelos viven en Lima."),
                    ex("We have two children.", "Tenemos dos hijos."),
                    ex("How old is your cousin?", "¿Cuántos años tiene tu primo?")
                  ],
                  shadow: [
                    shadow("This is my family.", "Esta es mi familia.", "Une this is y pronuncia family con acento en FÁ."),
                    shadow("Her grandparents live in Lima.", "Sus abuelos viven en Lima.", "Pronuncia la -s de grandparents y enlaza live in.")
                  ]
                },
                exercises: [
                  choice("This is ___ mother. (yo)", ["my", "her", "his"], 0, "Para hablar de mi madre usamos my. El posesivo no necesita artículo."),
                  fill("Her brother ___ twelve years old.", ["is", "'s"], "Con he/she/it usamos is. La edad se expresa con to be.", "her brother = he"),
                  choice("I have two ___.", ["sisters", "sister", "sisterses"], 0, "Con two necesitamos plural: sisters."),
                  fill("Their ___ live in Lima. (abuelos)", ["grandparents", "grandparents"], "El plural de grandparent es grandparents. Su posesivo es their.", "familia en plural"),
                  build("Ordena: «Mi hermano tiene doce años».", ["My", "brother", "is", "twelve", "years", "old"], "My brother is twelve years old. La edad usa to be + years old.", ["has", "are"]),
                  build("Ordena: «Sus abuelos viven en Lima».", ["Their", "grandparents", "live", "in", "Lima"], "Their grandparents live in Lima. Their corresponde a they.", ["his", "lives"])
                ],
                writing: {
                  prompt: "Describe a tu familia en 3–5 oraciones. Menciona al menos tres personas, sus edades o profesiones y usa un posesivo.",
                  minWords: 24,
                  checklist: ["Uso my, his, her o their", "Escribo al menos un plural con -s", "Incluyo una edad con years old"],
                  model: "My family is small. My mother is a nurse and my father is a teacher. My sister is fourteen years old. Her favorite subject is English. My grandparents live near our house."
                }
              }),
              lesson({
                id: "a1-m2-l2",
                title: "This, that & where?",
                subtitle: "Señala objetos, describe tu habitación y usa there is / there are.",
                duration: "11 min",
                goals: ["Usar this, that, these, those", "Usar there is / there are", "Situar objetos con preposiciones"],
                rule: {
                  intro: "This y these señalan lo que está cerca. That y those señalan lo que está lejos. There is / there are sirve para decir que algo existe.",
                  points: [
                    p("Cerca y lejos", "this + singular cerca · these + plural cerca · that + singular lejos · those + plural lejos."),
                    p("There is / There are", "There is + singular (There is a table). There are + plural (There are two chairs). Para preguntar: Is there…? Are there…?"),
                    p("Preposiciones de lugar", "in = dentro · on = sobre una superficie · under = debajo · next to = al lado de · between = entre.")
                  ],
                  table: table(
                    ["Estructura", "Uso", "Ejemplo"],
                    [
                      ["This is…", "un objeto cerca, singular", "This is my phone."],
                      ["These are…", "objetos cerca, plural", "These are my keys."],
                      ["That is…", "un objeto lejos, singular", "That is the door."],
                      ["There is / There are", "existencia", "There is a bag on the chair."]
                    ]
                  ),
                  warning: "No digas There have a table. En inglés se usa There is / There are. Tampoco digas in the left: para direcciones se usa on the left.",
                  examples: [
                    ex("This is my bag.", "Esta es mi bolsa."),
                    ex("These are my keys.", "Estas son mis llaves."),
                    ex("That is the window.", "Esa es la ventana."),
                    ex("There is a phone on the table.", "Hay un teléfono sobre la mesa."),
                    ex("Are there two chairs? Yes, there are.", "¿Hay dos sillas? Sí."),
                    ex("The cat is under the chair.", "El gato está debajo de la silla.")
                  ]
                },
                vocab: [
                  v("table", "/ˈteɪbl/", "TÉI-bol", "mesa", "The keys are on the table.", "Las llaves están sobre la mesa."),
                  v("chair", "/tʃeə/", "CHER", "silla", "There is a bag on the chair.", "Hay una bolsa en la silla."),
                  v("bag", "/bæɡ/", "bag", "bolsa / mochila", "This is my bag.", "Esta es mi bolsa."),
                  v("phone", "/fəʊn/", "fóun", "teléfono", "My phone is next to the window.", "Mi teléfono está junto a la ventana."),
                  v("keys", "/kiːz/", "kiis", "llaves", "These are my keys.", "Estas son mis llaves."),
                  v("window", "/ˈwɪndəʊ/", "UÍN-dou", "ventana", "The window is open.", "La ventana está abierta.")
                ],
                listening: {
                  tip: "Escucha la diferencia entre this /ðɪs/ y these /ðiːz/. La vocal de these es más larga.",
                  phrases: [
                    ex("This is my phone.", "Este es mi teléfono."),
                    ex("These are my keys.", "Estas son mis llaves."),
                    ex("There is a bag on the chair.", "Hay una bolsa en la silla."),
                    ex("Are there two windows?", "¿Hay dos ventanas?"),
                    ex("The cat is under the table.", "El gato está debajo de la mesa.")
                  ],
                  shadow: [
                    shadow("These are my keys.", "Estas son mis llaves.", "Alarga la i de these y pronuncia keys con z final."),
                    shadow("There is a bag on the chair.", "Hay una bolsa en la silla.", "Enlaza there is como dér-is.")
                  ]
                },
                exercises: [
                  choice("___ are my keys. (cerca, plural)", ["These", "This", "That"], 0, "Para varios objetos cerca usamos these."),
                  fill("There ___ a phone on the table.", ["is", "'s"], "Con un sustantivo singular usamos there is.", "a phone = singular"),
                  choice("The cat is ___ the table.", ["under", "on", "between"], 0, "Under significa debajo. Si estuviera sobre la mesa, usaríamos on."),
                  fill("___ there two chairs? (pregunta)", ["Are", "are"], "Con plural usamos Are there…? La respuesta sería Yes, there are.", "two chairs = plural"),
                  build("Ordena: «Hay una bolsa en la silla».", ["There", "is", "a", "bag", "on", "the", "chair"], "There is a bag on the chair. There is introduce un singular.", ["are", "in"]),
                  build("Ordena: «Estas son mis llaves».", ["These", "are", "my", "keys"], "These are my keys. These concuerda con un plural.", ["This", "is"])
                ],
                writing: {
                  prompt: "Describe tu habitación o salón en 3–5 oraciones. Usa there is / there are y al menos tres preposiciones de lugar.",
                  minWords: 26,
                  checklist: ["Uso there is y there are", "Uso in, on, under o next to", "Menciono al menos cuatro objetos"],
                  model: "My room is small but comfortable. There is a bed next to the window. There are two chairs and a table. My bag is under the table, and my phone is on the bed."
                }
              })
            ]
          },
          {
            id: "A1-M3",
            title: "Mi día",
            icon: "⏰",
            summary: "Rutinas, horas y presente simple para hablar de tu día a día.",
            lessons: [
              lesson({
                id: "a1-m3-l1",
                title: "My daily routine",
                subtitle: "Presente simple con I, you, we y they para describir rutinas.",
                duration: "11 min",
                goals: ["Usar el presente simple", "Decir la hora", "Hablar de rutinas diarias"],
                rule: {
                  intro: "El presente simple describe rutinas, hábitos y cosas que pasan siempre o casi siempre. Con I, you, we y they el verbo no lleva -s.",
                  points: [
                    p("Verbo en forma base", "I wake up, you work, we study, they live. No uses am/is/are delante del verbo principal."),
                    p("Negativas y preguntas", "Usa don't + verbo base y Do + sujeto + verbo: I don't work on Sundays. Do you study English?"),
                    p("Horas y momentos", "At seven o'clock, at night, in the morning, on Mondays. At para horas, in para partes del día, on para días.")
                  ],
                  table: table(
                    ["Tipo", "Estructura", "Ejemplo"],
                    [
                      ["Afirmativa", "sujeto + verbo base + complemento", "I wake up at seven."],
                      ["Negativa", "sujeto + don't + verbo base", "We don't work on Sundays."],
                      ["Pregunta", "Do + sujeto + verbo base?", "Do you study every day?"],
                      ["Hora", "at + hora", "at eight o'clock"]
                    ]
                  ),
                  warning: "No digas I am go to work. El presente simple no necesita am/is/are: I go to work. Tampoco digas in seven o'clock: usa at seven o'clock.",
                  examples: [
                    ex("I wake up at seven.", "Me despierto a las siete."),
                    ex("I have breakfast at eight.", "Desayuno a las ocho."),
                    ex("We go to work by bus.", "Vamos al trabajo en autobús."),
                    ex("They don't work on Sundays.", "Ellos no trabajan los domingos."),
                    ex("Do you study English every day?", "¿Estudias inglés todos los días?"),
                    ex("We usually have dinner at nine.", "Normalmente cenamos a las nueve.")
                  ]
                },
                vocab: [
                  v("wake up", "/weɪk ʌp/", "uéik ap", "despertarse", "I wake up at seven.", "Me despierto a las siete."),
                  v("have breakfast", "/hæv ˈbrekfəst/", "jav BRÉK-fest", "desayunar", "We have breakfast together.", "Desayunamos juntos."),
                  v("go to work", "/ɡəʊ tə wɜːk/", "góu tu uérk", "ir al trabajo", "I go to work by bus.", "Voy al trabajo en autobús."),
                  v("study", "/ˈstʌdi/", "STÁ-di", "estudiar", "They study English at night.", "Estudian inglés por la noche."),
                  v("go to bed", "/ɡəʊ tə bed/", "góu tu bed", "irse a la cama", "I go to bed at eleven.", "Me voy a la cama a las once."),
                  v("every day", "/ˈevri deɪ/", "ÉV-ri déi", "todos los días", "I practice every day.", "Practico todos los días.")
                ],
                listening: {
                  tip: "Escucha las horas y las preposiciones: at seven, in the morning, on Mondays.",
                  phrases: [
                    ex("I wake up at seven and have breakfast.", "Me despierto a las siete y desayuno."),
                    ex("We go to work by bus.", "Vamos al trabajo en autobús."),
                    ex("I don't work on Sundays.", "No trabajo los domingos."),
                    ex("Do you study English every day?", "¿Estudias inglés todos los días?"),
                    ex("We have dinner at nine.", "Cenamos a las nueve.")
                  ],
                  shadow: [
                    shadow("I wake up at seven.", "Me despierto a las siete.", "Enlaza wake up como uéi-kap."),
                    shadow("Do you study English every day?", "¿Estudias inglés todos los días?", "Sube la entonación al final de la pregunta.")
                  ]
                },
                exercises: [
                  choice("I ___ up at seven.", ["wake", "wakes", "waking"], 0, "Con I usamos la forma base wake. La -s es para he, she e it."),
                  fill("We ___ breakfast at eight.", ["have", "have"], "Con we usamos have, sin -s. Have breakfast significa desayunar.", "we + verbo base"),
                  choice("They ___ work on Sundays.", ["don't", "doesn't", "aren't"], 0, "Con they usamos don't + verbo base."),
                  fill("___ you study English every day?", ["Do", "do"], "Las preguntas con I/you/we/they empiezan con Do.", "pregunta en presente simple"),
                  build("Ordena: «Voy al trabajo en autobús».", ["I", "go", "to", "work", "by", "bus"], "I go to work by bus. El presente simple con I usa go.", ["goes", "am"]),
                  build("Ordena: «No cenamos a las nueve».", ["We", "don't", "have", "dinner", "at", "nine"], "We don't have dinner at nine. Don't va seguido de verbo base.", ["has", "doesn't"])
                ],
                writing: {
                  prompt: "Describe tu rutina de un día normal en 3–5 oraciones. Incluye al menos dos horas y una actividad que no haces.",
                  minWords: 25,
                  checklist: ["Uso el verbo base con I, we o they", "Incluyo horas con at", "Uso al menos una negación con don't"],
                  model: "I wake up at seven and have breakfast at eight. I go to work by bus. I don't work on Sundays, so I relax at home. In the evening, I study English and go to bed at eleven."
                }
              }),
              lesson({
                id: "a1-m3-l2",
                title: "He works, she studies",
                subtitle: "Tercera persona, -s y adverbios de frecuencia.",
                duration: "11 min",
                goals: ["Añadir -s en tercera persona", "Usar doesn't", "Colocar adverbios de frecuencia"],
                rule: {
                  intro: "Con he, she e it el verbo cambia: normalmente añade -s. Los adverbios de frecuencia indican cuánto se repite una acción.",
                  points: [
                    p("La -s de tercera persona", "work → works, study → studies, watch → watches, go → goes. Si el verbo termina en consonante + y, cambia y por ies."),
                    p("Negativas y preguntas", "He doesn't work. Does she study? Después de doesn't y does, el verbo vuelve a la forma base."),
                    p("Adverbios de frecuencia", "always, usually, often, sometimes, rarely, never. Suelen ir antes del verbo principal, pero después de to be.")
                  ],
                  table: table(
                    ["Sujeto", "Verbo", "Negativa", "Pregunta"],
                    [
                      ["He", "works", "He doesn't work.", "Does he work?"],
                      ["She", "studies", "She doesn't study.", "Does she study?"],
                      ["It", "starts", "It doesn't start.", "Does it start?"],
                      ["They", "work", "They don't work.", "Do they work?"]
                    ]
                  ),
                  warning: "No digas He work in a hospital ni She don't study. Con he/she/it: works y doesn't. Tampoco digas I go always: el adverbio va antes del verbo, I always go.",
                  examples: [
                    ex("She works in a hospital.", "Ella trabaja en un hospital."),
                    ex("He studies English every evening.", "Él estudia inglés cada tarde."),
                    ex("My brother doesn't drive.", "Mi hermano no conduce."),
                    ex("Does she work on Saturdays?", "¿Trabaja ella los sábados?"),
                    ex("He always has coffee at eight.", "Él siempre toma café a las ocho."),
                    ex("It starts at nine.", "Empieza a las nueve.")
                  ]
                },
                vocab: [
                  v("always", "/ˈɔːlweɪz/", "ÓL-ueis", "siempre", "She always arrives early.", "Ella siempre llega temprano."),
                  v("usually", "/ˈjuːʒuəli/", "IÚ-yu-a-li", "normalmente", "He usually works at home.", "Normalmente trabaja en casa."),
                  v("sometimes", "/ˈsʌmtaɪmz/", "SÁM-taims", "a veces", "She sometimes studies at night.", "A veces estudia por la noche."),
                  v("never", "/ˈnevə/", "NÉ-va", "nunca", "He never drinks coffee.", "Él nunca toma café."),
                  v("early", "/ˈɜːli/", "ÉR-li", "temprano", "She gets up early.", "Ella se levanta temprano."),
                  v("late", "/leɪt/", "léit", "tarde", "He goes to bed late.", "Él se acuesta tarde.")
                ],
                listening: {
                  tip: "Fíjate en la -s final de works, studies y starts. A veces es muy suave.",
                  phrases: [
                    ex("She works in a hospital.", "Ella trabaja en un hospital."),
                    ex("He studies English every evening.", "Él estudia inglés cada tarde."),
                    ex("My brother doesn't drive.", "Mi hermano no conduce."),
                    ex("She always has coffee at eight.", "Ella siempre toma café a las ocho."),
                    ex("Does he work on Saturdays?", "¿Trabaja él los sábados?")
                  ],
                  shadow: [
                    shadow("She works in a hospital.", "Ella trabaja en un hospital.", "Pronuncia la -s de works y enlaza in a."),
                    shadow("He doesn't drive to work.", "Él no conduce al trabajo.", "La t de doesn't puede sonar suave.")
                  ]
                },
                exercises: [
                  choice("She ___ in a hospital.", ["works", "work", "working"], 0, "Con she el verbo añade -s: works."),
                  fill("My brother ___ English every day. (study)", ["studies", "studies"], "Study termina en consonante + y: cambia y por ies → studies.", "study → ?"),
                  choice("He ___ drive to work.", ["doesn't", "don't", "isn't"], 0, "Con he usamos doesn't + verbo base."),
                  fill("She ___ has coffee at eight. (100%)", ["always"], "Always significa siempre y va antes del verbo principal.", "100% de frecuencia"),
                  build("Ordena: «Él normalmente se levanta temprano».", ["He", "usually", "gets", "up", "early"], "He usually gets up early. Usually va antes del verbo y gets lleva -s.", ["get", "late"]),
                  build("Ordena: «Mi hermana no trabaja los sábados».", ["My", "sister", "doesn't", "work", "on", "Saturdays"], "My sister doesn't work on Saturdays. Después de doesn't, work vuelve a la forma base.", ["don't", "works"])
                ],
                writing: {
                  prompt: "Describe la rutina de un familiar o amigo en 3–5 oraciones. Usa he/she, al menos dos adverbios de frecuencia y una negación con doesn't.",
                  minWords: 27,
                  checklist: ["Uso he/she + verbo con -s", "Incluyo always, usually, sometimes o never", "Uso una negación con doesn't"],
                  model: "My sister usually gets up early. She always has breakfast at home and then she goes to work. She doesn't work on Sundays. Sometimes she studies English in the evening."
                }
              })
            ]
          },
          {
            id: "A1-M4",
            title: "En la calle",
            icon: "☕",
            summary: "Pedir en una cafetería, preguntar precios y dar direcciones sencillas.",
            lessons: [
              lesson({
                id: "a1-m4-l1",
                title: "At the café",
                subtitle: "Pedir comida y bebida con cortesía, some/any y precios.",
                duration: "11 min",
                goals: ["Pedir con Can I have…? / I'd like…", "Usar some y any", "Preguntar cuánto cuesta"],
                rule: {
                  intro: "En una cafetería, la cortesía importa. Can I have…? y I'd like… suenan más naturales y amables que I want…",
                  points: [
                    p("Pedir con cortesía", "Can I have a coffee, please? · I'd like a sandwich, please. I'd like es la forma corta de I would like."),
                    p("Some y any", "Some en afirmativas (I'd like some water). Any en negativas y preguntas (We don't have any milk. Do you have any tea?)."),
                    p("Precios y cuenta", "How much is it? · How much is the bill? · It's five euros. The bill, please.")
                  ],
                  table: table(
                    ["Función", "Frase", "Ejemplo"],
                    [
                      ["Pedir", "Can I have…?", "Can I have a coffee, please?"],
                      ["Pedir con I'd like", "I'd like…", "I'd like a cheese sandwich."],
                      ["Preguntar precio", "How much is…?", "How much is the water?"],
                      ["Pedir la cuenta", "The bill, please.", "Can I have the bill, please?"]
                    ]
                  ),
                  warning: "No digas I want a coffee en un restaurante: puede sonar brusco. Usa I'd like o Can I have. Tampoco digas How much is the price?; di How much is it?",
                  examples: [
                    ex("Can I have a coffee, please?", "¿Me puede poner un café, por favor?"),
                    ex("I'd like a cheese sandwich.", "Quisiera un sándwich de queso."),
                    ex("Do you have any tea?", "¿Tienen té?"),
                    ex("We don't have any milk.", "No tenemos leche."),
                    ex("How much is it?", "¿Cuánto cuesta?"),
                    ex("The bill, please.", "La cuenta, por favor.")
                  ]
                },
                vocab: [
                  v("coffee", "/ˈkɒfi/", "KÓ-fi", "café", "I'd like a coffee, please.", "Quisiera un café, por favor."),
                  v("water", "/ˈwɔːtə/", "UÓ-ta", "agua", "Can I have some water?", "¿Me puede dar agua?"),
                  v("sandwich", "/ˈsænwɪdʒ/", "SÁN-uidch", "sándwich", "The sandwich is five euros.", "El sándwich cuesta cinco euros."),
                  v("bill", "/bɪl/", "bil", "cuenta", "Can I have the bill, please?", "¿Me trae la cuenta, por favor?"),
                  v("please", "/pliːz/", "pliis", "por favor", "A coffee, please.", "Un café, por favor."),
                  v("how much", "/haʊ mʌtʃ/", "jáu mach", "cuánto", "How much is the tea?", "¿Cuánto cuesta el té?")
                ],
                listening: {
                  tip: "Escucha cómo please suaviza la petición y cómo se pronuncia I'd like /aɪd laɪk/.",
                  phrases: [
                    ex("Can I have a coffee, please?", "¿Me puede poner un café, por favor?"),
                    ex("I'd like a cheese sandwich.", "Quisiera un sándwich de queso."),
                    ex("Do you have any tea?", "¿Tienen té?"),
                    ex("How much is it?", "¿Cuánto cuesta?"),
                    ex("The bill, please.", "La cuenta, por favor.")
                  ],
                  shadow: [
                    shadow("I'd like a coffee, please.", "Quisiera un café, por favor.", "Une I'd like como áid-laik."),
                    shadow("Can I have the bill, please?", "¿Me trae la cuenta, por favor?", "Sube ligeramente la entonación en Can I y baja en please.")
                  ]
                },
                exercises: [
                  choice("___ I have a coffee, please?", ["Can", "Do", "Am"], 0, "Can I have…? es una fórmula cortés para pedir."),
                  fill("I'd ___ a cheese sandwich.", ["like", "like"], "I'd like es la forma corta de I would like.", "I would like"),
                  choice("We don't have ___ milk.", ["any", "some", "a"], 0, "En negativas usamos any: don't have any milk."),
                  fill("___ much is the bill?", ["How", "how"], "How much se usa para preguntar el precio.", "pregunta de precio"),
                  build("Ordena: «¿Me trae la cuenta, por favor?».", ["Can", "I", "have", "the", "bill", "please"], "Can I have the bill, please? Es una petición cortés.", ["Do", "some"]),
                  build("Ordena: «Quisiera un vaso de agua».", ["I'd", "like", "a", "glass", "of", "water"], "I'd like a glass of water. I'd like va seguido de sustantivo.", ["want", "some"])
                ],
                writing: {
                  prompt: "Escribe un mini diálogo de cafetería de 3–5 intervenciones. Incluye un saludo, un pedido, un precio y la cuenta.",
                  minWords: 24,
                  checklist: ["Uso Can I have…? o I'd like…", "Incluyo How much…?", "Uso please al menos una vez"],
                  model: "Waiter: Good morning! Can I help you? Customer: I'd like a coffee and a cheese sandwich, please. Waiter: That's seven euros. Customer: How much is the water? Waiter: It's two euros. Customer: The bill, please."
                }
              }),
              lesson({
                id: "a1-m4-l2",
                title: "Places & directions",
                subtitle: "Preguntar si hay un lugar y dar direcciones con imperativos.",
                duration: "11 min",
                goals: ["Usar Is there / Are there", "Dar direcciones", "Usar preposiciones de lugar"],
                rule: {
                  intro: "Para preguntar si existe un lugar usamos Is there…? o Are there…? Para dar direcciones usamos el imperativo: el verbo sin sujeto.",
                  points: [
                    p("Is there / Are there", "Is there a bank near here? Are there any shops? Respuesta: Yes, there is / No, there aren't."),
                    p("Imperativo para orientar", "Turn left, turn right, go straight, stop. El imperativo no lleva sujeto y suena directo pero normal en direcciones."),
                    p("Preposiciones de lugar", "next to = al lado de · across from = enfrente de · between = entre · on the left/right = a la izquierda/derecha.")
                  ],
                  table: table(
                    ["Función", "Estructura", "Ejemplo"],
                    [
                      ["Preguntar existencia", "Is there + singular?", "Is there a pharmacy near here?"],
                      ["Preguntar existencia", "Are there + plural?", "Are there any cafés?"],
                      ["Dar una dirección", "imperativo + complemento", "Turn right at the bank."],
                      ["Situar un lugar", "place + preposición + place", "It's next to the supermarket."]
                    ]
                  ),
                  warning: "No digas Go to straight. La expresión es go straight. Tampoco digas in the left: se dice on the left.",
                  examples: [
                    ex("Is there a bank near here?", "¿Hay un banco cerca de aquí?"),
                    ex("Turn left at the traffic lights.", "Gira a la izquierda en el semáforo."),
                    ex("Go straight for two blocks.", "Sigue recto durante dos manzanas."),
                    ex("The pharmacy is next to the supermarket.", "La farmacia está al lado del supermercado."),
                    ex("Are there any cafés on this street?", "¿Hay cafeterías en esta calle?"),
                    ex("It's across from the park.", "Está enfrente del parque.")
                  ]
                },
                vocab: [
                  v("bank", "/bæŋk/", "bank", "banco", "The bank is next to the park.", "El banco está al lado del parque."),
                  v("supermarket", "/ˈsuːpəmɑːkɪt/", "SÚ-pa-ma-kit", "supermercado", "Turn right at the supermarket.", "Gira a la derecha en el supermercado."),
                  v("pharmacy", "/ˈfɑːməsi/", "FÁ-ma-si", "farmacia", "Is there a pharmacy near here?", "¿Hay una farmacia cerca?"),
                  v("turn left", "/tɜːn left/", "tern left", "gira a la izquierda", "Turn left at the bank.", "Gira a la izquierda en el banco."),
                  v("turn right", "/tɜːn raɪt/", "tern ráit", "gira a la derecha", "Turn right after the café.", "Gira a la derecha después del café."),
                  v("go straight", "/ɡəʊ streɪt/", "góu stréit", "sigue recto", "Go straight for two blocks.", "Sigue recto dos manzanas.")
                ],
                listening: {
                  tip: "Escucha las direcciones como un bloque: turn left at the bank. No traduzcas palabra por palabra.",
                  phrases: [
                    ex("Is there a bank near here?", "¿Hay un banco cerca de aquí?"),
                    ex("Turn left at the traffic lights.", "Gira a la izquierda en el semáforo."),
                    ex("Go straight for two blocks.", "Sigue recto durante dos manzanas."),
                    ex("The pharmacy is next to the supermarket.", "La farmacia está al lado del supermercado."),
                    ex("It's across from the park.", "Está enfrente del parque.")
                  ],
                  shadow: [
                    shadow("Turn left at the bank.", "Gira a la izquierda en el banco.", "Enlaza left at y pronuncia bank con k final."),
                    shadow("Go straight for two blocks.", "Sigue recto durante dos manzanas.", "Pronuncia straight con sonido /str/ y blocks con s final.")
                  ]
                },
                exercises: [
                  choice("___ there a bank near here?", ["Is", "Are", "Do"], 0, "Bank es singular, por eso usamos Is there…?"),
                  fill("___ left at the traffic lights.", ["Turn", "turn"], "El imperativo turn left se usa para dar una dirección.", "verbo para girar"),
                  choice("The pharmacy is ___ to the supermarket.", ["next", "across", "between"], 0, "La expresión completa es next to: al lado de."),
                  fill("Go ___ for two blocks.", ["straight", "straight"], "Go straight significa sigue recto.", "sin girar"),
                  build("Ordena: «¿Hay una farmacia cerca de aquí?».", ["Is", "there", "a", "pharmacy", "near", "here"], "Is there a pharmacy near here? Usamos Is there con singular.", ["Are", "bank"]),
                  build("Ordena: «Gira a la derecha en el banco».", ["Turn", "right", "at", "the", "bank"], "Turn right at the bank. El imperativo no necesita sujeto.", ["left", "on"])
                ],
                writing: {
                  prompt: "Escribe 3–5 oraciones dando direcciones desde tu casa a un lugar cercano. Usa turn left/right, go straight y una preposición de lugar.",
                  minWords: 26,
                  checklist: ["Uso al menos dos imperativos", "Uso una preposición de lugar", "Menciono un lugar de referencia"],
                  model: "Go straight for two blocks. Turn left at the supermarket. The pharmacy is next to the bank. It's across from the park. You can't miss it!"
                }
              })
            ]
          }
        ]
      }
  );
})();

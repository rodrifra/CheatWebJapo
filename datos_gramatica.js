const GRAMATICA = [
    {
    categoria: "1. Los Cimientos (Partículas y Estructuras Básicas)",
    subcategorias: [
      {
        nombre: "El Tema y el Sujeto (は vs が)",
        usos: [
          {
            id: "C1S1",
            patron: "は (wa) vs が (ga)",
            significado: "Tema de la conversación vs. Sujeto de la acción",
            forma: "は (Tema) / が (Sujeto)",
              explicacion: "は marca el TEMA de la conversación ('En cuanto a...'). Se usa para información conocida o para contrastar. が marca el SUJETO que realiza la acción, y se usa para información NUEVA o para responder a '¿Quién?' o '¿Qué?'.",
              ejemplos: [
                { jp: "私[わたし]は学生[がくせい]です。", es: "En cuanto a mí, soy estudiante. (Tema: は)" },
                { jp: "誰[だれ]が来[き]ましたか？ → 田中[たなか]さんが来[き]ました。", es: "¿Quién vino? → Vino el señor Tanaka. (Sujeto nuevo: が)" },
                { jp: "象[ぞう]は鼻[はな]が長[なが]いです。", es: "En cuanto al elefante, tiene la trompa larga. (Tema: は, Sujeto de la característica: が)" }
              ],
              excepciones: "Con adjetivos como 好き (gustar), わかる (entender) o できる (poder), el objeto suele llevar が, no を.",
              errores: "Usar は para responder a una pregunta de '¿Quién?': ✗ 誰が来ましたか？ → 田中さんは来ました (suena a que estás contrastando: 'En cuanto a Tanaka, vino, pero otros no')."
          }
        ]
      },
      {
        nombre: "Las 3 Partículas Espaciales (El Mapa)",
        usos: [
          {
            id: "C1P1",
            patron: "に (ni) - La Diana 🎯",
            significado: "Punto exacto (Destino, Existencia, Tiempo, Frecuencia)",
            forma: "Lugar/Tiempo + に",
            explicacion: "Imagina que に es una diana. Marca el punto exacto al que algo va o donde algo está. También se usa para el tiempo exacto y la frecuencia.",
            ejemplos: [
              { jp: "学校[がっこう]に行[い]きます。", es: "Voy a la escuela. (Destino - Punto final)" },
              { jp: "部屋[へや]に猫[ねこ]がいます。", es: "Hay un gato en la habitación. (Existencia - Dónde está)" },
              { jp: "3時[じ]に会[あ]いましょう。", es: "Reunámonos a las 3. (Tiempo exacto)" },
              { jp: "一日[いちにち]に3回[かい]薬[くすり]を飲[の]みます。", es: "Tomo medicina 3 veces al día. (Frecuencia)" },
              { jp: "先生[せんせい]に褒[ほ]められる。", es: "Ser elogiado por el profesor. (Agente en pasiva)" }
            ],
            excepciones: "Con verbos de movimiento, indica el destino final, no el trayecto.",
            errores: "Usar で para destino por calco del español: ✗ 学校で行きます."
          },
          {
            id: "C1P2",
            patron: "で (de) - La Herramienta/Escenario 🛠️🎭",
            significado: "Medio, instrumento, lugar de acción o causa",
            forma: "Lugar/Herramienta/Sustantivo (causa) + で",
            explicacion: "Imagina que で es el escenario donde ocurre la obra (la acción) o la herramienta con la que se hace. También se usa para el material y la causa.",
            ejemplos: [
              { jp: "公園[こうえん]で遊[あそ]びます。", es: "Juego en el parque. (Lugar de acción - Escenario)" },
              { jp: "電車[でんしゃ]で行[い]きます。", es: "Voy en tren. (Medio/Herramienta)" },
              { jp: "ペンで書[か]きます。", es: "Escribo con bolígrafo. (Herramienta)" },
              { jp: "木[き]で作[つく]ります。", es: "Hacer de madera. (Material)" },
              { jp: "風邪[かぜ]で学校[がっこう]を休[やす]みました。", es: "Falté a la escuela por un resfriado. (Causa)" }
            ],
            excepciones: "El mismo で cubre dos funciones (lugar y medio); el contexto desambigua.",
            errores: "Confundir で de lugar con で de medio cuando el sustantivo puede ser ambos (ej. 電話で — siempre es medio)."
          },
          {
            id: "C1P3",
            patron: "を (o) - El Recorrido / Objeto 🚶‍♂️🍎",
            significado: "Objeto directo o espacio que se atraviesa",
            forma: "Objeto/Espacio + を",
            explicacion: "Imagina que を es el recorrido que haces al caminar o el objeto que coges. Marca lo que comes, lo que atraviesas o de donde sales.",
            ejemplos: [
              { jp: "リンゴを食[た]べます。", es: "Como una manzana. (Objeto directo)" },
              { jp: "公園[こうえん]を散歩[さんぽ]します。", es: "Paseo por el parque. (Espacio recorrido)" },
              { jp: "空[そら]を飛[と]びます。", es: "Vuelo por el cielo. (Atravesar el espacio)" },
              { jp: "家[いえ]を出[で]ます。", es: "Salgo de casa. (Punto de partida)" }
            ],
            excepciones: "Se usa con verbos de movimiento para indicar el área que se recorre (散歩する, 歩く, 飛ぶ, 旅行する).",
            errores: "Usarlo con verbos de estado."
          },
          {
            id: "C1P4",
            patron: "へ (e) - Hacia (Dirección)",
            significado: "Hacia / Dirección del movimiento",
            forma: "Lugar + へ + Verbo de movimiento",
              explicacion: "Indica la dirección hacia donde se mueve el sujeto. Es muy similar a に, pero へ enfatiza el trayecto o el rumbo (la flecha ➡️) en lugar del punto exacto de llegada (la diana 🎯).",
              ejemplos: [
                { jp: "日本[にほん]へ行[い]きます。", es: "Voy hacia Japón. (Enfoca la dirección)" },
                { jp: "駅[えき]へ向[む]かいます。", es: "Me dirijo a la estación." }
              ],
              excepciones: "A menudo es intercambiable con に con verbos como 行く, 来る, 帰る, pero no se puede usar con verbos que no implican movimiento.",
              errores: "Usar へ con verbos de existencia (✗ 部屋へ猫がいます). Para existencia siempre se usa に."
          },
        ]
      },
      {
        nombre: "Partículas de Conexión (Y / O / Solo / Razones)",
        usos: [
          {
            id: "C1C1",
            patron: "と (to) - Y (lista cerrada) / Con",
            significado: "Y (lista completa) / Con (compañía)",
            forma: "Sustantivo + と + Sustantivo / Persona + と + Verbo",
              explicacion: "Une dos elementos que forman una lista completa (A y B, y no hay más). También indica con quién se hace algo.",
              ejemplos: [
                { jp: "パンと卵[たまご]を買[か]いました。", es: "Compré pan y huevos. (Lista completa)" },
                { jp: "友達[ともだち]と映画[えいが]を見[み]ます。", es: "Veré una película con mi amigo. (Compañía)" },
                { jp: "妹[いもうと]と2人[ふたり]で、京都[きょうと]に来[き]ました。", es: "Mi hermana menor y yo (2 personas) vinimos a Kioto. (Persona + と + Contador + で)" },
                { jp: "今月[こんげつ]から友達[ともだち]と3人[さんにん]で、バンドを始[はじ]めます。", es: "Vamos a empezar una banda entre tres: dos amigos y yo." }
              ],
              excepciones: "Para listas incompletas se usa や. Ojo con el contador de personas: si va después de と (妹と2人で), incluye al hablante (2 personas en total). Si va antes de と (妹2人と), no incluye al hablante (3 personas en total).",
              errores: "Usar と para listas infinitas: ✗ リンゴとバナナとイチゴと..."
          },
          {
            id: "C1C2",
            patron: "や (ya) - Y (lista incompleta)",
            significado: "Y (entre otras cosas)",
            forma: "Sustantivo + や + Sustantivo",
            explicacion: "Se usa para enumerar cosas de forma no exhaustiva. Implica que hay más elementos que no se mencionan. A menudo va acompañado de など (etcétera).",
            ejemplos: [
              { jp: "机[つくえ]の上[うえ]に本[ほん]やノートがあります。", es: "Sobre la mesa hay libros, cuadernos, etc." },
              { jp: "パンや卵[たまご]を買[か]いました。", es: "Compré pan, huevos, entre otras cosas." }
            ],
            excepciones: "Se puede usar や...など para ser aún más explícito con la lista abierta.",
            errores: "Confundir con と (lista completa)."
          },
          {
            id: "C1C3",
            patron: "か (ka) - O (Elección)",
            significado: "O (Elegir entre opciones)",
            forma: "Sustantivo + か + Sustantivo",
            explicacion: "Se usa para ofrecer una elección entre dos o más opciones. Al final de la frase, か es la partícula de pregunta.",
            ejemplos: [
              { jp: "コーヒーか紅茶[こうちゃ]を飲[の]みますか。", es: "¿Beberás café o té?" },
              { jp: "日本語[にほんご]か英語[えいご]で話[はな]してください。", es: "Por favor, habla en japonés o inglés." }
            ],
            excepciones: "Con pronombres interrogativos, significa 'algo/alguien': 誰か (alguien), 何か (algo).",
            errores: "Usar と para elecciones cuando quieres decir 'o'."
          },
          {
            id: "C1C4",
            patron: "も (mo) - También / Tampoco",
            significado: "También... / Tampoco...",
            forma: "Sustantivo + も",
              explicacion: "Se usa para indicar que algo es igual que lo anterior ('también'). Sustituye a las partículas は y が. En oraciones negativas, significa 'tampoco'.",
              ejemplos: [
                { jp: "私[わたし]は学生[がくせい]です。田中[たなか]さんも学生[がくせい]です。", es: "Soy estudiante. El señor Tanaka también es estudiante." },
                { jp: "私[わたし]は行[い]きません。彼[かれ]も行[い]きません。", es: "Yo no voy. Él tampoco va." },
                { jp: "これもください。", es: "Esto también, por favor." }
              ],
              excepciones: "No se puede usar junto a は o が (no se dice ✗ 私がも). Si quieres usar も con otras partículas como に o で, estas se mantienen (例: 東京にも行きました - También fui a Tokio).",
              errores: "Usar は junto a も: ✗ 私はも行きます → ✓ 私も行きます."
          },
          {
            id: "C1C5",
            patron: "だけ (dake) - Solo (afirmativo)",
            significado: "Solo / Únicamente",
            forma: "Sustantivo + だけ",
              explicacion: "Indica que no hay nada más que eso, pero de forma neutral (a diferencia de しか, que siempre va con negación). Puede ir seguido de partículas como で o が.",
              ejemplos: [
                { jp: "水[みず]だけあります。", es: "Solo hay agua. (Neutral)" },
                { jp: "これだけください。", es: "Solo deme esto, por favor." },
                { jp: "一人[ひとり]だけで行[い]きます。", es: "Iré solo (una persona)." },
                { jp: "昨日[きのう]、3時間[じかん]だけ寝[ね]ました。", es: "Ayer solo dormí 3 horas. (Neutral)" }
              ],
              excepciones: "Puede usarse con verbos negativos (水だけない), pero lo más común es verlo en afirmativo.",
              errores: "Confundirlo con しか (que enfatiza la falta de otras cosas y exige verbo negativo)."
          },
          {
            id: "C1C6",
            patron: "しか (shika) - Solo (con negación)",
            significado: "Solo / Nada más que...",
            forma: "Sustantivo + しか + Verbo en negativo",
            explicacion: "Indica que no hay nada más que eso. A diferencia de だけ (que es neutral), しか siempre requiere un verbo en negativo y enfatiza la falta de otras opciones.",
            ejemplos: [
              { jp: "水[みず]しかありません。", es: "Solo hay agua. (Nada más que agua)" },
              { jp: "日本語[にほんご]しか話[はな]せません。", es: "Solo puedo hablar japonés." },
              { jp: "昨日[きのう]、3時間[じかん]しか寝[ね]ませんでした。", es: "Ayer no dormí más que 3 horas. (Con queja/lamento)" }
            ],
            excepciones: "Siempre debe ir con una negación al final de la oración.",
            errores: "Usar しか con verbo afirmativo: ✗ 水しかあります → ✓ 水しかありません."
          },
          {
            id: "C1C7",
            patron: "S1 し、S2 し",
            significado: "Y además... / (Lista de razones o acciones)",
            forma: "Oración 1 (forma llana o cortés) + し、Oración 2 + し",
              explicacion: "Se usa para enumerar dos o más acciones o razones, generalmente para justificar algo. A diferencia de たり, し se usa a menudo para dar razones. Implica que puede haber más razones no mencionadas.",
              ejemplos: [
                { jp: "この店[みせ]は安[やす]いし、美味[おい]しいし、よく来[き]ます。", es: "Esta tienda es barata y además está rica, así que vengo a menudo." },
                { jp: "今日[きょう]は雨[あめ]だし、寒[さむ]いし、出[で]かけたくないです。", es: "Hoy llueve y además hace frío, así que no quiero salir." }
              ],
              excepciones: "El tiempo verbal (pasado/presente) y la forma (afirmativa/negativa) pueden variar en cada oración.",
              errores: "Usarlo para enumerar objetos (para eso se usa や o と)."
          },
          {
            id: "C1C8",
            patron: "N-でも (Incluso / Sugerencia)",
            significado: "Incluso... / Algo como... (Sugerencia)",
            forma: "Sustantivo + でも",
              explicacion: "Tiene dos usos principales. 1) Dar un ejemplo extremo ('incluso un niño'). 2) Hacer una sugerencia suave ('¿y si tomamos un té o algo?').",
              ejemplos: [
                { jp: "子供[こども]でも分[わ]かります。", es: "Incluso un niño lo entiende. (Ejemplo extremo)" },
                { jp: "お茶[ちゃ]でも飲[の]みませんか。", es: "¿No tomamos un té o algo? (Sugerencia)" },
                { jp: "先生[せんせい]でも間違[まちが]えることがあります。", es: "Incluso los profesores a veces se equivocan." }
              ],
              excepciones: "No confundir con el でも que significa 'pero' al principio de una frase (接続詞 - setsuzokushi).",
              errores: "Usarlo para sugerencias con verbos (para eso se usa 〜てみませんか)."
          },
          {
            id: "C1C9",
            patron: "N1 とか N2 とか (Lista abierta informal)",
            significado: "Cosas como N1 y N2 / N1 o N2, entre otras cosas",
            forma: "Sustantivo + とか + Sustantivo + とか / Verbo (forma llana) + とか",
              explicacion: "Se usa para enumerar elementos de forma no exhaustiva, de manera más coloquial que や. Implica que hay más cosas que no se mencionan. También se puede usar con verbos (ej. 食べるとか、寝るとか - cosas como comer o dormir).",
              ejemplos: [
                { jp: "休[やす]みの日[ひ]は、映画[えいが]を見[み]るとか、買[か]い物[もの]をするとかします。", es: "Los días de descanso hago cosas como ver películas o ir de compras." },
                { jp: "お茶[ちゃ]とかコーヒーとか、飲[の]み物[もの]はありますか。", es: "¿Hay bebidas como té o café?" }
              ],
              excepciones: "Es más informal que や. En contextos formales se prefiere や o など.",
              errores: "Usarlo en lenguaje escrito formal donde se espera や."
          },
        ]
      },
      {
        nombre: "Preguntas y Cantidades Indefinidas",
        usos: [
          {
            id: "C1P5",
            patron: "なん／いつ／どこ／いくつ でも ＿＿＿",
            significado: "Cualquier... / En cualquier...",
            forma: "Pronombre interrogativo (何, いつ, どこ, 誰, いくつ) + でも",
            explicacion: "Al añadir でも a un pronombre interrogativo, se expresa 'cualquiera' o 'en cualquier momento/lugar'.",
            ejemplos: [
              { jp: "何[なん]でも食[た]べます。", es: "Como cualquier cosa (de todo). (何でも)" },
              { jp: "この店[みせ]はいつでも空[あ]いています。", es: "Esta tienda está vacía en cualquier momento. (いつでも)" },
              { jp: "どこでもいいです。", es: "Cualquier sitio está bien. (どこでも)" },
              { jp: "誰[だれ]でも分[わ]かります。", es: "Cualquiera lo entiende. (誰でも)" },
              { jp: "いくつでも持[も]っていってください。", es: "Llévate tantos como quieras. (いくつでも)" }
            ],
            excepciones: "Para 'nada' o 'nadie' se usa el interrogativo + も + verbo negativo (何もない, 誰もいない).",
            errores: "Confundir でも (cualquiera) con ても (aunque): ✗ 誰ても → ✓ 誰でも."
          }
        ]
      }
    ]
  },
  {
    categoria: "2. La Forma て (El Conector Universal)",
    subcategorias: [
      {
        nombre: "Acción y Estado",
        usos: [
          {
            id: "C2T1",
            patron: "V-て います (Acción en curso)",
            significado: "Estar haciendo algo (Ahora)",
            forma: "Verbo en forma て + います",
              explicacion: "Describe una acción que está ocurriendo ahora o en un periodo presente. Solo con verbos de acción continua, no con estados.",
              ejemplos: [
                { jp: "今[いま]、ご飯[はん]を食[た]べています。", es: "Ahora estoy comiendo." },
                { jp: "雨[あめ]が降[ふ]っています。", es: "Está lloviendo." }
              ],
              excepciones: "Verbos de estado (ある, いる, 分かる) no se usan con esta forma.",
              errores: "✗ 知っています como 'estoy sabiendo'. En realidad significa 'sé' (estado)."
          },
          {
            id: "C2T2",
            patron: "V-て います (Estado resultante)",
            significado: "Estar en un estado (Resultado)",
            forma: "Verbo en forma て + います (sobre todo intransitivos de cambio)",
              explicacion: "Indica el estado resultante de una acción o un estado continuo. Se usa sobre todo con intransitivos de cambio (開く, つく, 壊れる) y también con algunos transitivos (知る, 持つ, 着る, かける).",
              ejemplos: [
                { jp: "私[わたし]は東京[とうきょう]に住[す]んでいます。", es: "Vivo en Tokio. (Estado)" },
                { jp: "窓[まど]が開[あ]いています。", es: "La ventana está abierta. (Estado)" }
              ],
              excepciones: "Con la mayoría de transitivos, V-ています indica acción en curso (ドアを開けています). Para el estado resultante de una acción deliberada se usa V-てあります.",
              errores: "Confundir 開いています (está abierta) con 開けています (la está abriendo o la mantiene abierta, según el contexto)."
          },
          {
            id: "C2T3",
            patron: "V-て います／V-て いる＋N（ひと）",
            significado: "Estar... (Estado de una persona) / Persona que está...",
            forma: "Verbo en forma て + います / Verbo en forma て + いる + 人 (N)",
              explicacion: "Se usa para describir el estado actual de una persona o para modificar a un sustantivo.",
              ejemplos: [
                { jp: "あの眼鏡[めがね]をかけている人[ひと]は誰[だれ]ですか。", es: "¿Quién es esa persona que lleva gafas?" },
                { jp: "彼[かれ]は東京[とうきょう]に住[す]んでいます。", es: "Él vive en Tokio." }
              ],
              excepciones: "Se usa mucho para profesiones (働いています) o hábitos.",
              errores: "Usar la forma diccionario para modificar: ✗ 眼鏡をかける人."
          },
          {
            id: "C2T4",
            patron: "V-て いました",
            significado: "Estaba haciendo algo (Pasado continuo)",
            forma: "Verbo en forma て + いました",
              explicacion: "Describe una acción que estaba ocurriendo en el pasado, a menudo cuando otra acción la interrumpió.",
              ejemplos: [
                { jp: "昨日[きのう]の夜[よる]、テレビを見[み]ていました。", es: "Anoche estaba viendo la televisión." },
                { jp: "電話[でんわ]が来[き]たとき、私[わたし]は寝[ね]ていました。", es: "Cuando llegó la llamada, yo estaba durmiendo." }
              ],
              excepciones: "También se usa para describir un estado en el pasado (住んでいました - vivía).",
              errores: "Confundirlo con el pasado simple (見ました - vi)."
          },
          {
            id: "C2T5",
            patron: "V-て あります",
            significado: "Estar hecho / Estado resultante de una acción intencionada",
            forma: "Verbo transitivo en forma て + あります",
              explicacion: "Indica que alguien realizó una acción intencionada y el resultado de esa acción permanece en el presente. A diferencia de 〜ています, aquí se enfatiza que alguien lo hizo con un propósito.",
              ejemplos: [
                { jp: "ドアが開[あ]けてあります。", es: "La puerta está abierta (alguien la abrió y la dejó así)." },
                { jp: "壁[かべ]に地図[ちず]が貼[は]ってあります。", es: "El mapa está pegado en la pared (alguien lo pegó)." }
              ],
              excepciones: "Se usa casi exclusivamente con verbos transitivos (ej. ドアを開ける → ドアが開けてあります). No se puede usar con verbos intransitivos (ej. ✗ 窓が開いてあります).",
              errores: "Confundirlo con 〜ています (que indica un estado natural o acción en curso)."
          },
          {
            id: "C2T6",
            patron: "V-て おきます",
            significado: "Hacer algo de antemano / Dejar algo preparado",
            forma: "Verbo en forma て + おきます",
              explicacion: "Indica que se realiza una acción con anticipación para un propósito futuro o como preparación. 'Dejar algo hecho'.",
              ejemplos: [
                { jp: "ホテルを予約[よやく]しておきます。", es: "Reservaré el hotel de antemano." },
                { jp: "窓[まど]を閉[し]めておきます。", es: "Cerraré la ventana (por si acaso / de antemano)." }
              ],
              excepciones: "En el habla coloquial se acorta a 〜とく (予約しとく).",
              errores: "Confundirlo con 〜てあります (que es el estado resultante, no la acción de preparar)."
          },
        ]
      },
      {
        nombre: "Peticiones y Órdenes",
        usos: [
          {
            id: "C2P1",
            patron: "V-て ください (Petición)",
            significado: "Por favor, haz...",
            forma: "Verbo en forma て + ください",
              explicacion: "Pedir un favor o dar una instrucción educada.",
              ejemplos: [
                { jp: "ここに名前[なまえ]を書[か]いてください。", es: "Por favor, escriba su nombre aquí." },
                { jp: "ちょっと待[ま]ってください。", es: "Por favor, espere un momento." }
              ],
              excepciones: "Para algo más formal: ～てくださいませんか.",
              errores: "Usarlo con superiores sin cuidado."
          },
          {
            id: "C2P2",
            patron: "V-て くださいませんか",
            significado: "¿Sería tan amable de...? (Petición muy educada)",
            forma: "Verbo en forma て + くださいませんか",
              explicacion: "Es una versión más formal y educada de 〜てください. Se usa con superiores.",
              ejemplos: [
                { jp: "すみませんが、窓[まど]を開[あ]けてくださいませんか。", es: "Disculpe, ¿sería tan amable de abrir la ventana?" }
              ],
              excepciones: "La forma aún más formal es 〜ていただけませんか.",
              errores: "Usarlo con amigos cercanos."
          },
          {
            id: "C2P3",
            patron: "V-ないで ください (Petición negativa)",
            significado: "Por favor, no hagas...",
            forma: "Verbo en forma ない + でください",
              explicacion: "Pedir educadamente que no se haga una acción.",
              ejemplos: [
                { jp: "ここで写真[しゃしん]を撮[と]らないでください。", es: "Por favor, no tome fotos aquí." },
                { jp: "心配[しんぱい]しないでください。", es: "Por favor, no se preocupe." }
              ],
              excepciones: "También existe 〜ないようにしてください.",
              errores: "Usar la forma て normal para negar."
          }
        ]
      },
      {
        nombre: "Secuencias y Conexiones",
        usos: [
          {
            id: "C2S1",
            patron: "V1-て、V2",
            significado: "Hacer A y luego B (Secuencia)",
            forma: "Verbo 1 en forma て + Verbo 2",
              explicacion: "Conecta dos acciones que ocurren en secuencia, o donde la primera es la causa de la segunda. El tiempo verbal lo determina el último verbo.",
              ejemplos: [
                { jp: "朝[あさ]起[お]きて、顔[かお]を洗[あら]います。", es: "Me levanto por la mañana y me lavo la cara." },
                { jp: "電車[でんしゃ]に乗[の]って、会社[かいしゃ]へ行[い]きます。", es: "Tomo el tren y voy a la empresa." }
              ],
              excepciones: "Si quieres indicar una pausa, se usa 〜てから.",
              errores: "Usarlo para acciones simultáneas de dos sujetos diferentes."
          },
          {
            id: "C2S2",
            patron: "V1-て から、V2",
            significado: "Después de hacer A, hacer B",
            forma: "Verbo 1 en forma て + から、Verbo 2",
              explicacion: "Enfatiza que la acción 1 debe ocurrir y terminar antes que la acción 2. Es más estricto que 〜あとで, que simplemente indica que algo ocurre después, sin la misma urgencia o secuencia inmediata.",
              ejemplos: [
                { jp: "手[て]を洗[あら]ってから、ごはんを食[た]べます。", es: "Después de lavarme las manos, como." },
                { jp: "宿題[しゅくだい]をしてから、ゲームをします。", es: "Después de hacer los deberes, juego a videojuegos." }
              ],
              excepciones: "No se puede usar con acciones que ocurren al mismo tiempo.",
              errores: "Usar la forma て normal cuando el orden es estricto."
          },
          {
            id: "C2S5",
            patron: "V1-ながら V2",
            significado: "Hacer V2 mientras se hace V1",
            forma: "Verbo 1 en forma ます (sin ます) + ながら + Verbo 2",
              explicacion: "Dos acciones simultáneas por la misma persona. La acción principal es V2.",
              ejemplos: [
                { jp: "音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。", es: "Estudio mientras escucho música." },
                { jp: "コーヒーを飲[の]みながら、話[はな]しましょう。", es: "Hablemos mientras tomamos café." }
              ],
              excepciones: "El sujeto de ambas acciones debe ser el mismo.",
              errores: "Usar la forma て: ✗ 聞いてながら."
          },
          {
            id: "C2S6",
            patron: "V1-ないで、V2",
            significado: "Hacer V2 sin hacer V1 / En lugar de hacer V1",
            forma: "Verbo 1 en forma ない + で + Verbo 2",
              explicacion: "Indica que se realiza la acción 2 sin haber hecho la acción 1, o en lugar de hacerla. Se usa para describir la manera en que se hace algo o una acción que se omite.",
              ejemplos: [
                { jp: "ネットショッピングは時間[じかん]を気[き]にしないで買[か]い物[もの]ができます。", es: "Puedes comprar en línea sin preocuparte por el tiempo." },
                { jp: "賞味期限[しょうみきげん]を見[み]ないで買[か]うのは危[あぶ]ないです。", es: "Comprar sin mirar la fecha de caducidad es peligroso." }
              ],
              excepciones: "A diferencia de 〜なくて (que indica causa), 〜ないで indica 'sin hacer' o 'en lugar de hacer'.",
              errores: "Usar なくて para indicar 'sin hacer': ✗ 見なくて買う → ✓ 見ないで買う."
          }
        ]
      },
      {
        nombre: "Conexión de Adjetivos y Sustantivos",
        usos: [
          {
            id: "C2A1",
            patron: "イA-くて／ナA-で／N で、イA／ナA／…",
            significado: "Y (conexión de adjetivos y sustantivos)",
            forma: "Adjetivo い (quitar い) + くて / Adjetivo な + で / Sustantivo + で",
              explicacion: "Se usa para conectar dos o más adjetivos o sustantivos que describen lo mismo.",
              ejemplos: [
                { jp: "この部屋[へや]は広[ひろ]くて、明[あか]るいです。", es: "Esta habitación es amplia y luminosa. (Adjetivos い)" },
                { jp: "彼[かれ]は静[しず]かで、真面目[まじめ]です。", es: "Él es tranquilo y serio. (Adjetivos な)" },
                { jp: "私[わたし]は学生[がくせい]で、田中[たなか]です。", es: "Soy estudiante y me llamo Tanaka. (Sustantivos)" },
                { jp: "たくさん寝[ね]られて、嬉[うれ]しかったです。", es: "Me alegré de haber podido dormir mucho. (V-て potencial + sentimiento)" }
              ],
              excepciones: "La excepción más famosa es いい (bueno): se convierte en よくて (no いくて).",
              errores: "Usar て con adjetivos な o sustantivos: ✗ 静かくて → ✓ 静かで."
          },
          {
            id: "C2A2",
            patron: "イA-くて／ナA で イA-い／ナA-な N (Modificación)",
            significado: "Un N que es [Adj1] y [Adj2]",
            forma: "Adj 1 (en forma て) + Adj 2 + Sustantivo",
              explicacion: "Cuando quieres describir un sustantivo con dos adjetivos, el primero va en forma て y el segundo se une directamente.",
              ejemplos: [
                { jp: "広[ひろ]くて明[あか]るい部屋[へや]です。", es: "Es una habitación amplia y luminosa." },
                { jp: "静[しず]かで綺麗[きれい]な公園[こうえん]です。", es: "Es un parque tranquilo y bonito." }
              ],
              excepciones: "El último adjetivo antes del sustantivo mantiene su forma original (い o な).",
              errores: "Poner el último adjetivo en forma て: ✗ 広くて明るくて部屋です."
          },
          {
            id: "C2A3",
            patron: "イA-くて／イA-くなくて、ナA-で／ナA-じゃなくて、V-なくて",
            significado: "Y / Causa (conexión afirmativa y negativa)",
            forma: "Afirmativo: い→くて / な→で / Verbo en forma て. Negativo: い→くなくて / な→じゃなくて / Verbo en forma ない (quitar い) + くて",
              explicacion: "Permite conectar un adjetivo o un verbo con otro, o indicar la causa de un sentimiento o situación. En el caso de los verbos en negativo, se usa V-なくて para expresar 'como no hice X, pasó Y'.",
              ejemplos: [
                { jp: "この部屋[へや]は広[ひろ]くて、綺麗[きれい]じゃないです。", es: "Esta habitación es amplia pero no bonita." },
                { jp: "この本[ほん]は安[やす]くなくて、面白[おもしろ]いです。", es: "Este libro no es barato, pero es interesante." },
                { jp: "この町[まち]は静[しず]かじゃなくて、にぎやかです。", es: "Esta ciudad no es tranquila, es animada." },
                { jp: "仕事[しごと]で昨日[きのう]のパーティーに行[い]けなくて、残念[ざんねん]でした。", es: "Fue una pena no poder ir a la fiesta de ayer por el trabajo." }
              ],
              excepciones: "Para el negativo de いい: よくなくて. Para el verbo する: しなくて.",
              errores: "Usar くて para negativos de adjetivos い: ✗ 高くてない. Usar la forma ないで en lugar de なくて para causa: ✗ 行けないで、残念でした."
          },
          {
            id: "C2A4",
            patron: "N1 じゃなくて、N2",
            significado: "No es N1, sino N2 (Conexión negativa)",
            forma: "Sustantivo 1 + じゃなくて (o ではなくて) + Sustantivo 2",
              explicacion: "Se usa para negar el primer sustantivo y afirmar el segundo.",
              ejemplos: [
                { jp: "これはコーヒーじゃなくて、紅茶[こうちゃ]です。", es: "Esto no es café, sino té." },
                { jp: "彼[かれ]は学生[がくせい]じゃなくて、先生[せんせい]です。", es: "Él no es estudiante, sino profesor." }
              ],
              excepciones: "En un contexto formal se usa ではなくて.",
              errores: "Usar じゃないで en lugar de じゃなくて: ✗ コーヒーじゃないで、紅茶です."
          }
        ]
      },
      {
        nombre: "Permiso, Prohibición y Otros Usos",
        usos: [
          {
            id: "C2PM1",
            patron: "N でも いいですか / V-ても いいですか / V-ても 大丈夫です",
            significado: "¿Está bien si...? / ¿Puedo...?",
            forma: "Sustantivo + でも いいですか / Verbo en forma て + も いいですか",
              explicacion: "てもいい se usa para pedir permiso de forma educada o decir que algo es aceptable. ても大丈夫 indica que no hay problema.",
              ejemplos: [
                { jp: "写真[しゃしん]を撮[と]ってもいいですか。", es: "¿Puedo tomar fotos?" },
                { jp: "ここに座[すわ]ってもいいですか。", es: "¿Puedo sentarme aquí?" },
                { jp: "残業[ざんぎょう]が少[すこ]しあっても大丈夫[だいじょうぶ]です。", es: "Aunque tenga que hacer algunas horas extra, no pasa nada." }
              ],
              excepciones: "En tono informal: 〜てもいい？",
              errores: "Usarlo para pedir un objeto."
          },
          {
            id: "C2PM2",
            patron: "V-ては いけません / V-ちゃ だめです",
            significado: "No se puede... / Está prohibido...",
            forma: "Verbo en forma て + は いけません",
              explicacion: "Expresa una prohibición o que algo no está permitido.",
              ejemplos: [
                { jp: "ここでタバコを吸[す]ってはいけません。", es: "No se puede fumar aquí." },
                { jp: "授業中[じゅぎょうちゅう]に寝[ね]てはだめです。", es: "No está permitido dormir durante la clase." }
              ],
              excepciones: "En tono informal se acorta a 〜ちゃだめ.",
              errores: "Confundirlo con 〜なくてもいいです."
          },
          {
            id: "C2PM3",
            patron: "（いつ、なに、どこ、だれ）V-て も、＿＿＿",
            significado: "No importa cuándo / qué / dónde / quién...",
            forma: "Interrogativo + Verbo en forma て + も",
              explicacion: "Expresa que una acción o estado ocurre independientemente de la condición expresada por el interrogativo.",
              ejemplos: [
                { jp: "何[なに]を食[た]べても、美味[おい]しいです。", es: "No importa qué coma, todo está delicioso." },
                { jp: "どこに行[い]っても、人[ひと]が多[おお]いです。", es: "No importa a dónde vaya, hay mucha gente." },
                { jp: "誰[だれ]に聞[き]いても、分[わ]かりません。", es: "No importa a quién pregunte, nadie lo sabe." },
                { jp: "京都[きょうと]はいつ来[き]ても、楽[たの]しめます。", es: "Kioto se puede disfrutar sin importar cuándo vengas." },
                { jp: "iPhoneはどこで買[か]っても、高[たか]いです。", es: "No importa dónde compres el iPhone, es caro." }
              ],
              excepciones: "También se puede usar con adjetivos (〜くても / 〜でも).",
              errores: "Usar la forma diccionario en lugar de la forma て."
          },
          {
            id: "C2PM4",
            patron: "V-て みます",
            significado: "Intentar hacer algo / Probar a hacer algo",
            forma: "Verbo en forma て + みます",
              explicacion: "Expresa que se va a probar o intentar una acción para ver qué pasa.",
              ejemplos: [
                { jp: "このケーキを食[た]べてみます。", es: "Voy a probar este pastel." },
                { jp: "日本語[にほんご]で話[はな]してみます。", es: "Voy a intentar hablar en japonés." }
              ],
              excepciones: "En pasado (〜てみました) significa 'probé a hacer...'.",
              errores: "Confundirlo con 〜ようとします."
          },
          {
            id: "C2PM5",
            patron: "V-て しまいました",
            significado: "Hacer algo sin querer / Acabar haciendo algo",
            forma: "Verbo en forma て + しまいました",
              explicacion: "Expresa que una acción se ha completado, o que se ha hecho algo accidentalmente con arrepentimiento. En el habla coloquial se acorta a 〜ちゃいました (o 〜じゃいました).",
              ejemplos: [
                { jp: "財布[さいふ]を忘[わす]れてしまいました。", es: "Me he olvidado la cartera." },
                { jp: "ケーキを全部[ぜんぶ]食[た]べてしまいました。", es: "Me he comido todo el pastel." },
                { jp: "エアコンが動[うご]かなくなっちゃった。", es: "El aire acondicionado se ha estropeado. (Coloquial, contracción de 〜てしまった)" }
              ],
              excepciones: "En habla coloquial se acorta a 〜ちゃいました (o 〜ちゃった).",
              errores: "Usarlo para acciones planeadas con orgullo."
          },
          {
            id: "C2PM6",
            patron: "V-て あげます",
            significado: "Hacer un favor a alguien (Dar)",
            forma: "Verbo en forma て + あげます",
              explicacion: "Indica que el hablante hace un favor a otra persona.",
              ejemplos: [
                { jp: "私[わたし]は彼[かれ]に日本語[にほんご]を教[おし]えてあげました。", es: "Le enseñé japonés (como favor)." }
              ],
              excepciones: "Puede sonar condescendiente con superiores.",
              errores: "Usarlo para favores que recibes."
          },
          {
            id: "C2PM7",
            patron: "V-なければ なりません／V-なくては いけません",
            significado: "Tener que / Deber (Obligación)",
            forma: "Verbo en forma ない sin い + ければ なりません / Verbo en forma ない sin い + くては いけません",
              explicacion: "Expresa obligación o necesidad: algo que hay que hacer. Las dos formas tienen el mismo significado; なければ なりません es algo más formal.",
              ejemplos: [
                { jp: "明日[あした]、早[はや]く起[お]きなければなりません。", es: "Mañana tengo que levantarme temprano." },
                { jp: "薬[くすり]を飲[の]まなくてはいけません。", es: "Tengo que tomar la medicina." },
                { jp: "宿題[しゅくだい]をしなければなりません。", es: "Tengo que hacer los deberes." },
                { jp: "明日[あした]までに漢字[かんじ]を100個[こ]覚[おぼ]えなくちゃいけないんです！", es: "¡Es que tengo que aprenderme 100 kanji para mañana!" },
                { jp: "エスターさんを見習[みなら]わなきゃ。", es: "Tengo que aprender de Esther." }
              ],
              excepciones: "En lenguaje hablado, なければ se acorta a なきゃ y なくては a なくちゃ, solos (行かなきゃ) o con segunda parte (なきゃならない, なくちゃいけない). También es muy habitual ないといけない: 行かないといけない.",
              errores: "Confundirlo con なくても いいです ('no hace falta'): 行かなくてもいいです no significa 'tengo que ir'."
          }
        ]
      }
    ]
  },
  {
    categoria: "3. Modificadores y Tiempos Verbales (El Motor)",
    subcategorias: [
      {
        nombre: "Nominalización y Modificación",
        usos: [
          {
            id: "C3N1",
            patron: "V-る こと (Nominalización)",
            significado: "El hecho de... / Hacer algo",
            forma: "Verbo en forma diccionario + こと",
              explicacion: "Convierte un verbo en un sustantivo. Muy usado para hablar de aficiones, habilidades o cosas que te gustan.",
              ejemplos: [
                { jp: "音楽[おんがく]を聞[き]くことが好[す]きです。", es: "Me gusta escuchar música." },
                { jp: "私[わたし]の趣味[しゅみ]は映画[えいが]を見[み]ることです。", es: "Mi afición es ver películas." }
              ],
              excepciones: "En el habla informal, a veces se usa の en lugar de こと, pero こと es más formal y seguro.",
              errores: "Usarlo con verbos de estado si no es una acción (ej. ✗ 分かることが好き)."
          },
          {
            id: "C3N2",
            patron: "V（forma llana）＋ 人 / V（forma llana）＋ N",
            significado: "Persona que... / Cosa que... (Modificador de sustantivos)",
            forma: "Verbo/Adjetivo en forma llana + Sustantivo",
              explicacion: "En japonés, las frases que modifican a un sustantivo van delante de él, usando la forma llana.",
              ejemplos: [
                { jp: "あそこにいる人[ひと]は誰[だれ]ですか。", es: "¿Quién es la persona que está allí?" },
                { jp: "これは私[わたし]が作[つく]ったケーキです。", es: "Este es el pastel que yo hice." }
              ],
              excepciones: "Los adjetivos な usan な, los sustantivos usan の, y los verbos/adjetivos い usan la forma llana.",
              errores: "Usar la forma ます para modificar un sustantivo: ✗ あそこにいます人."
          },
          {
            id: "C3N3",
            patron: "V／イA／ナA（forma llana）のは、N です",
            significado: "Lo que [verbo/adjetivo] es N / Hacer [verbo] es N",
            forma: "Oración en forma llana + の + は、Sustantivo + です",
              explicacion: "Se usa para nominalizar una acción o un estado y definir qué es. El の sustituye a un sustantivo que se explica después.",
              ejemplos: [
                { jp: "私[わたし]が好[す]きなのは、日本[にほん]のアニメです。", es: "Lo que me gusta son los animes japoneses." },
                { jp: "日本語[にほんご]を勉強[べんきょう]するのは楽[たの]しいです。", es: "Estudiar japonés es divertido." },
                { jp: "一番[いちばん]安[やす]いのは、このかばんです。", es: "El más barato es este bolso." }
              ],
              excepciones: "En lugar de の, se puede usar こと en contextos más formales.",
              errores: "Usar が en lugar de は para el tema: ✗ 好きなのが、アニメです."
          },
          {
            id: "C3N4",
            patron: "イA／ナA ＋ さ",
            significado: "Convertir adjetivos en sustantivos abstractos",
            forma: "Adjetivo い (quitar い) + さ / Adjetivo な (quitar な) + さ",
              explicacion: "El sufijo さ se añade a adjetivos para crear sustantivos que expresan la cualidad o el grado de ese adjetivo.",
              ejemplos: [
                { jp: "この本[ほん]の面白[おもしろ]さは、登場人物[とうじょうじんぶつ]です。", es: "La parte interesante de este libro son los personajes." },
                { jp: "この仕事[しごと]の大変[たいへん]さが分[わ]かります。", es: "Entiendo lo duro de este trabajo." },
                { jp: "初[はじ]めて食[た]べたパエリアのおいしさに涙[なみだ]が出[で]ました。", es: "Se me saltaron las lágrimas de lo buena que estaba la primera paella que probé." },
                { jp: "ルールの簡単[かんたん]さがサッカー人気[にんき]の理由[りゆう]の一[ひと]つです。", es: "La sencillez de las reglas es una de las razones de la popularidad del fútbol." }
              ],
              excepciones: "No se usa con sustantivos. いい es irregular: よさ. Aquello que se describe se une con の: ルールの簡単さ.",
              errores: "Usar さ con sustantivos: ✗ 学生さ."
          },
          {
            id: "C3N5",
            patron: "N と／で／へ／から／まで ＋ の ＋ N",
            significado: "Modificar un sustantivo con una partícula",
            forma: "Sustantivo + と／で／へ／から／まで + の + Sustantivo",
            explicacion: "Para que un sustantivo con partícula modifique a otro sustantivo se añade の. Así se conserva el matiz de la partícula: con, en, hacia, de parte de, hasta.",
            ejemplos: [
              { jp: "友達[ともだち]との約束[やくそく]があるんです。", es: "Es que he quedado con un amigo." },
              { jp: "日本[にほん]での思[おも]い出[で]は忘[わす]れられません。", es: "No puedo olvidar los recuerdos de Japón." },
              { jp: "サンタさんへのお願[ねが]いは秘密[ひみつ]です。", es: "Lo que le he pedido a Papá Noel es un secreto." },
              { jp: "それはおばあさんからの手紙[てがみ]でした。", es: "Era una carta de la abuela." },
              { jp: "日本[にほん]からスペインまでの飛行時間[ひこうじかん]が分[わ]かりません。", es: "No sé cuánto dura el vuelo de Japón a España." }
            ],
            excepciones: "に no se une con の: se cambia por へ (サンタさんへのお願い). が y を desaparecen y queda solo の.",
            errores: "✗ サンタさんにのお願い."
          },
          {
            id: "C3N6",
            patron: "N1 の N2（同じ人・物）",
            significado: "N2, que es mi / el N1",
            forma: "Relación o categoría + の + nombre",
            explicacion: "の une dos sustantivos que se refieren a lo mismo: el primero dice qué relación tiene. うちの equivale a 私の al hablar de la propia familia.",
            ejemplos: [
              { jp: "息子[むすこ]の田中[たなか]です。", es: "Es Tanaka, mi hijo." },
              { jp: "うちの息子[むすこ]は大学生[だいがくせい]です。", es: "Mi hijo es universitario." }
            ],
            excepciones: "",
            errores: ""
          }
        ]
      },
      {
        nombre: "Cambios, Estados y Decisiones",
        usos: [
          {
            id: "C3C1",
            patron: "N に／イA-く／ナA-に なります",
            significado: "Convertirse en... / Llegar a ser...",
            forma: "Sustantivo + に + なります / Adjetivo い (sin い) + く + なります / Adjetivo な + に + なります",
              explicacion: "Indica un cambio de estado o una transformación.",
              ejemplos: [
                { jp: "先生[せんせい]になりました。", es: "Me convertí en profesor." },
                { jp: "寒[さむ]くなりました。", es: "Se ha vuelto frío." },
                { jp: "静[しず]かになりました。", es: "Se ha vuelto tranquilo." }
              ],
              excepciones: "Para 'bueno' (いい), se usa よく なります (no いく).",
              errores: "Usar に con adjetivos い: ✗ 寒いに なりました."
          },
          {
            id: "C3C2",
            patron: "V-る ように なりました",
            significado: "Haber llegado a poder hacer... / Haberse acostumbrado a...",
            forma: "Verbo en forma diccionario (incluido el potencial) + ように なりました",
              explicacion: "Indica un cambio de estado o hábito a lo largo del tiempo. Con un verbo en forma potencial (V-られる / V-れる), indica que se ha llegado a poder hacer algo (por ejemplo, 食べられるようになりました, 乗れるようになりました).",
              ejemplos: [
                { jp: "日本語[にほんご]が話[はな]せるようになりました。", es: "He llegado a poder hablar japonés." },
                { jp: "毎朝[まいあさ]、走[はし]るようになりました。", es: "He empezado a correr cada mañana." },
                { jp: "病気[びょうき]がよくなって、何[なん]でも食[た]べられるようになりました。", es: "Me curé y ahora puedo comer de todo. (Potencial afirmativo)" },
                { jp: "車[くるま]の免許[めんきょ]を取[と]って、車[くるま]に乗[の]れるようになりました。", es: "Saqué el carnet y ya puedo conducir. (Potencial afirmativo)" }
              ],
              excepciones: "Para cambios de estado físico o de adjetivos se usa 〜く/〜に なりました.",
              errores: "Usarlo con verbos en forma ます: ✗ 話しますようになりました."
          },
          {
            id: "C3C3",
            patron: "V-る ことに しました / V-る ことに なりました",
            significado: "He decidido hacer... / Se ha decidido que...",
            forma: "Verbo en forma diccionario + ことに しました / ことになりました",
              explicacion: "ことにしました expresa una decisión propia. ことになりました expresa una decisión externa o un acuerdo.",
              ejemplos: [
                { jp: "毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]することにしました。", es: "He decidido estudiar japonés todos los días." },
                { jp: "来月[らいげつ]、結婚[けっこん]することになりました。", es: "Se ha decidido que me casaré el mes que viene." }
              ],
              excepciones: "No usar ことにしました para decisiones de otras personas.",
              errores: "Usarlo para decisiones espontáneas en el momento."
          },
          {
            id: "C3C4",
            patron: "V-た まま です",
            significado: "Dejar algo como está / Hacer algo sin cambiar el estado",
            forma: "Verbo en forma た + まま",
              explicacion: "Indica que se realiza una acción sin cambiar el estado resultante de una acción anterior. Con verbos transitivos (como 開ける, つける) implica que alguien hizo la acción y la dejó así. Con verbos intransitivos (como 開く, つく) implica que el estado ocurrió sin un agente explícito.",
              ejemplos: [
                { jp: "窓[まど]を開[あ]けたまま、寝[ね]ました。", es: "Dormí con la ventana abierta. (Transitivo: alguien la abrió)" },
                { jp: "電気[でんき]をつけたまま、出[で]かけました。", es: "Salí con la luz encendida. (Transitivo)" },
                { jp: "テレビをつけたまま、寝[ね]てしまいました。", es: "Me quedé dormido con la tele encendida." },
                { jp: "会議室[かいぎしつ]の電気[でんき]がついたままでした。", es: "La luz de la sala de reuniones estaba encendida. (Intransitivo: sin agente explícito)" }
              ],
              excepciones: "Con verbos intransitivos, no hay agente explícito. Si el estado es natural, se usa 〜ています.",
              errores: "Usar を con verbos intransitivos: ✗ 窓を開いたまま → ✓ 窓が開いたまま. Usar が con verbos transitivos: ✗ 窓が開けたまま → ✓ 窓を開けたまま."
          },
          {
            id: "C3C5",
            patron: "V-て いきます／きます (Dirección del cambio)",
            significado: "Ir haciendo... / Venir haciendo...",
            forma: "Verbo en forma て + いきます / きます",
              explicacion: "Indica la dirección de un cambio o una acción continua en el tiempo o el espacio.",
              ejemplos: [
                { jp: "これからも日本語[にほんご]を勉強[べんきょう]していきます。", es: "A partir de ahora seguiré estudiando japonés." },
                { jp: "日本[にほん]に来[き]てから、日本語[にほんご]が分[わ]かってきました。", es: "Desde que vine a Japón, he empezado a entender el japonés." }
              ],
              excepciones: "También se usa en sentido físico: 走っていきます, 走ってきます.",
              errores: "Usarlo con verbos de estado (ある, いる)."
          },
          {
            id: "C3C6",
            patron: "V-なく なりました / V-られなく なりました",
            significado: "Dejar de hacer... / Ya no poder hacer...",
            forma: "Verbo en forma ない (sin い) + く + なりました / Verbo en potencial negativo (sin い) + く + なりました",
              explicacion: "Indica un cambio de estado en el que una acción que antes se realizaba ha dejado de hacerse. Con el potencial negativo (V-られなくなります), indica que algo que antes se podía hacer ya no se puede (por rotura, vejez, etc.). También se usa en condicional con たら (V-られなくなったら): si deja de poder hacerse...",
              ejemplos: [
                { jp: "最近[さいきん]、肉[にく]を食[た]べなくなりました。", es: "Últimamente he dejado de comer carne." },
                { jp: "エアコンが動[うご]かなくなってしまいました。", es: "El aire acondicionado ha dejado de funcionar (y qué fastidio)." },
                { jp: "テレビが壊[こわ]れて、見[み]られなくなりました。", es: "La tele se rompió y ya no se puede ver." },
                { jp: "スーツが着[き]られなくなりました。", es: "Ya no puedo ponerme el traje." },
                { jp: "このパソコンが使[つか]えなくなったら、新[あたら]しく買[か]いたいです。", es: "Si este ordenador deja de funcionar, quiero comprar uno nuevo." }
              ],
              excepciones: "Para cambios en adjetivos い, se usa 〜く なりました.",
              errores: "Usar la forma diccionario con なく: ✗ 食べるなくなりました."
          },
          {
            id: "C3C7",
            patron: "N1 を N2 に します",
            significado: "Convertir N1 en N2 / Usar N1 como N2",
            forma: "Sustantivo 1 + を + Sustantivo 2 + に + します",
              explicacion: "Indica que alguien (el sujeto) cambia o transforma algo (N1) en otra cosa (N2). Es una acción intencionada. Sirve para transformar algo (una corbata en un bolso) o para darle ese uso (una sudadera como almohada).",
              ejemplos: [
                { jp: "部屋[へや]を綺麗[きれい]にします。", es: "Voy a limpiar la habitación." },
                { jp: "この本[ほん]を日本語[にほんご]に翻訳[ほんやく]します。", es: "Voy a traducir este libro al japonés." },
                { jp: "優子[ゆうこ]さんはネクタイをバッグにしました。", es: "Yuko convirtió una corbata en un bolso." },
                { jp: "飛行機[ひこうき]に乗[の]っているとき、フーディーを枕[まくら]にしました。", es: "En el avión usé la sudadera como almohada." }
              ],
              excepciones: "También se usa para pedir algo en un restaurante: コーヒーにします.",
              errores: "Usar が en lugar de を: ✗ 部屋が綺麗にします."
          },
          {
            id: "C3C8",
            patron: "N1 が N2 に なります",
            significado: "N1 se convierte en N2 (Cambio natural)",
            forma: "Sustantivo 1 + が + Sustantivo 2 + に + なります",
              explicacion: "Indica que algo (N1) se transforma en otra cosa (N2) de forma natural.",
              ejemplos: [
                { jp: "氷[こおり]が水[みず]になりました。", es: "El hielo se convirtió en agua." },
                { jp: "来月[らいげつ]、20歳[さい]になります。", es: "El mes que viene cumpliré 20 años." },
                { jp: "ペットボトルが服[ふく]になりました。", es: "Las botellas de plástico se convirtieron en ropa." }
              ],
              excepciones: "La diferencia con を に します es que aquí no hay un 'alguien' haciendo la acción.",
              errores: "Usar を en lugar de が: ✗ 氷を水になりました."
          },
          {
            id: "C3C9",
            patron: "V-た ほうが いいです／V-ない ほうが いいです",
            significado: "Es mejor que... / Deberías (Consejo)",
            forma: "Verbo en forma た + ほうが いいです / Verbo en forma ない + ほうが いいです",
              explicacion: "Da un consejo o recomendación, no una obligación. Con la forma た se aconseja hacer algo; con la forma ない se aconseja no hacerlo. Para suavizar el consejo y no sonar demasiado directo, se añade と思います (creo que sería mejor que...).",
              ejemplos: [
                { jp: "早[はや]く寝[ね]たほうがいいです。", es: "Es mejor que te acuestes pronto." },
                { jp: "薬[くすり]を飲[の]んだほうがいいですよ。", es: "Deberías tomar la medicina." },
                { jp: "夜遅[よるおそ]くコーヒーを飲[の]まないほうがいいです。", es: "Es mejor no tomar café tarde por la noche." },
                { jp: "無理[むり]をしないほうがいいと思[おも]います。", es: "Creo que sería mejor no forzar (no esforzarse demasiado)." }
              ],
              excepciones: "Para aconsejar no hacer algo se usa la forma ない, no la forma た: 行かないほうがいいです.",
              errores: "Usar なかった en lugar de ない (✗ 行かなかったほうがいいです). Con superiores suena demasiado directo."
          }
        ]
      },
      {
        nombre: "Tiempo, Frecuencia y Condicionales",
        usos: [
          {
            id: "C3T1",
            patron: "N の まえに、V / V-る まえに",
            significado: "Antes de...",
            forma: "Sustantivo + の + まえに / Verbo en forma diccionario + まえに",
              explicacion: "Indica que una acción ocurre antes que otra. El verbo antes de まえに siempre va en forma diccionario.",
              ejemplos: [
                { jp: "食事[しょくじ]のまえに、手[て]を洗[あら]います。", es: "Antes de la comida, me lavo las manos." },
                { jp: "寝[ね]るまえに、歯[は]を磨[みが]きます。", es: "Antes de dormir, me lavo los dientes." }
              ],
              excepciones: "El verbo antes de まえに NO se conjuga en pasado.",
              errores: "Usar la forma た antes de まえに: ✗ 食べたまえに."
          },
          {
            id: "C3T2",
            patron: "N の あとで、V",
            significado: "Después de...",
            forma: "Sustantivo + の + あとで / Verbo en forma た + あとで",
              explicacion: "Indica que una acción ocurre después de otra. A diferencia de 〜てから (que es más estricto y exige que la acción 1 termine por completo antes de la 2), あとで simplemente indica que ocurre en un momento posterior, sin tanta urgencia o secuencia inmediata.",
              ejemplos: [
                { jp: "仕事[しごと]のあとで、飲[の]みに行[い]きます。", es: "Después del trabajo, voy a beber." },
                { jp: "映画[えいが]を見[み]たあとで、食事[しょくじ]をします。", es: "Después de ver la película, comeremos." }
              ],
              excepciones: "La versión informal de あとで es あと.",
              errores: "Usar la forma diccionario antes de あとで: ✗ 映画を見るあとで."
          },
          {
            id: "C3T3",
            patron: "V1-る まで、V2",
            significado: "Hasta que...",
            forma: "Verbo 1 en forma diccionario + まで、Verbo 2",
              explicacion: "Indica el límite temporal de una acción.",
              ejemplos: [
                { jp: "雨[あめ]が止[や]むまで、待[ま]ちます。", es: "Esperaré hasta que pare de llover." }
              ],
              excepciones: "Se puede usar までに para indicar el plazo límite.",
              errores: "Usar までに para acciones continuas."
          },
          {
            id: "C3T4",
            patron: "N の とき／V-る・V-ている・V-た とき",
            significado: "Cuando... / En el momento de...",
            forma: "Sustantivo + の + とき / Verbo (forma llana: る, ている, た) + とき",
              explicacion: "Se usa para indicar el momento o la condición en la que ocurre algo. V-る: la acción aún no se ha completado; V-ている: está en curso; V-た: ya se ha completado.",
              ejemplos: [
                { jp: "子供[こども]のとき、よく遊[あそ]びました。", es: "Cuando era niño, jugaba mucho." },
                { jp: "忙[いそが]しいとき、お茶[ちゃ]を飲[の]みます。", es: "Cuando estoy ocupado, bebo té." },
                { jp: "日本[にほん]へ行[い]くとき、パスポートが必要[ひつよう]です。", es: "Cuando vas a Japón, necesitas el pasaporte." },
                { jp: "電車[でんしゃ]に乗[の]っているとき、音楽[おんがく]を聞[き]きます。", es: "Mientras voy en el tren, escucho música." },
                { jp: "日本[にほん]へ行[い]ったとき、カメラを買[か]いました。", es: "Cuando fui a Japón (ya allí), compré una cámara." }
              ],
              excepciones: "Con adjetivos な, se usa な + とき.",
              errores: "Olvidar el な en los adjetivos na: ✗ 静かとき."
          },
          {
            id: "C3T5",
            patron: "週／月／年 に ～回（ぐらい）",
            significado: "~ veces por semana / mes / año",
            forma: "Periodo + に + Número + 回 (veces) + (ぐらい)",
              explicacion: "Se usa para expresar la frecuencia con la que ocurre algo.",
              ejemplos: [
                { jp: "週[しゅう]に2回[かい]、テニスをします。", es: "Juego al tenis 2 veces por semana." },
                { jp: "月[つき]に1回[かい]ぐらい、映画[えいが]を見[み]ます。", es: "Veo películas más o menos 1 vez al mes." },
                { jp: "年[ねん]に2回[かい]、旅行[りょこう]します。", es: "Viajo dos veces al año." }
              ],
              excepciones: "Para 'una vez al día' se usa 一日に1回.",
              errores: "Usar la partícula で en lugar de に: ✗ 週で2回."
          },
          {
            id: "C3T6",
            patron: "V-て ～年／～か月 に なります",
            significado: "Llevar haciendo algo durante...",
            forma: "Verbo en forma て + 期間 + に なります",
              explicacion: "Indica cuánto tiempo ha pasado desde que se empezó una acción o estado.",
              ejemplos: [
                { jp: "日本[にほん]に来[き]て、1年[ねん]になります。", es: "Llevo 1 año desde que vine a Japón." },
                { jp: "日本語[にほんご]を勉強[べんきょう]して、半年[はんとし]になります。", es: "Llevo medio año estudiando japonés." }
              ],
              excepciones: "Se usa el verbo en forma て para indicar el inicio de la acción.",
              errores: "Usar ました en lugar de になります."
          },
          {
            id: "C3T7",
            patron: "S1 ば／なければ、S2",
            significado: "Si... / A menos que... (Condicional formal)",
            forma: "Verbo en forma ば / ない (sin い) + ければ",
              explicacion: "Condicional formal. La forma negativa significa 'si no...'.",
              ejemplos: [
                { jp: "お金[かね]があれば、買[か]います。", es: "Si tengo dinero, lo compraré." },
                { jp: "行[い]かなければ、分[わ]かりません。", es: "Si no voy, no lo entenderé." }
              ],
              excepciones: "En el habla coloquial, なければ se acorta a なきゃ.",
              errores: "Usar たら en contextos muy formales."
          },
          {
            id: "C3T8",
            patron: "V-た ことが あります",
            significado: "Haber hecho algo alguna vez (Experiencia)",
            forma: "Verbo en forma た + ことが あります / ありません",
              explicacion: "Expresa una experiencia que se ha tenido al menos una vez en la vida, sin decir cuándo ocurrió. Para preguntar se usa ことが ありますか. Para decir que nunca se ha hecho, ことが ありません (con 一度も se refuerza: 'ni una sola vez').",
              ejemplos: [
                { jp: "日本[にほん]へ行[い]ったことがあります。", es: "He estado en Japón (alguna vez)." },
                { jp: "寿司[すし]を食[た]べたことがありますか。", es: "¿Has comido sushi alguna vez?" },
                { jp: "富士山[ふじさん]に登[のぼ]ったことがありません。", es: "Nunca he subido al monte Fuji." }
              ],
              excepciones: "Suele evitarse con momentos concretos como 昨日 o 去年: para eso se usa el pasado normal.",
              errores: "Confundirlo con V-る ことが あります ('a veces ocurre'): 日本へ行くことがあります = 'a veces voy a Japón'."
          }
        ]
      },
      {
        nombre: "Habilidad, Deseo y Propósito",
        usos: [
          {
            id: "C3H1",
            patron: "N が V-(られ) ます (Potencial)",
            significado: "Poder hacer... / Ser capaz de...",
            forma: "Grupo 1: U→E+ます / Grupo 2: quitar る+られます / Irregulares: できます, こられます",
              explicacion: "Indica la capacidad o posibilidad de realizar una acción.",
              ejemplos: [
                { jp: "私[わたし]は日本語[にほんご]が話[はな]せます。", es: "Puedo hablar japonés." },
                { jp: "この店[みせ]ではカードが使[つか]えます。", es: "En esta tienda se puede usar tarjeta." }
              ],
              excepciones: "El potencial de する es できる.",
              errores: "Usar la partícula を con el potencial."
          },
          {
            id: "C3H2",
            patron: "V-る ことが できます",
            significado: "Poder hacer... (Habilidad formal)",
            forma: "Verbo en forma diccionario + ことが できます",
              explicacion: "Otra forma de expresar habilidad o posibilidad. Más formal que el potencial.",
              ejemplos: [
                { jp: "私[わたし]は日本語[にほんご]を話[はな]すことができます。", es: "Puedo hablar japonés." }
              ],
              excepciones: "Con sustantivos: することができます.",
              errores: "Usar la forma ます antes de こと: ✗ 話しますことができます."
          },
          {
            id: "C3H3",
            patron: "V-たいです／V-たくないです",
            significado: "Quiero hacer... / No quiero hacer...",
            forma: "Verbo en forma ます (sin ます) + たいです / たくないです",
              explicacion: "Expresa el deseo del propio hablante de realizar una acción.",
              ejemplos: [
                { jp: "日本[にほん]に行[い]きたいです。", es: "Quiero ir a Japón." },
                { jp: "肉[にく]は食[た]べたくないです。", es: "No quiero comer carne." }
              ],
              excepciones: "No se usa para deseos de terceras personas.",
              errores: "Usarlo con la forma diccionario: ✗ 行くたい."
          },
          {
            id: "C3H4",
            patron: "V-つもりです／V-つもりはない",
            significado: "Tengo la intención de... / No tengo la intención de...",
            forma: "Verbo en forma diccionario + つもりです",
              explicacion: "Expresa una intención o plan firme del hablante.",
              ejemplos: [
                { jp: "来年[らいねん]、日本[にほん]へ行[い]くつもりです。", es: "Tengo la intención de ir a Japón el año que viene." },
                { jp: "彼[かれ]と結婚[けっこん]するつもりはありません。", es: "No tengo la menor intención de casarme con él." }
              ],
              excepciones: "Para planes espontáneos, se usa 〜予定です.",
              errores: "Usarlo para intenciones de terceras personas."
          },
          {
            id: "C3H5",
            patron: "V-(よ) うと おもっています／おもいます",
            significado: "Estoy pensando en hacer...",
            forma: "Verbo en forma volitiva + と 思っています",
              explicacion: "Expresa una intención o un plan que el hablante está considerando.",
              ejemplos: [
                { jp: "来年[らいねん]、日本[にほん]へ行[い]こうと思[おも]っています。", es: "Estoy pensando en ir a Japón el año que viene." },
                { jp: "大学[だいがく]を卒業[そつぎょう]したら、日本[にほん]に留学[りゅうがく]しようと思[おも]っています。", es: "Cuando termine la universidad, pienso estudiar en Japón." },
                { jp: "実[じつ]は、新[あたら]しいマンションを買[か]おうと思[おも]っているんです。", es: "La verdad es que estoy pensando en comprar un piso nuevo." },
                { jp: "今日[きょう]は渋谷[しぶや]スクランブル交差点[こうさてん]を見[み]に行[い]こうと思[おも]います。", es: "Hoy creo que iré a ver el cruce de Shibuya." }
              ],
              excepciones: "と思います suena a decisión tomada ahora o hace poco y es solo para el hablante. と思っています es una intención que ya se venía teniendo y puede usarse con terceros.",
              errores: "Usar la forma diccionario."
          },
          {
            id: "C3H6",
            patron: "S1（forma llana）ように、S2 / V-masu ように",
            significado: "Para que... / De modo que... / Que... (Deseo o plegaria)",
            forma: "Verbo en forma diccionario o negativa + ように / Verbo en forma ます + ように",
              explicacion: "Expresa un propósito, a menudo con verbos no voluntarios o en forma negativa (ej. 'para no resfriarme'). También se usa con verbos como 祈る (rezar), 願う (desear) o 願っています para expresar un deseo o plegaria. En este último caso, es común usar la forma ます + ように al final de la frase como una fórmula de deseo (¡Que...!).",
              ejemplos: [
                { jp: "日本語[にほんご]が分[わ]かるように、毎日[まいにち]勉強[べんきょう]します。", es: "Estudio todos los días para poder entender el japonés." },
                { jp: "風邪[かぜ]をひかないように、気[き]をつけてください。", es: "Por favor, ten cuidado para no resfriarte." },
                { jp: "七夕[たなばた]のとき、いいことがありますように、願[ねが]います。", es: "En Tanabata, rezo para que pasen cosas buenas." },
                { jp: "試験[しけん]に合格[ごうかく]しますように！", es: "¡Que apruebes el examen! (Deseo)" },
                { jp: "日本[にほん]で働[はたら]けるように、日本語[にほんご]を勉強[べんきょう]しています。", es: "Estudio japonés para poder trabajar en Japón. (ように = con verbo no voluntario como 働ける)" }
              ],
              excepciones: "Para verbos de acción voluntaria (como 'ir' o 'comer'), se usa ために en lugar de ように. Con ように, el verbo que va antes de ように suele ser no voluntario o potencial (分かる, 見える, 話せる) o ir en negativo (ひかない). En los deseos, después va un verbo como 祈る o 願う.",
              errores: "Usar ように con verbos de acción voluntaria: ✗ 日本に行くように、お金を貯めます → ✓ 日本に行くために、お金を貯めます."
          },
          {
            id: "C3H7",
            patron: "V-る／N の ために、＿＿＿",
            significado: "Para... / Con el fin de...",
            forma: "Verbo en forma diccionario + ために / Sustantivo + の + ために",
              explicacion: "Expresa un propósito u objetivo, generalmente con verbos de acción voluntaria.",
              ejemplos: [
                { jp: "家族[かぞく]のために、働[はたら]いています。", es: "Trabajo por mi familia." },
                { jp: "日本[にほん]に留学[りゅうがく]するために、お金[かね]を貯[た]めています。", es: "Estoy ahorrando dinero para estudiar en Japón." }
              ],
              excepciones: "También puede expresar causa o motivo.",
              errores: "Usar ために con verbos de estado como 分かる."
          },
          {
            id: "C3H8",
            patron: "V-る／V-ない ように して います",
            significado: "Estoy intentando hacer... / Estoy procurando no hacer...",
            forma: "Verbo en forma diccionario o negativa + ように して います",
              explicacion: "Expresa un esfuerzo continuo o un hábito.",
              ejemplos: [
                { jp: "毎日[まいにち]、野菜[やさい]を食[た]べるようにしています。", es: "Todos los días procuro comer verduras." },
                { jp: "健康[けんこう]のために、お酒[さけ]を飲[の]まないようにしています。", es: "Por mi salud, procuro no beber alcohol." },
                { jp: "日本[にほん]で働[はたら]くために、日本語[にほんご]を勉強[べんきょう]するようにしています。", es: "Para trabajar en Japón, procuro estudiar japonés. (ために = propósito firme; ようにしています = esfuerzo continuo)" }
              ],
              excepciones: "Si quieres decir 'haz un esfuerzo por...', se usa 〜ようにしてください.",
              errores: "Usar la forma て directa."
          },
          {
            id: "C3H9",
            patron: "V-る のに いいです／つかいます／…",
            significado: "Es bueno para... / Se usa para...",
            forma: "Verbo en forma diccionario + のに + いいです／つかいます／便利です",
              explicacion: "Expresa el propósito o la utilidad de algo. Se usa con verbos en forma diccionario y, a diferencia de ために, indica la utilidad de un objeto o método, no un propósito personal. Lo que decide es lo que sigue: のに pide utilidad o coste (いい, 便利, 使う, 必要, かかる); si sigue una acción que haces, se usa ために.",
              ejemplos: [
                { jp: "このナイフは野菜[やさい]を切[き]るのにいいです。", es: "Este cuchillo es bueno para cortar verduras." },
                { jp: "このアプリは日本語[にほんご]を勉強[べんきょう]するのに使[つか]います。", es: "Uso esta aplicación para estudiar japonés." },
                { jp: "ゴミを減[へ]らすのにいいです。", es: "Es bueno para reducir la basura." },
                { jp: "スペインのお土産[みやげ]を探[さが]すのに便利[べんり]です。", es: "Es útil para buscar souvenirs de España." }
              ],
              excepciones: "En este uso, のに va precedido siempre de un verbo en forma diccionario. Si la segunda parte es una acción que haces con ese objetivo, se usa ために (家を買うために働きます), no のに.",
              errores: "Usar la forma た o ます antes de のに: ✗ 野菜を切ったのにいいです → ✓ 野菜を切るのにいいです. Usar のに para propósito personal: ✗ 家を買うのに、毎日働いています → ✓ 家を買うために、毎日働いています."
          },
          {
            id: "C3H10",
            patron: "V-やすいです／V-にくいです",
            significado: "Es fácil de... / Es difícil de...",
            forma: "Verbo en forma ます (sin ます) + やすい / にくい",
              explicacion: "Se usa para evaluar la facilidad o dificultad de realizar una acción. やすい se conjuga como un adjetivo い (やすいです, やすかったです).",
              ejemplos: [
                { jp: "この本[ほん]は読[よ]みやすいです。", es: "Este libro es fácil de leer." },
                { jp: "この漢字[かんじ]は書[か]きにくいです。", es: "Este kanji es difícil de escribir." },
                { jp: "この本[ほん]は字[じ]が大[おお]きくて、読[よ]みやすいので、おじいちゃんにあげます。", es: "Este libro tiene la letra grande y es fácil de leer, así que se lo doy a mi abuelo." },
                { jp: "このアイスクリームは食[た]べにくそうです。", es: "Este helado parece difícil de comer." }
              ],
              excepciones: "Se pueden conjugar como adjetivos い (書きにくかったです). Con そうです de apariencia se quita la い (食べにくそうです: parece difícil de comer); si se mantiene, pasa a ser rumor (食べにくいそうです: dicen que es difícil de comer).",
              errores: "Usar la forma diccionario: ✗ 書くにくい → ✓ 書きにくい."
          },
          {
            id: "C3H11",
            patron: "V-て みます／みたいです",
            significado: "Probar a hacer algo / Querer probar a...",
            forma: "Verbo en forma て + みます",
              explicacion: "Hacer algo para ver cómo es o qué pasa. Con みたい expresa ganas de probarlo.",
              ejemplos: [
                { jp: "この料理[りょうり]を食[た]べてみます。", es: "Voy a probar este plato." },
                { jp: "金沢[かなざわ]の忍者寺[にんじゃでら]は面白[おもしろ]いかもしれませんから、行[い]ってみたいです。", es: "El templo ninja de Kanazawa puede que sea interesante, así que quiero ir a verlo." }
              ],
              excepciones: "みます va en kana: aquí no significa 'mirar'.",
              errores: "Escribirlo con kanji: ✗ 食べて見ます → ✓ 食べてみます."
          },
          {
            id: "C3H12",
            patron: "N にとって（は）",
            significado: "Para... (desde su punto de vista)",
            forma: "Sustantivo + にとって / にとっては",
            explicacion: "Marca desde qué punto de vista se valora algo. Lo que sigue suele ser una valoración o una definición.",
            ejemplos: [
              { jp: "ベジマイトは、私[わたし]にとって懐[なつ]かしいオーストラリアの味[あじ]なんです。", es: "El Vegemite es para mí el sabor nostálgico de Australia." },
              { jp: "私[わたし]にとって日本語[にほんご]のクラスはスペイン語[ご]を勉強[べんきょう]できる場所[ばしょ]です。皆[みな]さん、ありがとう！", es: "Para mí la clase de japonés es el lugar donde puedo estudiar español. ¡Gracias a todos!" },
              { jp: "私[わたし]にとって、ペットは家族[かぞく]と同[おな]じです。", es: "Para mí, las mascotas son como de la familia." }
            ],
            excepciones: "No confundir con のために, que indica en beneficio o con el propósito de quién se hace algo.",
            errores: "✗ 私のために、ペットは家族と同じです。 ✗ お母さんは子供にとってケーキを作りました。"
          },
        ]
      },
      {
        nombre: "Apariencia, Grado y Conjetura",
        usos: [
          {
            id: "C3A1",
            patron: "イA／ナA-そうです (Apariencia)",
            significado: "Parece que... (por lo que veo)",
            forma: "Adjetivo い (quitar い) + そうです / Adjetivo な (quitar な) + そうです",
              explicacion: "Expresa una impresión visual o una suposición basada en lo que se ve.",
              ejemplos: [
                { jp: "このケーキは美味[おい]しそうです。", es: "Este pastel parece delicioso." },
                { jp: "彼[かれ]は元気[げんき]そうです。", es: "Él parece estar bien." }
              ],
              excepciones: "La excepción es いい → よさそうです.",
              errores: "Usarlo con sustantivos: ✗ 学生そうです."
          },
          {
            id: "C3A2",
            patron: "イA／ナA-そうな N (Apariencia)",
            significado: "Un N que parece...",
            forma: "Adjetivo い (quitar い) + そうな + Sustantivo",
              explicacion: "Es la forma de usar la apariencia para modificar a un sustantivo.",
              ejemplos: [
                { jp: "美味[おい]しそうなケーキですね。", es: "Es un pastel que parece delicioso, ¿verdad?" },
                { jp: "元気[げんき]そうな人[ひと]ですね。", es: "Es una persona que parece estar bien." }
              ],
              excepciones: "La excepción vuelve a ser いい → よさそうな.",
              errores: "Olvidar el な."
          },
          {
            id: "C3A3",
            patron: "S (ふつうけい) そうです (Rumor)",
            significado: "Dicen que... / Se rumorea que...",
            forma: "Verbo/Adjetivo/Sustantivo en forma llana + そうです",
              explicacion: "Transmite información que has oído o leído. Con sustantivos y adjetivos な en presente afirmativo, se usa だそうです. Con verbos y adjetivos い, se usa la forma llana directamente.",
              ejemplos: [
                { jp: "明日[あした]は雨[あめ]が降[ふ]るそうです。", es: "Dicen que mañana lloverá." },
                { jp: "彼[かれ]は学生[がくせい]だそうです。", es: "Dicen que él es estudiante." },
                { jp: "これは日本[にほん]で一番[いちばん]古[ふる]いマンガだそうです。", es: "Dicen que este es el manga más antiguo de Japón." },
                { jp: "寿司[すし]は冬[ふゆ]に食[た]べるとおいしいそうです。", es: "Dicen que el sushi está delicioso cuando se come en invierno." }
              ],
              excepciones: "Si la información es fiable, puedes usar 〜ということです.",
              errores: "Confundirlo con la apariencia."
          },
          {
            id: "C3A5",
            patron: "V-そうです／V-そうな N",
            significado: "Parece que va a... / Parece que está...",
            forma: "Verbo en forma ます (sin ます) + そうです / そうな + Sustantivo",
              explicacion: "Expresa una impresión visual sobre una acción que está a punto de ocurrir o un estado.",
              ejemplos: [
                { jp: "雨[あめ]が降[ふ]りそうです。", es: "Parece que va a llover." },
                { jp: "このケーキは美味[おい]しそうな N ですね。", es: "Este pastel parece delicioso. (Modificador de N: そうな)" },
                { jp: "今[いま]にも泣[な]きそうな顔[かお]をしています。", es: "Tiene una cara como si fuera a llorar en cualquier momento. (Modificador de N: そうな)" },
                { jp: "日本語[にほんご]のクラスに遅[おく]れそうです。", es: "Parece que voy a llegar tarde a clase de japonés." }
              ],
              excepciones: "No confundir con el rumor (〜そうです con forma llana: 降るそうです).",
              errores: "Usar la forma diccionario antes de そうです para apariencia: ✗ 降るそうです (esto es rumor)."
          },
          {
            id: "C3A6",
            patron: "N／V／イA／ナA みたいです ／ N みたいな N ／ S1はS2がS3みたいです",
            significado: "Parecer / Ser como...",
            forma: "Sustantivo / ナA (sin だ) / forma simple de verbo o イA + みたいです ／ N みたいな N",
              explicacion: "Expresa semejanza (con sustantivos) o una conjetura a partir de indicios. Registro coloquial. En S1はS2がS3みたい, S2 indica en qué aspecto S1 se parece a S3.",
              ejemplos: [
                { jp: "彼[かれ]は子供[こども]みたいです。", es: "Él parece un niño." },
                { jp: "まるで夢[ゆめ]みたいな話[はなし]ですね。", es: "Es una historia como un sueño, ¿verdad?" },
                { jp: "雨[あめ]が降[ふ]ったみたいです。", es: "Parece que ha llovido." },
                { jp: "この部屋[へや]は静[しず]かみたいです。", es: "Parece que esta habitación es tranquila." },
                { jp: "私[わたし]はわさびやマスタードみたいな辛[から]い食[た]べ物[もの]が苦手[にがて]です。", es: "No se me dan bien las comidas picantes como el wasabi o la mostaza." },
                { jp: "ベジマイトは見[み]た目[め]がジャムみたいです。", es: "El Vegemite parece mermelada por su aspecto." },
                { jp: "柴犬[しばいぬ]は性格[せいかく]が猫[ねこ]みたいです。", es: "El shiba inu tiene un carácter como de gato." }
              ],
              excepciones: "よう es más formal y cambia la unión: 子供のようだ, 静かなようだ. らしい se usa para lo que se ha oído (rumor).",
              errores: "Poner だ antes de みたい (✗ 静かだみたい) o の tras el sustantivo (✗ 子供のみたい, con este sentido)."
          },
          {
            id: "C3A7",
            patron: "イA／ナA／V-すぎます",
            significado: "Demasiado... / Exceso de...",
            forma: "Adjetivo い (quitar い) + すぎます / Adjetivo な (quitar な) + すぎます / Verbo en forma ます (sin ます) + すぎます",
              explicacion: "Indica que algo excede el límite o es demasiado.",
              ejemplos: [
                { jp: "この問題[もんだい]は難[むずか]しすぎます。", es: "Este problema es demasiado difícil." },
                { jp: "この部屋[へや]は静[しず]かすぎます。", es: "Esta habitación es demasiado silenciosa." },
                { jp: "昨日[きのう]、食[た]べすぎました。", es: "Ayer comí demasiado." }
              ],
              excepciones: "La excepción de siempre: いい → よすぎます.",
              errores: "Usar la forma diccionario antes de すぎます."
          },
          {
            id: "C3A8",
            patron: "S（forma llana）かもしれません / S（forma llana） かもしれない / S（forma llana）かも",
            significado: "Puede que... / Quizás...",
            forma: "Oración en forma diccionario + かもしれません",
              explicacion: "Expresa una posibilidad o suposición con un grado de incertidumbre. En tono llano se usa かもしれない y en informal かも",
              ejemplos: [
                { jp: "明日[あした]は雨[あめ]が降[ふ]るかもしれません。", es: "Puede que mañana llueva." },
                { jp: "彼[かれ]はもう帰[かえ]ったかもしれません。", es: "Puede que él ya se haya ido a casa." },
                { jp: "彼[かれ]はもう帰[かえ]ったかもしれない。", es: "Puede que él ya se haya ido a casa."},
                { jp: "今日[きょう]は遅[おそ]くなるかも。", es: "Puede que hoy llegue tarde."},
                { jp: "この画家[がか]は一番[いちばん]有名[ゆうめい]かもしれません。", es: "Puede que este pintor sea el más famoso." }
              ],
              excepciones: "Con adjetivos な y sustantivos se quita な／だ: 有名かもしれません (✗ 有名だかもしれません).",
              errores: "Usar la forma cortés antes de かもしれません."
          },
          {
            id: "C3A9",
            patron: "〜のではないか（〜んじゃないか）",
            significado: "¿No será que...? / ¿No es posible que...?",
            forma: "Forma diccionario + のではないか / んじゃないか",
              explicacion: "El hablante propone una hipótesis con cierta duda.",
              ejemplos: [
                { jp: "この店[みせ]は高[たか]いのではないか。", es: "¿No será que esta tienda es cara?" },
                { jp: "彼[かれ]はもう帰[かえ]ったんじゃないか。", es: "¿No será que ya se fue a casa?" }
              ],
              excepciones: "Na-adj y sustantivo requieren な.",
              errores: "Omitir el な."
          },
          {
            id: "C3A10",
            patron: "V-(られ)そう です (Apariencia de potencial)",
            significado: "Parece que se puede... / Parece que es posible...",
            forma: "Verbo en potencial + そうです (o そうな + N)",
              explicacion: "Combina el potencial con la apariencia. Se usa para expresar que algo parece factible o posible basándose en lo que ves o sabes. Muy común con verbos como 取れる, 読める, 行ける.",
              ejemplos: [
                { jp: "この本[ほん]は私[わたし]にも読[よ]めそうです。", es: "Este libro parece que yo también puedo leerlo." },
                { jp: "次[つぎ]の試験[しけん]はいい成績[せいせき]が取[と]れそうです。", es: "Parece que podré sacar una buena nota en el próximo examen." },
                { jp: "だれでも100点[てん]が取[と]れそうなテストを考[かんが]えました。", es: "Pensé en un examen que cualquiera pareciera poder aprobar con 100 puntos." },
                { jp: "次[つぎ]の試験[しけん]は、いい成績[せいせき]が取[と]れそうです。", es: "Parece que sacaré buena nota en el próximo examen." },
                { jp: "誕生日[たんじょうび]に新[あたら]しいパソコンを買[か]ってもらえそうです。", es: "Parece que me comprarán un ordenador por mi cumpleaños." },
                { jp: "これは私[わたし]にも読[よ]めそうな本[ほん]です。", es: "Este es un libro que parece que hasta yo podré leer." },
                { jp: "誰[だれ]でも100点[てん]が取[と]れそうな日本語[にほんご]のテストを考[かんが]えました。", es: "He ideado un examen de japonés en el que parece que cualquiera puede sacar un 100." }
              ],
              excepciones: "La forma そうな se usa para modificar sustantivos (読めそうな本).",
              errores: "Usar la forma diccionario en lugar del potencial (✗ 読むそうです)."
          }
        ]
      }
    ]
  },
  {
    categoria: "4. La Oración Compleja (Conectores Lógicos)",
    subcategorias: [
      {
        nombre: "Causa y Contraste",
        usos: [
          {
            id: "C4C1",
            patron: "S1 から、S2",
            significado: "Como... / Porque... (Causa subjetiva)",
            forma: "Oración 1 (forma diccionario o cortés) + から、Oración 2",
              explicacion: "Indica causa o razón. Es más subjetivo que ので y se usa mucho para dar excusas o justificar una opinión personal.",
              ejemplos: [
                { jp: "時間[じかん]がないから、行[い]きません。", es: "Como no tengo tiempo, no voy." },
                { jp: "美味[おい]しいから、食[た]べてみてください。", es: "Como está delicioso, pruébalo." },
                { jp: "駅[えき]が近[ちか]くて便利[べんり]だから、そのマンションにしました。", es: "Como la estación está cerca y es cómodo, me decidí por ese piso." },
                { jp: "昨日[きのう]ドーナツを食[た]べ過[す]ぎたから、今[いま]は甘[あま]いものは食[た]べたくないです。", es: "Como ayer me pasé con los donuts, ahora no quiero comer dulce." },
                { jp: "駅[えき]は少[すこ]し遠[とお]いけど、いい家[いえ]があったから、決[き]めました。", es: "La estación está un poco lejos, pero había una buena casa, así que me decidí." }
              ],
              excepciones: "Puede ir al final de la frase para dar una excusa.",
              errores: "Usar から para causas objetivas en lenguaje escrito formal."
          },
          {
            id: "C4C2",
            patron: "S1 ので、S2",
            significado: "Como... / Porque... (Causa objetiva)",
            forma: "Oración 1 (forma diccionario o cortés) + ので、Oración 2",
              explicacion: "Indica causa o razón. A diferencia de から, ので es más objetivo y suave, por lo que se usa para dar explicaciones lógicas, excusas formales o cuando quieres sonar educado.",
              ejemplos: [
                { jp: "雨[あめ]が降[ふ]っているので、行[い]きません。", es: "Como está lloviendo, no iré." },
                { jp: "用事[ようじ]があるので、先[さき]に帰[かえ]ります。", es: "Como tengo cosas que hacer, me iré antes." }
              ],
              excepciones: "Con sustantivos y adjetivos な en presente afirmativo, se usa なので (ej. 学生なので).",
              errores: "Usarlo con peticiones directas o mandatos (para eso se usa から)."
          },
          {
            id: "C4C3",
            patron: "V／イA けど／ナA・N だけど、S2",
            significado: "Pero / Aunque... (Coloquial)",
            forma: "Verbo o adjetivo い en forma simple + けど / ナA (sin な) o sustantivo + だけど / cortés: ですけど, ますけど",
              explicacion: "Conecta dos oraciones contrastantes. Es la versión informal de 'が'.",
              ejemplos: [
                { jp: "この部屋[へや]は広[ひろ]いけど、古[ふる]いです。", es: "Esta habitación es amplia, pero es vieja." },
                { jp: "彼[かれ]は静[しず]かだけど、面白[おもしろ]いです。", es: "Él es tranquilo, pero es interesante." },
                { jp: "学生[がくせい]だけど、お金[かね]がありません。", es: "Soy estudiante, pero no tengo dinero." },
                { jp: "ワンピースのドラマは面白[おもしろ]いけど、漫画[まんが]と違[ちが]うから、まあまあですね。", es: "La serie de One Piece es entretenida, pero como es distinta del manga, está regular." }
              ],
              excepciones: "En lenguaje formal, se usa が en lugar de けど.",
              errores: "Olvidar el だ en adjetivos な y sustantivos."
          },
          {
            id: "C4C4",
            patron: "S1 が、S2",
            significado: "Pero / Sin embargo (Formal)",
            forma: "Oración 1 + が、Oración 2",
              explicacion: "Es la versión formal de けど. También se puede usar para suavizar una negativa o una petición.",
              ejemplos: [
                { jp: "日本語[にほんご]は難[むずか]しいですが、面白[おもしろ]いです。", es: "El japonés es difícil, pero es interesante." },
                { jp: "すみませんが、水[みず]をください。", es: "Disculpe, pero deme agua." }
              ],
              excepciones: "No se usa para un simple 'y'.",
              errores: "Usarlo en contextos demasiado informales."
          },
          {
            id: "C4C5",
            patron: "V-ても／イA-くても／ナA・N でも＿＿＿（否定：〜なくても）",
            significado: "Aunque... / Incluso si...",
            forma: "Verbo en forma て + も / イA (quitar い) + くても / ナA (sin な) o sustantivo + でも",
              explicacion: "Expresa una condición que no cambia el resultado de la segunda parte.",
              ejemplos: [
                { jp: "高[たか]くても、買[か]います。", es: "Aunque sea caro, lo compraré." },
                { jp: "雨[あめ]でも、試合[しあい]をします。", es: "Aunque llueva, jugaremos el partido." },
                { jp: "安[やす]くなくても、いい物[もの]は買[か]います。", es: "Aunque no sea barato, compro las cosas buenas." },
                { jp: "便利[べんり]でも、高[たか]いのは買[か]いません。", es: "Aunque sea práctico, no compro lo caro." },
                { jp: "有名[ゆうめい]じゃなくても、おいしい店[みせ]はたくさんあります。", es: "Aunque no sean famosos, hay muchos restaurantes buenos." },
                { jp: "雨[あめ]が降[ふ]っても、洗濯[せんたく]します。", es: "Aunque llueva, haré la colada." },
                { jp: "安[やす]くても、私[わたし]はグループ旅行[りょこう]が嫌[きら]いです。", es: "Aunque sean baratos, no me gustan los viajes en grupo." },
                { jp: "便利[べんり]でも、パソコンを使[つか]いません。", es: "Aunque sea práctico, no uso el ordenador." },
                { jp: "日曜日[にちようび]でも、働[はたら]きます。", es: "Aunque sea domingo, trabajo." },
                { jp: "雨[あめ]が降[ふ]っても、花火大会[はなびたいかい]は中止[ちゅうし]しません。", es: "Aunque llueva, no se suspenden los fuegos artificiales." }
              ],
              excepciones: "いい es irregular: よくても. Negativo: V-なくても, イA-くなくても, ナA・N じゃなくても (coloquial) o でなくても (más formal).",
              errores: "Usar la forma normal con ても: ✗ 高いても."
          },
          {
            id: "C4C6",
            patron: "S1 のに、S2",
            significado: "A pesar de que... / Aunque... (con queja o sorpresa)",
            forma: "Oración 1 (forma diccionario) + のに、Oración 2",
              explicacion: "Expresa una contradicción con un matiz de queja, decepción o sorpresa. A diferencia de が o けど, のに siempre conlleva una carga emocional.",
              ejemplos: [
                { jp: "一生懸命[いっしょうけんめい]勉強[べんきょう]したのに、テストに落[お]ちました。", es: "A pesar de que estudié duro, suspendí el examen." },
                { jp: "薬[くすり]を飲[の]んだのに、まだ頭[あたま]が痛[いた]いです。", es: "A pesar de que me tomé la medicina, todavía me duele la cabeza." }
              ],
              excepciones: "Con sustantivos y adjetivos な en presente afirmativo se usa なのに.",
              errores: "Usarlo para simples contrastes sin emoción (para eso se usa が o けど)."
          },
          {
            id: "C4C7",
            patron: "S けど／ですが／て……",
            significado: "Frase inacabada",
            forma: "Oración + けど / ですが, o forma て (también なくて), sin oración principal",
            explicacion: "Se deja sin decir lo que el interlocutor puede deducir. Con けど o ですが suele esperarse una respuesta o ayuda; con て queda en el aire una queja o preocupación.",
            ejemplos: [
              { jp: "いろいろ探[さが]しているんですけど……。", es: "Estoy buscando por todas partes, pero..." },
              { jp: "うちの子[こ]が勉強[べんきょう]しなくて……。", es: "Es que mi hijo no estudia..." }
            ],
            excepciones: "ですが suena más formal que けど.",
            errores: "Pensar que falta algo: la frase es correcta así."
          },
        ]
      },
      {
        nombre: "Listas y Citas",
        usos: [
          {
            id: "C4L1",
            patron: "V-たり して、＿＿＿",
            significado: "Hacer cosas como... y (etcétera)",
            forma: "Verbo en forma た + り + して、Oración 2",
              explicacion: "Variante de 〜たり〜たりします. Se usa cuando se da un solo ejemplo de una acción para luego continuar la frase.",
              ejemplos: [
                { jp: "休[やす]みの日[ひ]は、映画[えいが]を見[み]たりして、過[す]ごします。", es: "Los días de descanso los paso haciendo cosas como ver películas." },
                { jp: "週末[しゅうまつ]は、掃除[そうじ]をしたりして、ゆっくり休[やす]みます。", es: "Los fines de semana hago cosas como limpiar y descanso tranquilamente." },
                { jp: "日本[にほん]のクリスマスは、ケンタッキーを食[た]べたり、プレゼントをもらったりして、お祝[いわ]いします。", es: "En la Navidad japonesa se celebra comiendo pollo frito y recibiendo regalos, entre otras cosas." }
              ],
              excepciones: "Se suele usar con el verbo する en forma て (して).",
              errores: "Usarlo con el verbo ます directamente."
          },
          {
            id: "C4L2",
            patron: "S（forma llana）と おもいます",
            significado: "Creo que... / Pienso que...",
            forma: "Oración en forma llana + と 思います",
              explicacion: "Expresa una opinión o suposición personal de forma suave.",
              ejemplos: [
                { jp: "明日[あした]は雨[あめ]が降[ふ]ると思[おも]います。", es: "Creo que mañana lloverá." },
                { jp: "この本[ほん]は面白[おもしろ]いと思[おも]います。", es: "Pienso que este libro es interesante." }
              ],
              excepciones: "En negativo: 〜とは思いません.",
              errores: "Usar la forma cortés antes de と."
          },
          {
            id: "C4L3",
            patron: "S（forma llana）と／って いっていました",
            significado: "Dijo que... / Estaba diciendo que...",
            forma: "Oración en forma llana + と (o って en informal) + 言っていました",
              explicacion: "Transmite lo que otra persona dijo. En el habla coloquial, と se sustituye por って.",
              ejemplos: [
                { jp: "田中[たなか]さんは明日[あした]来[く]ると言[い]っていました。", es: "Tanaka dijo que vendría mañana." },
                { jp: "先生[せんせい]は試験[しけん]は難[むずか]しいと言[い]っていました。", es: "El profesor dijo que el examen sería difícil." },
                { jp: "テレビで面白[おもしろ]い試合[しあい]になるって言[い]っていましたよ。", es: "En la tele decían que sería un partido interesante. (Informal: って)" }
              ],
              excepciones: "Para citas directas, se usa 「...」と言いました.",
              errores: "Usar la forma cortés antes de と."
          },
          {
            id: "C4L4",
            patron: "〜ということです (Reporte)",
            significado: "Dicen que... / Quiere decir que...",
            forma: "Oración en forma llana + ということです",
              explicacion: "Reporta información de tercera persona o explica el significado de algo de forma formal.",
              ejemplos: [
                { jp: "明日[あした]は雨[あめ]だということです。", es: "Dicen que mañana lloverá." },
                { jp: "つまり、行[い]かないということですね。", es: "Es decir, que no vas, ¿no?" }
              ],
              excepciones: "La forma 〜とのことです es aún más formal.",
              errores: "Usarlo para experiencias propias directas."
          },
          {
            id: "C4L5",
            patron: "S（forma llana）か、しっていますか／わかりますか",
            significado: "¿Sabes...? / ¿Entiendes...?",
            forma: "Oración interrogativa (forma llana) + か (o かどうか) + しっていますか / わかりますか",
              explicacion: "Pregunta si alguien sabe o entiende algo. Si la frase lleva una palabra interrogativa (いつ, どこ, 何), se usa か. Si no la lleva y quieres decir 'si... o no', se usa かどうか.",
              ejemplos: [
                { jp: "田中[たなか]さんがどこにいるか、知[し]っていますか。", es: "¿Sabes dónde está el señor Tanaka?" },
                { jp: "この言葉[ことば]の意味[いみ]が分[わ]かりますか。", es: "¿Entiendes el significado de esta palabra?" },
                { jp: "明日[あした]、雨[あめ]が降[ふ]るかどうか、分[わ]かりません。", es: "No sé si lloverá mañana o no." }
              ],
              excepciones: "En negativo se usa 知りません o 分かりません.",
              errores: "Usar かどうか con palabras interrogativas (✗ どこかどうか)."
          },
          {
            id: "C4L6",
            patron: "S（forma llana）んです／んだ",
            significado: "Es que... / La razón es que... (Explicación o contexto)",
            forma: "Forma llana + んです (o んだ en informal)",
              explicacion: "Se usa para dar una explicación, justificar una situación o pedir contexto. A menudo se usa cuando la situación requiere una explicación (como disculparse o informar de algo que no es obvio). En habla coloquial se usa んだ o んだよ.",
              ejemplos: [
                { jp: "エアコンが動[うご]かなくなったんです。", es: "Es que el aire acondicionado ha dejado de funcionar." },
                { jp: "どうしたんですか？", es: "¿Qué te pasa? / ¿Qué ha ocurrido?" },
                { jp: "実[じつ]は明日[あした]の試合[しあい]、行[い]けなくなったんです。", es: "En realidad, no puedo ir al partido de mañana." }
              ],
              excepciones: "Con adjetivos な y sustantivos, se añade な (ej. 学生なんです).",
              errores: "Usarlo en respuestas neutras donde no se requiere explicación."
          }
        ]
      },
      {
        nombre: "Formas Corteses y Negación",
        usos: [
          {
            id: "C4F1",
            patron: "N／イA／ナA-です／でした／V-ます／ました (Repaso cortés)",
            significado: "Formas corteses (Presente/Pasado, Afirmativo/Negativo)",
            forma: "Sustantivo/Adjetivo + です / でした / じゃないです / じゃなかったです",
              explicacion: "Consolidación de la conjugación básica cortés.",
              ejemplos: [
                { jp: "学生[がくせい]です。", es: "Soy estudiante." },
                { jp: "学生[がくせい]でした。", es: "Era estudiante." },
                { jp: "この本[ほん]は面白[おもしろ]いです。", es: "Este libro es interesante." },
                { jp: "公園[こうえん]は静[しず]かでした。", es: "El parque estaba tranquilo." },
                { jp: "毎朝[まいあさ]コーヒーを飲[の]みます。", es: "Todas las mañanas tomo café." },
                { jp: "昨日[きのう]、映画[えいが]を見[み]ました。", es: "Ayer vi una película." }
              ],
              excepciones: "Los verbos NO usan です para conjugar.",
              errores: "Mezclar la forma llana con la cortés."
          },
          {
            id: "C4F2",
            patron: "＿＿＿ないです／＿＿＿ありません",
            significado: "Negación cortés (〜ないです / 〜ません)",
            forma: "Verbo: forma ない + です / ます → ません. イA: くないです / くありません. ナA・N: じゃないです / じゃありません. Pasado: なかったです / ませんでした; con adjetivos y sustantivos, なかったです / ありませんでした",
              explicacion: "Las formas con ないです son algo más coloquiales; las formas con ません son más formales. ありません equivale a ないです.",
              ejemplos: [
                { jp: "肉[にく]を食[た]べないです。", es: "No como carne. (ないです)" },
                { jp: "今日[きょう]は時間[じかん]がありません。", es: "Hoy no tengo tiempo." },
                { jp: "彼[かれ]は先生[せんせい]じゃありません。", es: "Él no es profesor." },
                { jp: "ラーメンは毎日[まいにち]食[た]べても飽[あ]きないです。", es: "No me canso del ramen aunque lo coma a diario." },
                { jp: "子供[こども]の時[とき]から、タマネギが好[す]きじゃなかったです。", es: "Desde pequeño no me gustaba la cebolla." },
                { jp: "子供[こども]の時[とき]から、タマネギが好[す]きじゃありませんでした。", es: "Desde pequeño no me gustaba la cebolla. (Más formal)" }
              ],
              excepciones: "ありません es la forma negativa de あります.",
              errores: "Mezclar formas: ✗ 食べませんです."
          },
          {
            id: "C4F3",
            patron: "〜くないですか／〜すぎませんか",
            significado: "¿No te parece que...? (opinión suave)",
            forma: "イA-くないですか / イA・ナA・V + すぎませんか",
            explicacion: "Pregunta en negativo para dar una opinión con suavidad y buscar el acuerdo del interlocutor.",
            ejemplos: [
              { jp: "うどんは外国[がいこく]の人[ひと]には、味[あじ]が薄[うす]くないですか。", es: "¿No les resulta el udon un poco soso a los extranjeros?" },
              { jp: "スペインは、晩[ばん]ご飯[はん]の時間[じかん]が遅[おそ]すぎませんか。", es: "¿No se cena demasiado tarde en España?" }
            ],
            excepciones: "すぎる se conjuga como un verbo del grupo 2: すぎません, no すぎくない.",
            errores: "Entenderla como una negación: 薄くないですか sugiere que sí está soso."
          }
        ]
      }
    ]
  },
  {
    categoria: "5. Condicionales (El 'Si...')",
    subcategorias: [
      {
        nombre: "Condicionales Básicos (と, たら, なら)",
        usos: [
                    {
            id: "C5C1",
            patron: "V-と (Condicional natural)",
            significado: "Si / Cuando... (Consecuencia inevitable)",
            forma: "Verbo en forma diccionario + と / Verbo en forma ない + と",
              explicacion: "Expresa una consecuencia automática o natural. Si pasa A, inevitablemente pasa B. Muy usado para dar direcciones. También se usa con la forma negativa (V-ない + と) para indicar 'si no haces A, pasa B'.",
              ejemplos: [
                { jp: "春[はる]になると、桜[さくら]が咲[さ]きます。", es: "Cuando llega la primavera, florecen los cerezos." },
                { jp: "このボタンを押[お]すと、ドアが開[あ]きます。", es: "Si presionas este botón, la puerta se abre." },
                { jp: "薬[くすり]を飲[の]まないと、治[なお]りません。", es: "Si no tomas la medicina, no te curarás." }
              ],
              excepciones: "No se puede usar con intenciones, deseos o peticiones en la segunda parte.",
              errores: "Usarlo para invitaciones: ✗ 時間があると、映画を見ますか."
          },
          {
            id: "C5C2",
            patron: "V-たら (Condicional de situación)",
            significado: "Si / Cuando... (Hipótesis)",
            forma: "Verbo en forma た + ら",
              explicacion: "El condicional más versátil. Se puede usar con intenciones, sugerencias o peticiones en la segunda parte.",
              ejemplos: [
                { jp: "雨[あめ]が降[ふ]ったら、行[い]きません。", es: "Si llueve, no iré." },
                { jp: "時間[じかん]があったら、映画[えいが]を見[み]ましょう。", es: "Si tienes tiempo, veamos una película." },
                { jp: "大阪[おおさか]に行[い]ったら、たこ焼[や]きを食[た]べてください。", es: "Cuando vayas a Osaka, come takoyaki." }
              ],
              excepciones: "También sirve para descubrimientos en el pasado. No sirve si la segunda acción ocurre antes que la primera: 日本に行くなら、カメラを買ったほうがいいです (se compra antes de ir). Tampoco es lo propio en escritura formal ni en refranes. En conversación, ante la duda, suele funcionar.",
              errores: "✗ 日本に行ったら、カメラを買ったほうがいいです, si se quiere decir antes del viaje (significa comprarla una vez allí). Olvidar la ら final."
          },
          {
            id: "C5C3",
            patron: "N なら / V-のなら",
            significado: "Si es el caso de que... / Hablando de...",
            forma: "Sustantivo / Verbo en forma llana + なら",
              explicacion: "Da una recomendación o consejo basado en lo que acaba de decir la otra persona.",
              ejemplos: [
                { jp: "日本[にほん]に行[い]くなら、京都[きょうと]がおすすめです。", es: "Si vas a Japón, te recomiendo Kioto." },
                { jp: "京都[きょうと]なら、この季節[きせつ]が一番[いちばん]きれいです。", es: "Si hablamos de Kioto, esta es la mejor época." },
                { jp: "疲[つか]れているのなら、休[やす]んでください。", es: "Si estás cansado, descansa." }
              ],
              excepciones: "También se usa para expresar una condición hipotética.",
              errores: "Usarlo como un simple 'si' condicional."
          }
        ]
      },
      {
        nombre: "Condicionales Formales (ば, とすると)",
        usos: [
          {
            id: "C5F1",
            patron: "V-ば (Condicional formal)",
            significado: "Si... (Condición necesaria)",
            forma: "Grupo 1: U→E + ば / Grupo 2: quitar る + れば / Irregulares: すれば, くれば",
              explicacion: "Condición necesaria, habitual en escritura formal y refranes. Si la primera parte es una acción, la segunda no admite bien peticiones, deseos ni intenciones; sí los admite si es un estado (adjetivo, ある, いる, potencial o negativo).",
              ejemplos: [
                { jp: "時間[じかん]があれば、旅行[りょこう]に行[い]きたいです。", es: "Si tengo tiempo, quiero ir de viaje." },
                { jp: "お金[かね]がなければ、買[か]えません。", es: "Si no tengo dinero, no puedo comprar." },
                { jp: "もっと広[ひろ]い部屋[へや]が見[み]つかれば、引[ひ]っ越[こ]します。", es: "Si encontrase una habitación más grande, me mudaría." },
                { jp: "日本語[にほんご]をたくさん練習[れんしゅう]すれば、上手[じょうず]になります。", es: "Si practicas mucho japonés, mejorarás." },
                { jp: "入場料[にゅうじょうりょう]がもっと安[やす]ければ、毎日[まいにち]ディズニーランドに行[い]きたいです。", es: "Si la entrada fuera más barata, querría ir a Disneyland cada día." }
              ],
              excepciones: "Con adjetivos: い→ければ, な→ならば.",
              errores: "✗ 大阪に行けば、たこ焼きを食べてください。 Para pedir algo tras una acción, usar たら."
          },
          {
            id: "C5F2",
            patron: "V-ば〜ほど",
            significado: "Cuanto más... más...",
            forma: "Verbo en forma ば + Verbo en forma diccionario + ほど",
              explicacion: "Relación proporcional. A medida que A aumenta, B también lo hace.",
              ejemplos: [
                { jp: "日本語[にほんご]は勉強[べんきょう]すればするほど、難[むずか]しくなります。", es: "Cuanto más estudio japonés, más difícil se vuelve." },
                { jp: "高[たか]ければ高[たか]いほど、品質[ひんしつ]がいいです。", es: "Cuanto más caro, mejor es la calidad." }
              ],
              excepciones: "Con adjetivos: 高ければ高いほど.",
              errores: "Usar verbos diferentes: ✗ 食べれば飲むほど."
          },
          {
            id: "C5F3",
            patron: "V-とすると / V-としたら",
            significado: "Suponiendo que... / Si asumimos que...",
            forma: "Verbo en forma diccionario + とすると / としたら",
              explicacion: "Para hacer una suposición hipotética.",
              ejemplos: [
                { jp: "もし、宝[たから]くじが当[あ]たったとしたら、何[なに]をしますか。", es: "Si te tocara la lotería, ¿qué harías?" },
                { jp: "明日[あした]、雨[あめ]が降[ふ]るとしたら、試合[しあい]は中止[ちゅうし]です。", es: "Suponiendo que mañana llueva, el partido se cancela." },
                { jp: "今[いま]から出[で]るとすると、9時[じ]には着[つ]きます。", es: "Si salimos ahora, llegaremos a las 9." }
              ],
              excepciones: "としたら es más coloquial.",
              errores: "Usarlo para hechos reales."
          }
        ]
      }
    ]
  },
  {
    categoria: "6. La Voz y la Dirección (Pasiva, Causativa y Favores)",
    subcategorias: [
      {
        nombre: "Voz Pasiva y Causativa",
        usos: [
          {
            id: "C6V1",
            patron: "V-(ら) れます (Voz Pasiva)",
            significado: "Ser hecho / Sufrir una acción",
            forma: "Grupo 1: U→A+れます / Grupo 2: quitar る+られます / Irregulares: されます, こられます",
              explicacion: "El sujeto recibe la acción de otra persona. Se usa mucho para molestias (pasiva de sufrimiento). También se usa para hechos históricos (donde no importa el agente) y para acciones habituales o estados (V-られています). El agente que realiza la acción lleva la partícula に (o によって si es el creador de una obra o invento).",
              ejemplos: [
                { jp: "先生[せんせい]に褒[ほ]められました。", es: "Fui elogiado por el profesor." },
                { jp: "雨[あめ]に降[ふ]られました。", es: "Me llovió encima." },
                { jp: "京都[きょうと]は8世紀[せいき]の終[お]わりに作[つく]られました。", es: "Kioto fue construida a finales del siglo VIII. (Hecho histórico)" },
                { jp: "「ドンキホーテ」はセルバンテスによって書[か]かれました。", es: "Don Quijote fue escrito por Cervantes. (Agente con によって)" },
                { jp: "この本[ほん]は世界中[せかいじゅう]で読[よ]まれています。", es: "Este libro es leído en todo el mundo. (Estado habitual)" },
                { jp: "紫式部[むらさきしきぶ]は日本[にほん]の有名[ゆうめい]な作家[さっか]として、よく知[し]られています。", es: "Murasaki Shikibu es muy conocida como una famosa escritora japonesa. (Reconocimiento)" }
              ],
              excepciones: "El agente que realiza la acción lleva la partícula に (o によって en contextos formales o para creadores).",
              errores: "Olvidar la partícula に: ✗ 先生が褒められました. Usar に en lugar de によって para un creador: ✗ セルバンテスに書かれました (aunque es aceptable en algunos contextos, によって es más preciso)."
          },
          {
            id: "C6V2",
            patron: "V-(さ) せます (Voz Causativa)",
            significado: "Hacer que alguien haga / Dejar que haga",
            forma: "Grupo 1: U→A+せます / Grupo 2: る→させます / Irregulares: させます, こさせます",
              explicacion: "El sujeto obliga o permite a otro hacer algo.",
              ejemplos: [
                { jp: "先生[せんせい]は学生[がくせい]に本[ほん]を読[よ]ませました。", es: "El profesor hizo leer el libro a los estudiantes." },
                { jp: "子供[こども]に好[す]きなものを食[た]べさせました。", es: "Dejé que mi hijo comiera lo que quisiera." }
              ],
              excepciones: "La persona que recibe la acción lleva に (o を con transitivos).",
              errores: "Usar を con intransitivos: ✗ 学生を走らせました."
          },
          {
            id: "C6V3",
            patron: "V-(さ) せて ください",
            significado: "Por favor, déjame hacer... / Permíteme hacer...",
            forma: "Verbo en forma causativa + て + ください",
              explicacion: "Pedir permiso para hacer algo uno mismo de forma educada.",
              ejemplos: [
                { jp: "トイレに行[い]かせてください。", es: "Por favor, déjeme ir al baño." },
                { jp: "少[すこ]し考[かんが]えさせてください。", es: "Por favor, déjeme pensarlo un poco." }
              ],
              excepciones: "Más formal: させていただけませんか.",
              errores: "Confundirlo con てください."
          },
          {
            id: "C6V4",
            patron: "V-(さ) せて いただきます",
            significado: "Permítame hacer... (Humilde)",
            forma: "Verbo en forma causativa + て + いただきます",
              explicacion: "Expresa humildemente que uno va a realizar una acción.",
              ejemplos: [
                { jp: "では、説明[せつめい]させていただきます。", es: "Permítame que le explique." }
              ],
              excepciones: "También existe させてもらいます.",
              errores: "Usarlo para acciones de otras personas."
          },
          {
            id: "C6V5",
            patron: "A は B に V-(ら) れます／A は B に N を V-(ら) れます",
            significado: "Sufrir que alguien haga algo a una parte de mi cuerpo o a algo mío",
            forma: "A (víctima) は + B (agente) に + (N を) + Verbo pasivo",
              explicacion: "Se usa cuando alguien (B) realiza una acción que afecta al sujeto (A), ya sea directamente o a través de una posesión o algo que le concierne. El objeto (N) puede ser una parte del cuerpo, una posesión o algo que se le pregunta o hace indirectamente.",
              ejemplos: [
                { jp: "私[わたし]は友達[ともだち]に足[あし]を踏[ふ]まれました。", es: "Mi amigo me pisó el pie." },
                { jp: "私[わたし]は泥棒[どろぼう]に財布[さいふ]を盗[ぬす]まれました。", es: "El ladrón me robó la cartera." },
                { jp: "昨日[きのう]、雨[あめ]に降[ふ]られました。", es: "Ayer me pilló la lluvia." },
                { jp: "私[わたし]は姉[あね]にパソコンを壊[こわ]されました。", es: "Mi hermana me rompió el ordenador." },
                { jp: "私[わたし]は知[し]らない人[ひと]に道[みち]を聞[き]かれました。", es: "Un desconocido me preguntó el camino." }
              ],
              excepciones: "El agente siempre lleva la partícula に.",
              errores: "Usar la partícula が para la parte del cuerpo: ✗ 足が踏まれました."
          }
        ]
      },
      {
        nombre: "Dar y Recibir Favores",
        usos: [
          {
            id: "C6D1",
            patron: "A は B に C を あげます",
            significado: "Dar (desde la perspectiva de A)",
            forma: "A (dador) は B (receptor) に C (objeto) を あげます",
              explicacion: "Indica que alguien da algo a otra persona.",
              ejemplos: [
                { jp: "私[わたし]は友達[ともだち]に本[ほん]をあげました。", es: "Le di un libro a mi amigo." }
              ],
              excepciones: "Si el receptor es un animal o alguien inferior, se usa やります.",
              errores: "Usarlo si el dador soy yo y el receptor es mi superior."
          },
          {
            id: "C6D2",
            patron: "B は A に／から C を もらいます",
            significado: "Recibir (desde la perspectiva de B)",
            forma: "B (receptor) は A (dador) に/から C (objeto) を もらいます",
              explicacion: "Indica que alguien recibe algo de otra persona.",
              ejemplos: [
                { jp: "私[わたし]は友達[ともだち]にプレゼントをもらいました。", es: "Recibí un regalo de mi amigo." },
                { jp: "私[わたし]は母[はは]から手紙[てがみ]をもらいました。", es: "Recibí una carta de mi madre." }
              ],
              excepciones: "に y から son intercambiables en la mayoría de los casos.",
              errores: "Usarlo si yo soy el dador."
          },
          {
            id: "C6D3",
            patron: "N（ひと）は／が V-て くれます",
            significado: "Alguien me hace un favor a mí",
            forma: "Persona + は/が + Verbo en forma て + くれます",
              explicacion: "Otra persona hace un favor al hablante.",
              ejemplos: [
                { jp: "友達[ともだち]が私[わたし]に日本語[にほんご]を教[おし]えてくれました。", es: "Mi amigo me enseñó japonés." },
                { jp: "アニスさんが家[いえ]に呼[よ]んでくれました。", es: "Anis me invitó a su casa." },
                { jp: "パレードでミッキーが私[わたし]に手[て]を振[ふ]ってくれました。", es: "En el desfile Mickey me saludó con la mano." },
                { jp: "友達[ともだち]が私[わたし]にジュースを買[か]ってくれました。", es: "Mi amigo me trajo un zumo (sin pedírselo)." },
                { jp: "ルームメイトにケーキを食[た]べられました。", es: "Mi compañero de piso se me comió la tarta. (Queja: pasiva)" }
              ],
              excepciones: "Forma honorífica: くださいます. Suele indicar iniciativa del otro (tendencia, no regla).",
              errores: "✗ 私が友達に教えてくれました. Si es una queja, てくれる no vale: ルームメイトが私のケーキを食べてくれました suena a favor."
          },
          {
            id: "C6D4",
            patron: "N（ひと）に V-て もらいます",
            significado: "Recibir un favor de alguien",
            forma: "Persona (receptor) + は + Persona (dador) + に + Verbo en forma て + もらいます",
              explicacion: "El hablante recibe un favor.",
              ejemplos: [
                { jp: "私[わたし]は彼[かれ]に日本語[にほんご]を教[おし]えてもらいました。", es: "Recibí el favor de que él me enseñara japonés." },
                { jp: "アニスさんに通訳[つうやく]してもらいました。", es: "Anis me hizo de intérprete." },
                { jp: "私[わたし]は友達[ともだち]に分[わ]からないスペイン語[ご]を教[おし]えてもらいました。", es: "Mi amigo me explicó el español que no entendía." },
                { jp: "私[わたし]は友達[ともだち]にジュースを買[か]ってもらいました。", es: "Mi amigo me compró un zumo (se lo pedí)." }
              ],
              excepciones: "Forma humilde: いただきます. Suele indicar que hubo petición, directa o indirecta (tendencia, no regla).",
              errores: "Usarlo cuando yo hago el favor."
          },
          {
            id: "C6D5",
            patron: "V-てあげる／くれる (Favor a una persona con を)",
            significado: "Hacer un favor en el que la persona beneficiada va con を",
            forma: "Verbo en forma て (送る, 呼ぶ, 手伝う…) + あげる／くれる",
              explicacion: "La partícula de la persona depende del verbo. に: 教える, 貸す, 料理を作る. を: 手伝う, 連れて行く, 迎えに行く. の, cuando se ayuda con algo suyo: 弟の宿題を手伝う.",
              ejemplos: [
                { jp: "彼女[かのじょ]は友達[ともだち]を駅[えき]まで送[おく]ってあげました。", es: "Ella llevó a su amiga a la estación." },
                { jp: "アニスさんが家[いえ]に呼[よ]んでくれました。", es: "Anis me invitó a su casa." },
                { jp: "私[わたし]はハビビにクッキーを買[か]ってあげました。", es: "Le compré galletas a Habibi." },
                { jp: "弟[おとうと]の宿題[しゅくだい]を手伝[てつだ]ってあげました。", es: "Ayudé a mi hermano pequeño con sus deberes." }
              ],
              excepciones: "Si el favor lo hago yo, uso あげる. Si lo hace otro por mí, uso くれる.",
              errores: "Usar くれる cuando el que hace el favor soy yo (✗ 私が友達を送ってくれました → ✓ 私が友達を送ってあげました)."
          },
          {
            id: "C6D6",
            patron: "N（ひと）は／が C を くれます",
            significado: "Alguien me da algo (a mí o a mi grupo)",
            forma: "Persona + は/が + (私に) + Objeto + を + くれます",
              explicacion: "Indica que otra persona da algo al hablante (o a su grupo cercano). El sujeto es siempre el dador, y el receptor (yo) no se marca con に si es obvio, o se usa 私に si hay ambigüedad.",
              ejemplos: [
                { jp: "友達[ともだち]が本[ほん]をくれました。", es: "Mi amigo me dio un libro." },
                { jp: "母[はは]がお金[かね]をくれました。", es: "Mi madre me dio dinero." },
                { jp: "母[はは]は私[わたし]にマフラーをくれました。", es: "Mi madre me dio una bufanda." },
                { jp: "友達[ともだち]は妹[いもうと]にマフラーをくれました。", es: "Un amigo le dio una bufanda a mi hermana pequeña." }
              ],
              excepciones: "くれる va de fuera (外) hacia mí o los míos (内). De mí hacia fuera, o entre ajenos, se usa あげる. Entre familiares lo neutro es あげる; くれる indica que me pongo del lado de quien recibe.",
              errores: "✗ 友達は私にプレゼントをあげました → ✓ くれました. ✗ 私が友達に本をくれました → ✓ あげました."
          }
        ]
      }
    ]
  },
  {
    categoria: "7. Cantidades, Comparaciones y Definiciones",
    subcategorias: [
      {
        nombre: "Cantidades y Distribución",
        usos: [
          {
            id: "C7Q1",
            patron: "N（かず cantidad）ずつ",
            significado: "Cada uno / En cantidades de...",
            forma: "Cantidad + ずつ",
              explicacion: "Se usa para indicar que algo se reparte en cantidades iguales o que se hace de forma repetida.",
              ejemplos: [
                { jp: "一人[ひとり]に2つずつあげます。", es: "Daré 2 a cada persona." },
                { jp: "毎日[まいにち]、少[すこ]しずつ日本語[にほんご]を勉強[べんきょう]しています。", es: "Estudio japonés poco a poco (un poco cada día)." }
              ],
              excepciones: "También se usa con adverbios como 少し.",
              errores: "Usarlo con el contador en lugar de la cantidad."
          },
          {
            id: "C7Q2",
            patron: "N（かず cantidad）で ＋ V",
            significado: "Entre X personas / En grupos de X",
            forma: "Cantidad + で + Verbo",
              explicacion: "Indica el número de personas que realizan una acción de forma conjunta, o el precio total de un grupo de cosas.",
              ejemplos: [
                { jp: "3人[にん]で映画[えいが]を見[み]に行[い]きます。", es: "Vamos a ver una película entre 3 personas." },
                { jp: "このみかんは5つで300円[えん]です。", es: "Estas mandarinas son 300 yenes por 5." }
              ],
              excepciones: "No confundir con el で de medio (電車で).",
              errores: "Usar に en lugar de で."
          },
          {
            id: "C7Q4",
            patron: "(かず cantidad) も",
            significado: "¡Hasta...! / ¡Nada menos que...!",
            forma: "Cantidad + も + Verbo",
              explicacion: "Enfatiza que una cantidad es grande. Con tiempo se usa かかる y con precios する.",
              ejemplos: [
                { jp: "昨日[きのう]、ビールを5本[ほん]も飲[の]みました。", es: "Ayer me bebí nada menos que 5 cervezas." },
                { jp: "チャットは楽[たの]しいので、何時間[なんじかん]もやります。", es: "Como chatear es divertido, me paso horas." },
                { jp: "学校[がっこう]までいつも30分[ぷん]で行[い]けますが、今日[きょう]は事故[じこ]で1時間[じかん]もかかりました。", es: "Siempre llego al colegio en 30 minutos, pero hoy por un accidente he tardado nada menos que una hora." },
                { jp: "このコーヒーは1杯[ぱい]1000円[えん]もします。", es: "Este café cuesta nada menos que 1000 yenes la taza." }
              ],
              excepciones: "La partícula も sustituye a が o を.",
              errores: "Usar を con も. ✗ 1000円もです → ✓ 1000円もします."
          },
          {
            id: "C7Q5",
            patron: "N / V-て ばかり います",
            significado: "Solo / Únicamente (con matiz negativo o de exceso)",
            forma: "Sustantivo + ばかり / Verbo en forma て + ばかりいます",
              explicacion: "Indica que alguien hace algo en exceso o que solo hay una cosa. A diferencia de だけ (que es neutral), ばかり a menudo conlleva un matiz de queja o crítica.",
              ejemplos: [
                { jp: "彼[かれ]は遊[あそ]んでばかりいます。", es: "Él no hace más que jugar. (Queja)" },
                { jp: "この店[みせ]は肉[にく]ばかりです。", es: "En esta tienda solo hay carne. (Exceso)" }
              ],
              excepciones: "Con sustantivos, ばかり significa 'solo'. Con verbos en forma て, significa 'no hacer más que...'.",
              errores: "Confundirlo con だけ (solo neutral): 水ばかり飲んでいます (No hago más que beber agua / Bebo demasiada agua) vs 水だけ飲みます (Solo bebo agua)."
          },
          {
            id: "C7Q6",
            patron: "N さえ",
            significado: "Incluso... / Hasta...",
            forma: "Sustantivo + さえ",
              explicacion: "Se usa para dar un ejemplo extremo. 'Incluso X (que es lo mínimo que se espera)'. A menudo se usa con negación para decir 'ni siquiera'.",
              ejemplos: [
                { jp: "子供[こども]さえ知[し]っています。", es: "Incluso un niño lo sabe." },
                { jp: "水[みず]さえ飲[の]みません。", es: "Ni siquiera bebo agua." }
              ],
              excepciones: "Con verbos en forma て: 〜てさえ (Incluso haciendo...).",
              errores: "Confundirlo con でも (incluso, pero でも es más general)."
          },
        ]
      },
      {
        nombre: "Comparaciones y Preferencias",
        usos: [
          {
            id: "C7CP1",
            patron: "N1 と N2（と）どちらが いいですか／N1 が いいです",
            significado: "¿Cuál es mejor, N1 o N2? / Prefiero N1",
            forma: "N1 + と + N2 + (と) + どちらが + いいですか",
              explicacion: "Se usa para pedir una recomendación entre dos opciones o expresar una preferencia. La respuesta puede ser directa (N1 が いいです) o comparativa ((A より) B のほうが...です). Para decir que te gustan los dos, se usa どちらも (ej. どちらも好きです). Para decir que te da igual, se usa どちらでもいいです.",
              ejemplos: [
                { jp: "コーヒーと紅茶[こうちゃ]とどちらがいいですか。", es: "¿Qué prefieres, café o té?" },
                { jp: "紅茶[こうちゃ]がいいです。", es: "Prefiero el té." },
                { jp: "AモデルとBモデルと、どちらが安[やす]いですか。", es: "¿Cuál es más barato, el modelo A o el B?" },
                { jp: "Bモデルのほうが安[やす]いです。", es: "El modelo B es más barato." },
                { jp: "犬[いぬ]と猫[ねこ]と、どちらが好[す]きですか。 → どちらも好[す]きです。", es: "¿Qué te gusta más, los perros o los gatos? → Me gustan los dos." }
              ],
              excepciones: "どちら es para dos opciones. Para tres o más, se usa どれ.",
              errores: "Usar どれ para dos opciones. Usar どちらでも好きです para 'me gustan los dos' (lo natural es どちらも好きです)."
          },
          {
            id: "C7CP2",
            patron: "(N1 より) N2 のほうが 〜です",
            significado: "N2 es más... (que N1)",
            forma: "(N1 + より) + N2 + の + ほうが + Adjetivo + です / N2 + の + ほうが + N1 + より + Adjetivo + です",
              explicacion: "Afirma que una de las opciones es más [adjetivo] que la otra. El orden de N1 y N2 puede invertirse, siempre que se mantenga la coherencia de より y のほうが.",
              ejemplos: [
                { jp: "犬[いぬ]より猫[ねこ]のほうが好[す]きです。", es: "Me gustan más los gatos que los perros." },
                { jp: "マクドナルドよりバーガーキングのほうがおいしいです。", es: "Burger King es más rico que McDonald's." },
                { jp: "BモデルのほうがAモデルより安[やす]いです。", es: "El modelo B es más barato que el modelo A." }
              ],
              excepciones: "Si el contexto está claro, se puede omitir 'N1 より'.",
              errores: "Olvidar el の antes de ほう."
          },
          {
            id: "C7CP3",
            patron: "N（の中）で どれ／何／どこ／だれ が 一番 イA／ナA ですか",
            significado: "¿Qué/Dónde/Quién es el más... de...? / El más... es...",
            forma: "N + の中で + Interrogativo + が + 一番 + Adjetivo + ですか / N + が + 一番 + Adjetivo + です",
              explicacion: "Se usa para preguntar o afirmar el superlativo dentro de un grupo. どれ elige entre cosas concretas (estas, las ya mencionadas); 何 pregunta dentro de una categoría; どこ, lugares o tiendas; だれ, personas. La respuesta usa が para marcar el elemento que destaca. Con adjetivos な, se quita el な antes de です (一番きれいです). Con adjetivos い, se mantiene la い (一番高いです).",
              ejemplos: [
                { jp: "果物[くだもの]の中[なか]で、何[なに]が一番[いちばん]好[す]きですか。", es: "¿Qué fruta te gusta más?" },
                { jp: "この中[なか]で、どれが一番[いちばん]安[やす]いですか。", es: "¿Cuál de estos es el más barato?" },
                { jp: "スーパーの中[なか]で、どこが一番[いちばん]好[す]きですか。", es: "¿Qué supermercado te gusta más?" },
                { jp: "アルディが一番[いちばん]好[す]きです。", es: "El que más me gusta es Aldi." },
                { jp: "日本[にほん]で、どこが一番[いちばん]きれいですか。", es: "¿Qué lugar es el más bonito de Japón?" },
                { jp: "京都[きょうと]が一番[いちばん]きれいです。", es: "Kioto es el más bonito." },
                { jp: "クラスの中[なか]で、だれが一番[いちばん]背[せ]が高[たか]いですか。", es: "¿Quién es el más alto de la clase?" }
              ],
              excepciones: "Con adjetivos な, se quita el な antes de です. Con adjetivos い, se mantiene la い.",
              errores: "Usar は en lugar de が para el sujeto: ✗ 京都は一番きれいです (aunque puede usarse si el contexto es de contraste, lo natural es が)."
          },
          {
            id: "C7CP4",
            patron: "V1-る より V2-る ほうが イA／ナA です",
            significado: "Hacer V2 es más [adjetivo] que hacer V1",
            forma: "Verbo 1 en forma diccionario + より + Verbo 2 en forma diccionario + ほうが + Adjetivo",
              explicacion: "Compara dos acciones.",
              ejemplos: [
                { jp: "食[た]べるより、寝[ね]るほうが好[す]きです。", es: "Me gusta más dormir que comer." }
              ],
              excepciones: "Los verbos deben ir en forma diccionario.",
              errores: "Usar la forma ます."
          }
        ]
      },
      {
        nombre: "Definiciones y Explicaciones",
        usos: [
          {
            id: "C7D1",
            patron: "＿＿＿ と いう いみ",
            significado: "El significado de... / ¿Qué significa...?",
            forma: "Palabra/Frase + と いう + 意味 (いみ)",
              explicacion: "Se usa para preguntar o explicar el significado de una palabra o expresión.",
              ejemplos: [
                { jp: "「ありがとう」はどういう意味[いみ]ですか。", es: "¿Qué significa 'arigatou'?" },
                { jp: "この言葉[ことば]の意味[いみ]が分[わ]かりません。", es: "No entiendo el significado de esta palabra." }
              ],
              excepciones: "También se puede usar simplemente 意味 con la partícula の.",
              errores: "Usar と いう sin la palabra o frase."
          },
          {
            id: "C7D2",
            patron: "N1 と いう N2",
            significado: "N2 llamado N1 / N2 que se llama N1",
            forma: "N1 + と いう + N2",
              explicacion: "Se usa para presentar o definir el nombre de algo.",
              ejemplos: [
                { jp: "これは「さくら」という花[はな]です。", es: "Esta es una flor llamada 'sakura'." },
                { jp: "田中[たなか]さんという人[ひと]を知[し]っていますか。", es: "¿Conoces a una persona llamada Tanaka?" }
              ],
              excepciones: "No se usa con nombres propios muy conocidos.",
              errores: "Olvidar el sustantivo final: ✗ さくらというです."
          }
        ]
      }
    ]
  },
  {
    categoria: "8. Keigo (Lenguaje Honorífico y Formal)",
    subcategorias: [
      {
        nombre: "Sonkeigo (Respetuoso: Para ellos/superiores)",
        usos: [
          {
            id: "C8S1",
            patron: "いらっしゃる / おみえになる",
            significado: "Ir / Venir / Estar (Respetuoso)",
            forma: "Sustituye a 行く, 来る, いる",
              explicacion: "Eleva las acciones del interlocutor. Se usa con jefes, clientes o personas mayores.",
              ejemplos: [
                { jp: "社長[しゃちょう]はいらっしゃいますか？", es: "¿Está el presidente?" },
                { jp: "明日[あした]、お客様[きゃくさま]がいらっしゃいます。", es: "Mañana vendrá un cliente." },
                { jp: "お客様[きゃくさま]がお見[み]えになりました。", es: "Ha llegado el cliente." }
              ],
              excepciones: "No se usa para acciones propias.",
              errores: "Usarlo para mí mismo (usa Kenjougo)."
          },
          {
            id: "C8S2",
            patron: "おっしゃる",
            significado: "Decir (Respetuoso)",
            forma: "Sustituye a 言う",
              explicacion: "Forma elevada de 'decir'. Muy común en negocios.",
              ejemplos: [
                { jp: "先生[せんせい]は何[なん]とおっしゃいましたか？", es: "¿Qué dijo el profesor?" }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8S3",
            patron: "ごらんになる",
            significado: "Ver/Mirar (Respetuoso)",
            forma: "Sustituye a 見る",
              explicacion: "Invitar al interlocutor a ver algo con respeto.",
              ejemplos: [
                { jp: "カタログをご覧[らん]になりますか？", es: "¿Quiere mirar el catálogo?" }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8S4",
            patron: "めしあがる",
            significado: "Comer/Beber (Respetuoso)",
            forma: "Sustituye a 食べる, 飲む",
              explicacion: "Ofrecer comida o bebida al interlocutor.",
              ejemplos: [
                { jp: "何[なに]か召[め]し上[あ]がりますか？", es: "¿Le apetece tomar algo?" }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8S5",
            patron: "なさる",
            significado: "Hacer (Respetuoso)",
            forma: "Sustituye a する",
              explicacion: "Forma elevada de 'hacer'. A menudo se combina con prefijos honoríficos (ご～なさる).",
              ejemplos: [
                { jp: "ご検討[けんとう]なさってください。", es: "Por favor, considérelo." }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8S6",
            patron: "お/ご + V + になる",
            significado: "Hacer (Respetuoso, regla general)",
            forma: "お + Raíz del verbo (forma ます sin ます) + になります / ご + Sustantivo sino-japonés + になります",
              explicacion: "Regla general para elevar las acciones del interlocutor con casi cualquier verbo que no tenga una forma honorífica propia. Con verbos de origen japonés se usa お + raíz; con verbos de origen sino-japonés (los que llevan する), ご + sustantivo.",
              ejemplos: [
                { jp: "先生[せんせい]がお書[か]きになりました。", es: "El profesor lo escribió (respetuoso)." },
                { jp: "部長[ぶちょう]はもうお帰[かえ]りになりました。", es: "El jefe de departamento ya se ha ido a casa." },
                { jp: "こちらをご利用[りよう]になりますか。", es: "¿Va a usar esto?" }
              ],
              excepciones: "Los verbos con forma honorífica propia (いらっしゃる, おっしゃる, 召し上がる, ご覧になる, なさる) usan esa forma, no este patrón.",
              errores: "Usarlo para acciones propias (usa お/ご + V + する). Usar お con un verbo sino-japonés (✗ お利用になる → ✓ ご利用になる)."
          }
        ]
      },
      {
        nombre: "Kenjougo (Humilde: Para mí/inferior ante superior)",
        usos: [
          {
            id: "C8K1",
            patron: "いたします / いたす",
            significado: "Hacer (Humilde)",
            forma: "Sustantivo + いたします / お+Raíz+いたします",
              explicacion: "Rebaja las acciones del hablante. Es la base del lenguaje de negocios.",
              ejemplos: [
                { jp: "資料[しりょう]をお送[おく]りいたします。", es: "Le enviaré los documentos." },
                { jp: "承知[しょうち]いたしました。", es: "Entendido/Recibido." }
              ],
              excepciones: "No se usa para acciones del cliente.",
              errores: "Usarlo para lo que hace otra persona."
          },
          {
            id: "C8K2",
            patron: "V-て おります",
            significado: "Estar haciendo (Humilde)",
            forma: "Verbo Forma て + おります",
              explicacion: "Describe el estado o acción propia ante un superior.",
              ejemplos: [
                { jp: "ただいま準備[じゅんび]しております。", es: "Ahora mismo estoy preparando." }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8K3",
            patron: "まいる",
            significado: "Ir/Venir (Humilde)",
            forma: "Sustituye a 行く, 来る",
              explicacion: "Forma humilde de ir o venir. La usa el hablante para sus propias acciones de movimiento.",
              ejemplos: [
                { jp: "すぐに参[まい]ります。", es: "Voy enseguida." },
                { jp: "来週[らいしゅう]、東京[とうきょう]へ参[まい]ります。", es: "La semana que viene iré a Tokio." }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8K4",
            patron: "もうす／もうしあげる",
            significado: "Decir/Llamarse (Humilde)",
            forma: "Sustituye a 言う, 名乗る",
              explicacion: "申す es humilde de cara al oyente (presentarse o informar de algo propio). Si lo dicho va dirigido a la persona respetada, se usa 申し上げる.",
              ejemplos: [
                { jp: "田中[たなか]と申[もう]します。", es: "Me llamo Tanaka." },
                { jp: "私[わたし]は先生[せんせい]にそう申[もう]し上[あ]げました。", es: "Se lo he dicho al profesor." }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8K5",
            patron: "いただく",
            significado: "Recibir/Comer/Beber (Humilde)",
            forma: "Sustituye a もらう, 食べる, 飲む",
              explicacion: "Recibir un favor o consumir algo dado por otro.",
              ejemplos: [
                { jp: "コーヒーをいただきました。", es: "Tomé café (recibido de alguien)." }
              ],
              excepciones: "",
              errores: ""
          },
          {
            id: "C8K6",
            patron: "お/ご + V + する",
            significado: "Hacer algo por/para alguien (Humilde, regla general)",
            forma: "お + Raíz del verbo (forma ます sin ます) + します / ご + Sustantivo sino-japonés + します",
              explicacion: "Regla general para rebajar las acciones propias cuando se dirigen a una persona a la que se respeta. Con いたします se vuelve aún más humilde (お持ちいたします).",
              ejemplos: [
                { jp: "荷物[にもつ]をお持[も]ちします。", es: "Le llevo el equipaje." },
                { jp: "先生[せんせい]にお会[あ]いしました。", es: "Tuve ocasión de ver al profesor." },
                { jp: "駅[えき]までご案内[あんない]します。", es: "Le acompaño hasta la estación." }
              ],
              excepciones: "Los verbos con forma humilde propia (言う → 申す, 行く → 参る / 伺う, もらう → いただく, 見る → 拝見する) usan esa forma, no este patrón.",
              errores: "Usarlo para acciones del interlocutor (usa お/ご + V + になる)."
          }
        ]
      },
      {
        nombre: "Teineigo (Cortés Estándar/Formal)",
        usos: [
          {
            id: "C8T1",
            patron: "～でございます",
            significado: "Ser/Estar (Formal/Ultra-cortés)",
            forma: "Sustantivo + でございます",
              explicacion: "Versión muy formal de です. Usada en presentaciones oficiales o hostelería de lujo.",
              ejemplos: [
                { jp: "こちらは本館[ほんかん]でございます。", es: "Este es el edificio principal." }
              ],
              excepciones: "Funcionalmente actúa como marcador de formalidad alta neutro.",
              errores: "Usarlo en conversaciones normales del día a día."
          },
          {
            id: "C8T2",
            patron: "お/ご + Sustantivo",
            significado: "Prefijos honoríficos",
            forma: "O + Kana/Japonés nativo | Go + Kanji/Sino-japonés",
              explicacion: "Marcadores universales de cortesía que acompañan a sustantivos.",
              ejemplos: [
                { jp: "お手洗[てあら]い", es: "Baño (Cortés)" },
                { jp: "ご相談[そうだん]", es: "Consulta (Cortés)" }
              ],
              excepciones: "Algunas palabras sino-japonesas llevan お: お電話, お食事, お時間, お茶. También hay palabras nativas con ご: ごゆっくり.",
              errores: ""
          },
        ]
      }
    ]
  }
];

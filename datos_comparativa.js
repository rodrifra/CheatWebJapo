const COMPARATIVAS = [
  {
    bloque: "Opinión y certeza",
    titulo: "Apariencia, rumor y posibilidad",
    filas: [
      {
        id: "C3A1",
        diferencia: "Impresión visual directa. Se basa en lo que ves (adjetivos).",
        ejemplo: { jp: "このケーキは美味[おい]し{そうです}。", es: "Parece delicioso por cómo se ve." }
      },
      {
        id: "C3A10",
        diferencia: "Apariencia de posibilidad. Parece factible por lo que ves o sabes (potencial + そう).",
        ejemplo: { jp: "次[つぎ]の試験[しけん]はいい成績[せいせき]が取[と]{れそうです}。", es: "Parece que podré sacar una buena nota en el próximo examen." }
      },
      {
        id: "C3A3",
        diferencia: "Información de segunda mano. Lo has oído o leído.",
        ejemplo: { jp: "雨[あめ]が降[ふ]{るそうです}。", es: "Dicen que va a llover." }
      },
      {
        id: "C3A5",
        diferencia: "Inminencia. Parece que algo está a punto de ocurrir (verbos).",
        ejemplo: { jp: "雨[あめ]が降[ふ]{りそうです}。", es: "Parece que va a llover." }
      },
      {
        id: "C3A6",
        diferencia: "Semejanza o conjetura. Se usa con sustantivos, adjetivos y verbos.",
        ejemplo: [
          { jp: "彼[かれ]は子供[こども]{みたいです}。", es: "Parece un niño / Es como un niño." },
          { jp: "雨[あめ]が降[ふ]った{みたいです}。", es: "Parece que ha llovido." }
        ]
      },
      {
        id: "C3A8",
        diferencia: "Posibilidad incierta. No estás seguro, es una suposición.",
        ejemplo: { jp: "明日[あした]は雨[あめ]{かもしれません}。", es: "Puede que llueva, no estoy seguro." }
      }
    ]
  },
  {
    bloque: "Unir frases",
    titulo: "Razones",
    filas: [
      {
        id: "C4C1",
        diferencia: "Causa subjetiva. Se usa para excusas o justificar opiniones.",
        ejemplo: { jp: "時間[じかん]がない{から}、行[い]きません。", es: "Como no tengo tiempo, no voy." }
      },
      {
        id: "C4C2",
        diferencia: "Causa objetiva. Explicación lógica o formal, más suave.",
        ejemplo: { jp: "雨[あめ]が降[ふ]っている{ので}、行[い]きません。", es: "Debido a que llueve, no voy." }
      },
      {
        id: "C1C7",
        diferencia: "Lista de razones. Implica que hay más motivos.",
        ejemplo: { jp: "安[やす]い{し}、美味[おい]しい{し}、よく来[き]ます。", es: "Es barato, además está rico, así que vengo a menudo." }
      }
    ]
  },
  {
    bloque: "Dar y recibir",
    titulo: "Dar, recibir y favores",
    filas: [
      {
        id: "C6D1",
        flujo: { tipo: "Objetos", verbo: "あげる", sujeto: "yo", sentido: "sale" },
        diferencia: "Sujeto = quien da; el receptor no soy yo.",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に本[ほん]を{あげました}。", es: "Le di un libro a mi amigo." }
      },
      {
        id: "C6D2",
        flujo: { tipo: "Objetos", verbo: "もらう", sujeto: "yo", sentido: "llega" },
        diferencia: "Sujeto = quien recibe; el dador no soy yo.",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に本[ほん]を{もらいました}。", es: "Recibí un libro de mi amigo." }
      },
      {
        id: "C6D6",
        flujo: { tipo: "Objetos", verbo: "くれる", sujeto: "otro", sentido: "llega" },
        diferencia: "Sujeto = quien da, hacia mí o los míos.",
        ejemplo: { jp: "友達[ともだち]が本[ほん]を{くれました}。", es: "Mi amigo me dio un libro." }
      },
      {
        id: "C6D3",
        flujo: { tipo: "Favores", verbo: "てくれる", sujeto: "otro", sentido: "llega" },
        diferencia: "Alguien me hace un favor (el foco es el dador).",
        ejemplo: { jp: "友達[ともだち]が私[わたし]に日本語[にほんご]を教[おし]え{てくれました}。", es: "Mi amigo me enseñó japonés." }
      },
      {
        id: "C6D4",
        flujo: { tipo: "Favores", verbo: "てもらう", sujeto: "yo", sentido: "llega" },
        diferencia: "Recibir un favor (el foco es la acción, no el objeto).",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に日本語[にほんご]を教[おし]え{てもらいました}。", es: "Recibí el favor de que mi amigo me enseñara japonés." }
      },
      {
        id: "C6D5",
        flujo: { tipo: "Favores", verbo: "てあげる（人を）", sujeto: "yo", sentido: "sale" },
        diferencia: "La persona que recibe el favor va con を (送る, 呼ぶ, 手伝う).",
        ejemplo: { jp: "彼女[かのじょ]は友達[ともだち]を駅[えき]まで送[おく]っ{てあげました}。", es: "Ella llevó a su amiga a la estación." }
      }
    ]
  },
  {
    bloque: "Unir frases",
    titulo: "Condicionales",
    filas: [
      {
        id: "C5C1",
        diferencia: "Consecuencia natural o inevitable. No admite peticiones.",
        ejemplo: { jp: "このボタンを押[お]す{と}、ドアが開[あ]きます。", es: "Si presionas este botón, la puerta se abre." }
      },
      {
        id: "C5C2",
        diferencia: "Hipótesis versátil. Admite sugerencias y peticiones.",
        ejemplo: [
          { jp: "雨[あめ]が降[ふ]っ{たら}、行[い]きません。", es: "Si llueve, no iré." },
          { jp: "駅[えき]に着[つ]い{たら}、電話[でんわ]してください。", es: "Cuando llegues a la estación, llámame." }
        ]
      },
      {
        id: "C5C3",
        diferencia: "Toma como premisa lo que se acaba de decir o el tema (si se trata de…).",
        ejemplo: { jp: "日本[にほん]に行[い]く{なら}、京都[きょうと]がおすすめです。", es: "Si vas a Japón, te recomiendo Kioto." }
      },
      {
        id: "C5F3",
        diferencia: "Suposición hipotética (si asumimos que...).",
        ejemplo: { jp: "宝[たから]くじが当[あ]たっ{たとしたら}、何[なに]をしますか。", es: "Suponiendo que te toca la lotería, ¿qué harías?" }
      },
      {
        id: "C5F1",
        diferencia: "Condicional formal o condición necesaria (ば).",
        ejemplo: { jp: "お金[かね]があ{れば}、買[か]います。", es: "Si tengo dinero, lo compraré." }
      }
    ]
  },
  {
    bloque: "Unir frases",
    titulo: "Pero / aunque",
    filas: [
      {
        id: "C4C3",
        diferencia: "Contraste coloquial. Se usa en conversación informal.",
        ejemplo: { jp: "この部屋[へや]は広[ひろ]い{けど}、古[ふる]いです。", es: "Esta habitación es amplia, pero es vieja." }
      },
      {
        id: "C4C4",
        diferencia: "Contraste formal. También suaviza peticiones o negativas.",
        ejemplo: [
          { jp: "日本語[にほんご]は難[むずか]しいです{が}、面白[おもしろ]いです。", es: "El japonés es difícil, pero es interesante." },
          { jp: "すみません{が}、もう一度[いちど]お願[ねが]いします。", es: "Perdone, ¿puede repetirlo?" }
        ]
      },
      {
        id: "C4C5",
        diferencia: "Aunque / Incluso si. La condición no cambia el resultado.",
        ejemplo: [
          { jp: "高[たか]く{ても}、買[か]います。", es: "Aunque sea caro, lo compraré." },
          { jp: "雨[あめ]が降[ふ]っ{たら}、花火大会[はなびたいかい]は中止[ちゅうし]します。", es: "Si llueve, se suspenden los fuegos artificiales." },
          { jp: "雨[あめ]が降[ふ]っ{ても}、花火大会[はなびたいかい]は中止[ちゅうし]しません。", es: "Aunque llueva, no se suspenden los fuegos artificiales." }
        ]
      },
      {
        id: "C4C6",
        diferencia: "A pesar de que. Lleva implícita una queja, decepción o sorpresa.",
        ejemplo: { jp: "一生懸命[いっしょうけんめい]勉強[べんきょう]した{のに}、テストに落[お]ちました。", es: "A pesar de que estudié duro, suspendí el examen." }
      }
    ]
  },
  {
    bloque: "Unir frases",
    titulo: "El momento con とき (temporalidad)",
    filas: [
      {
        id: "C3T4",
        dibujo: "toki-ru",
        patron: "V-る とき",
        diferencia: "La acción aún no se ha completado en ese momento.",
        ejemplo: { jp: "日本[にほん]へ行[い]{くとき}、カメラを買[か]いました。", es: "Al ir a Japón (antes de llegar), compré una cámara." }
      },
      {
        id: "C3T4",
        dibujo: "toki-teiru",
        patron: "V-ている とき",
        diferencia: "La acción está en curso.",
        ejemplo: { jp: "電車[でんしゃ]に乗[の]っ{ているとき}、音楽[おんがく]を聞[き]きます。", es: "Mientras voy en el tren, escucho música." }
      },
      {
        id: "C3T4",
        dibujo: "toki-ta",
        patron: "V-た とき",
        diferencia: "La acción ya se ha completado en ese momento.",
        ejemplo: { jp: "日本[にほん]へ行[い]{ったとき}、カメラを買[か]いました。", es: "Cuando fui a Japón (ya allí), compré una cámara." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Partículas de lugar",
    filas: [
      {
        id: "C1P1",
        dibujo: "ni",
        diferencia: "Punto exacto (diana). Destino final, existencia o tiempo exacto.",
        ejemplo: [
          { jp: "学校[がっこう]{に}行[い]きます。", es: "Voy a la escuela." },
          { jp: "部屋[へや]{に}猫[ねこ]がいます。", es: "Hay un gato en la habitación." },
          { jp: "七時[しちじ]{に}起[お]きます。", es: "Me levanto a las siete." }
        ]
      },
      {
        id: "C1P2",
        dibujo: "de",
        diferencia: "Herramienta o escenario. Lugar donde ocurre la acción.",
        ejemplo: { jp: "公園[こうえん]{で}遊[あそ]びます。", es: "Juego en el parque." }
      },
      {
        id: "C1P3",
        dibujo: "wo",
        diferencia: "Recorrido u objeto directo. Espacio que se atraviesa.",
        ejemplo: [
          { jp: "公園[こうえん]{を}散歩[さんぽ]します。", es: "Paseo por el parque." },
          { jp: "パン{を}食[た]べます。", es: "Como pan." }
        ]
      },
      {
        id: "C1P4",
        dibujo: "e",
        diferencia: "Dirección (hacia). Enfatiza el trayecto, no el punto final.",
        ejemplo: { jp: "日本[にほん]{へ}行[い]きます。", es: "Voy hacia Japón." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Listas",
    filas: [
      {
        id: "C1C1",
        diferencia: "Lista cerrada (A y B, y nada más).",
        ejemplo: { jp: "パン{と}卵[たまご]を買[か]いました。", es: "Compré pan y huevos." }
      },
      {
        id: "C1C2",
        diferencia: "Lista abierta (A, B, etcétera).",
        ejemplo: { jp: "パン{や}卵[たまご]を買[か]いました。", es: "Compré pan, huevos, entre otras cosas." }
      },
      {
        id: "C1C9",
        diferencia: "Lista abierta informal. También sirve para verbos.",
        ejemplo: [
          { jp: "映画[えいが]を見[み]る{とか}、買[か]い物[もの]をする{とか}します。", es: "Hago cosas como ver películas o ir de compras." },
          { jp: "パン{とか}卵[たまご]{とか}を買[か]いました。", es: "Compré pan, huevos y cosas así." }
        ]
      },
      {
        id: "C4L1",
        diferencia: "Lista de acciones representativas (hacer cosas como...).",
        ejemplo: { jp: "日本[にほん]のクリスマスは、ケンタッキーを食[た]べ{たり}、プレゼントをもらっ{たりして}、お祝[いわ]いします。", es: "En la Navidad japonesa se celebra comiendo pollo frito y recibiendo regalos, entre otras cosas." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Cantidad: も / だけ / しか",
    filas: [
      {
        id: "C7Q4",
        diferencia: "La cantidad parece mucha.",
        ejemplo: { jp: "今年[ことし]は3週間[しゅうかん]{も}休[やす]みがありました。", es: "¡Este año he tenido nada menos que tres semanas de vacaciones!" }
      },
      {
        id: "C1C5",
        diferencia: "Solo neutral. No implica falta de otras cosas.",
        ejemplo: [
          { jp: "水[みず]{だけ}あります。", es: "Solo hay agua." },
          { jp: "昨日[きのう]、3時間[じかん]{だけ}寝[ね]ました。", es: "Ayer solo dormí 3 horas. (Neutral)" },
          { jp: "今年[ことし]は3週間[しゅうかん]{だけ}休[やす]みがありました。", es: "Este año he tenido tres semanas de vacaciones, sin más. (Neutral)" }
        ]
      },
      {
        id: "C1C6",
        diferencia: "Solo, con verbo negativo. Suele sugerir que es poco o insuficiente.",
        ejemplo: [
          { jp: "水[みず]{しかありません}。", es: "No hay más que agua." },
          { jp: "昨日[きのう]、3時間[じかん]{しか}寝[ね]{ませんでした}。", es: "Ayer no dormí más que 3 horas. (Con queja/lamento)" },
          { jp: "今年[ことし]は3週間[しゅうかん]{しか}休[やす]みがありません{でした}。", es: "Este año solo he tenido tres semanas. (Poco)" }
        ]
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Estados con て",
    filas: [
      {
        id: "C2T1",
        dibujo: "teiru-curso",
        diferencia: "Acción en curso. Algo está ocurriendo ahora mismo. Sin matiz de intencionalidad.",
        ejemplo: { jp: "今[いま]、ご飯[はん]を食[た]べ{ています}。", es: "Ahora estoy comiendo." }
      },
      {
        id: "C2T2",
        dibujo: "teiru-estado",
        diferencia: "Estado resultante. Resultado de un cambio previo. No implica quién lo hizo ni si fue intencionado.",
        ejemplo: { jp: "ドアが開[あ]{いています}。", es: "La puerta está abierta." }
      },
      {
        id: "C2T5",
        dibujo: "tearu",
        diferencia: "Estado intencionado. Alguien hizo algo con un propósito y lo dejó así.",
        ejemplo: { jp: "ドアが開[あ]{けてあります}。", es: "La puerta está abierta (alguien la dejó así)." }
      },
      {
        id: "C2T6",
        dibujo: "teoku",
        diferencia: "Acción preparatoria. Hacer algo de antemano para un propósito futuro.",
        ejemplo: { jp: "ホテルを予約[よやく]し{ておきます}。", es: "Reservaré el hotel de antemano." }
      },
      {
        id: "C3C4",
        dibujo: "tamama",
        diferencia: "Estado que se mantiene. Transitivo (con agente: alguien lo dejó así) o intransitivo (sin agente explícito). A diferencia de てあります, no implica propósito; a menudo con てしまいました sugiere descuido o culpa.",
        ejemplo: { jp: "テレビを{つけたまま}、寝[ね]て{しまいました}。", es: "Me quedé dormido con la tele encendida." }
      }
    ]
  },
  {
    bloque: "Intención y cambio",
    titulo: "Deseo e intención",
    filas: [
      {
        id: "C3H3",
        diferencia: "Deseo directo del hablante (quiero hacer).",
        ejemplo: { jp: "日本[にほん]に行[い]き{たいです}。", es: "Quiero ir a Japón." }
      },
      {
        id: "C3H4",
        diferencia: "Intención firme o plan (tengo la intención de).",
        ejemplo: { jp: "来年[らいねん]、日本[にほん]へ行[い]く{つもりです}。", es: "Tengo la intención de ir a Japón el año que viene." }
      },
      {
        id: "C3H5",
        diferencia: "Intención en desarrollo (estoy pensando en).",
        ejemplo: { jp: "来年[らいねん]、日本[にほん]へ行[い]{こうと思[おも]っています}。", es: "Estoy pensando en ir a Japón el año que viene." }
      }
    ]
  },
  {
    bloque: "Intención y cambio",
    titulo: "Propósito",
    filas: [
      {
        id: "C3H6",
        diferencia: "Para que / De modo que. Con verbos no voluntarios o negativos.",
        ejemplo: { jp: "日本語[にほんご]が分[わ]かる{ように}、勉強[べんきょう]します。", es: "Estudio para poder entender el japonés." }
      },
      {
        id: "C3H7",
        diferencia: "Para / Con el fin de. Con verbos de acción voluntaria.",
        ejemplo: { jp: "日本[にほん]に留学[りゅうがく]する{ために}、お金[かね]を貯[た]めています。", es: "Estoy ahorrando para estudiar en Japón." }
      },
      {
        id: "C3H9",
        diferencia: "Para qué sirve algo o cuánto cuesta (いい, 便利, 使う, かかる).",
        ejemplo: { jp: "このナイフはパンを切[き]る{のに}便利[べんり]です。", es: "Este cuchillo es útil para cortar pan." }
      }
    ]
  },
  {
    bloque: "Intención y cambio",
    titulo: "Cambios y decisiones",
    filas: [
      {
        id: "C3C1",
        diferencia: "Cambio de estado natural o conversión.",
        ejemplo: { jp: "寒[さむ]{くなりました}。", es: "Ha empezado a hacer frío." }
      },
      {
        id: "C3C2",
        diferencia: "Cambio de hábito o capacidad (llegar a poder/hacer).",
        ejemplo: { jp: "日本語[にほんご]が話[はな]せる{ようになりました}。", es: "He llegado a poder hablar japonés." }
      },
      {
        id: "C3H8",
        diferencia: "Esfuerzo que mantienes: procuras hacerlo.",
        ejemplo: { jp: "毎日[まいにち]、歩[ある]く{ようにしています}。", es: "Procuro caminar todos los días." }
      },
      {
        id: "C3C6",
        diferencia: "Dejar de hacer / Ya no poder hacer (cambio negativo).",
        ejemplo: { jp: "テレビが壊[こわ]れて、見[み]られ{なくなりました}。", es: "La tele se rompió y ya no se puede ver." }
      },
      {
        id: "C3C3",
        diferencia: "Decisión propia (しました) vs decisión externa (なりました).",
        ejemplo: [
          { jp: "毎日[まいにち]、勉強[べんきょう]する{ことにしました}。", es: "He decidido estudiar todos los días." },
          { jp: "大阪[おおさか]に行[い]く{ことになりました}。", es: "Se ha decidido que voy a Osaka." }
        ]
      },
      {
        id: "C3C7",
        diferencia: "Transformación intencionada. El sujeto cambia algo.",
        ejemplo: { jp: "部屋[へや]を綺麗[きれい]{にします}。", es: "Voy a limpiar la habitación." }
      },
      {
        id: "C3C8",
        diferencia: "Pasa a serlo; no se destaca quién lo hace (にします: alguien lo transforma o le da ese uso).",
        ejemplo: { jp: "ペットボトルが服[ふく]{になりました}。", es: "Las botellas de plástico se convirtieron en ropa." }
      }
    ]
  },
  {
    bloque: "Opinión y certeza",
    titulo: "Grado de certeza",
    escala: { arriba: "más seguro", abajo: "menos seguro" },
    filas: [
      {
        patron: "V（potencial）ます",
        diferencia: "Lo afirmas.",
        ejemplo: { jp: "いい成績[せいせき]が取[と]れ{ます}。", es: "Sacaré buena nota." }
      },
      {
        id: "C4L2", patron: "〜と思います",
        diferencia: "Tu opinión. Próxima en certeza a そうです.",
        ejemplo: { jp: "いい成績[せいせき]が取[と]れ{ると思[おも]います}。", es: "Creo que sacaré buena nota." }
      },
      {
        id: "C3A10", patron: "〜そうです",
        diferencia: "Lo deduces de indicios. Próxima en certeza a と思います.",
        ejemplo: { jp: "いい成績[せいせき]が取[と]れ{そうです}。", es: "Tiene pinta de que sacaré buena nota." }
      },
      {
        id: "C3A8", patron: "〜かもしれません",
        diferencia: "Quizá sí, quizá no.",
        ejemplo: { jp: "いい成績[せいせき]が取[と]れ{るかもしれません}。", es: "Puede que saque buena nota." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Agrupación de personas (contador y と)",
    filas: [
      {
        id: "C1C1",
        patron: "Persona + と + 人数 + で",
        diferencia: "El contador va después de と. Incluye al hablante en la cuenta.",
        ejemplo: {
          jp: "妹[いもうと]{と}2人[ふたり]{で}、京都[きょうと]に来[き]ました。",
          es: "Mi hermana menor y yo (2 personas en total) vinimos a Kioto."
        }
      },
      {
        id: "C1C1",
        patron: "Persona + 人数 + と",
        diferencia: "El contador va antes de と. No incluye al hablante en la cuenta (se suma aparte).",
        ejemplo: {
          jp: "妹[いもうと]2人[ふたり]{と}、京都[きょうと]に来[き]ました。",
          es: "Mis dos hermanas menores y yo (3 personas en total) vinimos a Kioto."
        }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Comparaciones: どちら, どれ, 何, どこ",
    filas: [
      {
        id: "C7CP1",
        patron: "N1 と N2 と どちらが〜ですか",
        diferencia: "Dos opciones. Se usa どちら (o どっち en informal).",
        ejemplo: {
          jp: "コーヒーと紅茶[こうちゃ]と、{どちら}がいいですか。",
          es: "¿Qué prefieres, café o té? (Solo dos opciones)"
        }
      },
      { id: "C7CP3",
        patron: "N の中で 何が一番〜ですか",
        diferencia: "Dentro de una categoría, sin opciones concretas delante. Se usa 何.",
        ejemplo: {
          jp: "果物[くだもの]の中[なか]で、{何[なに]}が一番[いちばん]好[す]きですか。",
          es: "¿Qué fruta te gusta más?"
        }
      },
      {
        id: "C7CP3",
        patron: "N の中で {どれ}が一番〜ですか",
        diferencia: "Tres o más opciones (cosas). Se usa どれ.",
        ejemplo: {
          jp: "この中[なか]で、{どれ}が一番[いちばん]安[やす]いですか。",
          es: "¿Cuál es el más barato de estos? (Tres o más cosas)"
        }
      },
      {
        id: "C7CP3",
        patron: "N の中で {どこ}が一番〜ですか",
        diferencia: "Tres o más opciones (lugares). Se usa どこ.",
        ejemplo: {
          jp: "日本[にほん]で、{どこ}が一番[いちばん]きれいですか。",
          es: "¿Qué lugar es el más bonito de Japón? (Tres o más lugares)"
        }
      },
      {
        id: "C7CP3",
        patron: "N の中で {だれ}が一番〜ですか",
        diferencia: "Tres o más opciones (personas). Se usa だれ.",
        ejemplo: {
          jp: "クラスの中[なか]で、{だれ}が一番[いちばん]背[せ]が高[たか]いですか。",
          es: "¿Quién es el más alto de la clase? (Tres o más personas)"
        }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Para: にとって / ために",
    filas: [
      {
        id: "C3H12",
        patron: "N にとって",
        diferencia: "Punto de vista: para quién algo es así.",
        ejemplo: { jp: "私[わたし]{にとって}、ペットは家族[かぞく]と同[おな]じです。", es: "Para mí, las mascotas son como de la familia." }
      },
      {
        id: "C3H7",
        patron: "N のために",
        diferencia: "Beneficio o propósito: por quién o para qué se hace.",
        ejemplo: { jp: "お母[かあ]さんは子供[こども]の{ために}ケーキを作[つく]りました。", es: "La madre hizo un pastel para su hijo." }
      }
    ]
  },
  {
    bloque: "Cortesía",
    titulo: "Keigo: a quién se eleva",
    filas: [
      {
        id: "C8S2",
        patron: "尊敬語[そんけいご]（sonkeigo）",
        diferencia: "Eleva la acción de la persona de la que se habla.",
        dibujo: "sonkei",
        ejemplo: { jp: "先生[せんせい]がそう{おっしゃいました}。", es: "Lo ha dicho el profesor." }
      },
      {
        id: "C8K4",
        patron: "謙譲語[けんじょうご]（kenjougo）",
        diferencia: "Rebaja la acción propia (modestia) ante la persona respetada.",
        dibujo: "kenjou",
        ejemplo: { jp: "私[わたし]は先生[せんせい]にそう{申[もう]し上[あ]げました}。", es: "Se lo he dicho al profesor." }
      },
      {
        id: "C4F1",
        patron: "丁寧語[ていねいご]（teineigo）",
        diferencia: "La cortesía se decide por quién te escucha, no por quién recibe o recibió la acción. Se combina con las otras dos.",
        dibujo: "teinei",
        ejemplo: { jp: "私[わたし]は友達[ともだち]にそう{言[い]いました}。", es: "Se lo he dicho a mi amigo." }
      }
    ]
  },
  {
    bloque: "Dar y recibir",
    titulo: "内／外: quién da a quién",
    filas: [
      {
        id: "C6D6",
        patron: "外→内 くれる",
        diferencia: "Sujeto: alguien de fuera. Recibo yo o los míos.",
        dibujo: "kureru",
        ejemplo: { jp: "友達[ともだち]が私[わたし]にプレゼントを{くれました}。", es: "Mi amigo me hizo un regalo." }
      },
      {
        id: "C6D1",
        patron: "内→外 あげる",
        diferencia: "Sujeto: yo o los míos. Recibe alguien de fuera.",
        dibujo: "ageru",
        ejemplo: { jp: "私[わたし]は友達[ともだち]にプレゼントを{あげました}。", es: "Le hice un regalo a mi amigo." }
      },
      {
        id: "C6D2",
        patron: "内←外 もらう",
        diferencia: "Sujeto: quien recibe.",
        dibujo: "morau",
        ejemplo: { jp: "私[わたし]は友達[ともだち]にプレゼントを{もらいました}。", es: "Recibí un regalo de mi amigo." }
      }
    ]
  }
];

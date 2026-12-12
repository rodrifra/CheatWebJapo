const COMPARATIVAS = [
  {
    bloque: "Opinión y certeza",
    titulo: "Apariencia, rumor y posibilidad",
    filas: [
      {
        id: "C3A1",
        diferencia: "Impresión visual directa. Se basa en lo que ves (adjetivos).",
        ejemplo: { jp: "このケーキは美味[おい]しそうです。", es: "Parece delicioso por cómo se ve." }
      },
      {
        id: "C3A10",
        diferencia: "Apariencia de posibilidad. Parece factible por lo que ves o sabes (potencial + そう).",
        ejemplo: { jp: "次[つぎ]の試験[しけん]はいい成績[せいせき]が取[と]れそうです。", es: "Parece que podré sacar una buena nota en el próximo examen." }
      },
      {
        id: "C3A3",
        diferencia: "Información de segunda mano. Lo has oído o leído.",
        ejemplo: { jp: "明日[あした]は雨[あめ]が降[ふ]るそうです。", es: "Me han dicho que lloverá." }
      },
      {
        id: "C3A5",
        diferencia: "Inminencia. Parece que algo está a punto de ocurrir (verbos).",
        ejemplo: { jp: "雨[あめ]が降[ふ]りそうです。", es: "Parece que va a llover ahora." }
      },
      {
        id: "C3A6",
        diferencia: "Semejanza o conjetura. Se usa con sustantivos, adjetivos y verbos.",
        ejemplo: [
          { jp: "彼[かれ]は子供[こども]みたいです。", es: "Parece un niño / Es como un niño." },
          { jp: "雨[あめ]が降[ふ]ったみたいです。", es: "Parece que ha llovido." }
        ]
      },
      {
        id: "C3A8",
        diferencia: "Posibilidad incierta. No estás seguro, es una suposición.",
        ejemplo: { jp: "明日[あした]は雨[あめ]かもしれません。", es: "Puede que llueva, no estoy seguro." }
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
        ejemplo: { jp: "時間[じかん]がないから、行[い]きません。", es: "Como no tengo tiempo, no voy." }
      },
      {
        id: "C4C2",
        diferencia: "Causa objetiva. Explicación lógica o formal, más suave.",
        ejemplo: { jp: "雨[あめ]が降[ふ]っているので、行[い]きません。", es: "Debido a que llueve, no voy." }
      },
      {
        id: "C1C7",
        diferencia: "Lista de razones. Implica que hay más motivos.",
        ejemplo: { jp: "安[やす]いし、美味[おい]しいし、よく来[き]ます。", es: "Es barato, además está rico, así que vengo a menudo." }
      }
    ]
  },
  {
    bloque: "Dar y recibir",
    titulo: "Dar, recibir y favores",
    filas: [
      {
        id: "C6D1",
        diferencia: "Sujeto = quien da; el receptor no soy yo.",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に本[ほん]をあげました。", es: "Le di un libro a mi amigo." }
      },
      {
        id: "C6D2",
        diferencia: "Sujeto = quien recibe; el dador no soy yo.",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に本[ほん]をもらいました。", es: "Recibí un libro de mi amigo." }
      },
      {
        id: "C6D3",
        diferencia: "Alguien me hace un favor (el foco es el dador).",
        ejemplo: { jp: "友達[ともだち]が私[わたし]に日本語[にほんご]を教[おし]えてくれました。", es: "Mi amigo me enseñó japonés." }
      },
      {
        id: "C6D4",
        diferencia: "Recibir un favor (el foco es la acción, no el objeto).",
        ejemplo: { jp: "私[わたし]は友達[ともだち]に日本語[にほんご]を教[おし]えてもらいました。", es: "Recibí el favor de que mi amigo me enseñara japonés." }
      },
      {
        id: "C6D5",
        diferencia: "La persona que recibe el favor va con を (送る, 呼ぶ, 手伝う).",
        ejemplo: { jp: "彼女[かのじょ]は友達[ともだち]を駅[えき]まで送[おく]ってあげました。", es: "Ella llevó a su amiga a la estación." }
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
        ejemplo: { jp: "このボタンを押[お]すと、ドアが開[あ]きます。", es: "Si presionas este botón, la puerta se abre." }
      },
      {
        id: "C5C2",
        diferencia: "Hipótesis versátil. Admite sugerencias y peticiones.",
        ejemplo: [
          { jp: "雨[あめ]が降[ふ]ったら、行[い]きません。", es: "Si llueve, no iré." },
          { jp: "駅[えき]に着[つ]いたら、電話[でんわ]してください。", es: "Cuando llegues a la estación, llámame." }
        ]
      },
      {
        id: "C5C3",
        diferencia: "Toma como premisa lo que se acaba de decir o el tema (si se trata de…).",
        ejemplo: { jp: "日本[にほん]に行[い]くなら、京都[きょうと]がおすすめです。", es: "Si vas a Japón, te recomiendo Kioto." }
      },
      {
        id: "C5F3",
        diferencia: "Suposición hipotética (si asumimos que...).",
        ejemplo: { jp: "宝[たから]くじが当[あ]たったとしたら、何[なに]をしますか。", es: "Suponiendo que te toca la lotería, ¿qué harías?" }
      },
      {
        id: "C5F1",
        diferencia: "Condicional formal o condición necesaria (ば).",
        ejemplo: { jp: "お金[かね]があれば、買[か]います。", es: "Si tengo dinero, lo compraré." }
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
        ejemplo: { jp: "この部屋[へや]は広[ひろ]いけど、古[ふる]いです。", es: "Esta habitación es amplia, pero es vieja." }
      },
      {
        id: "C4C4",
        diferencia: "Contraste formal. También suaviza peticiones o negativas.",
        ejemplo: [
          { jp: "日本語[にほんご]は難[むずか]しいですが、面白[おもしろ]いです。", es: "El japonés es difícil, pero es interesante." },
          { jp: "すみませんが、もう一度[いちど]お願[ねが]いします。", es: "Perdone, ¿puede repetirlo?" }
        ]
      },
      {
        id: "C4C5",
        diferencia: "Aunque / Incluso si. La condición no cambia el resultado.",
        ejemplo: { jp: "高[たか]くても、買[か]います。", es: "Aunque sea caro, lo compraré." }
      },
      {
        id: "C4C6",
        diferencia: "A pesar de que. Lleva implícita una queja, decepción o sorpresa.",
        ejemplo: { jp: "一生懸命[いっしょうけんめい]勉強[べんきょう]したのに、テストに落[お]ちました。", es: "A pesar de que estudié duro, suspendí el examen." }
      }
    ]
  },
  {
    bloque: "Unir frases",
    titulo: "El momento con とき (temporalidad)",
    filas: [
      {
        id: "C3T4",
        patron: "V-る とき",
        diferencia: "La acción aún no se ha completado en ese momento.",
        ejemplo: { jp: "日本[にほん]へ行[い]くとき、カメラを買[か]いました。", es: "Al ir a Japón (antes de llegar), compré una cámara." }
      },
      {
        id: "C3T4",
        patron: "V-ている とき",
        diferencia: "La acción está en curso.",
        ejemplo: { jp: "電車[でんしゃ]に乗[の]っているとき、音楽[おんがく]を聞[き]きます。", es: "Mientras voy en el tren, escucho música." }
      },
      {
        id: "C3T4",
        patron: "V-た とき",
        diferencia: "La acción ya se ha completado en ese momento.",
        ejemplo: { jp: "日本[にほん]へ行[い]ったとき、カメラを買[か]いました。", es: "Cuando fui a Japón (ya allí), compré una cámara." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Partículas de lugar",
    filas: [
      {
        id: "C1P1",
        diferencia: "Punto exacto (diana). Destino final, existencia o tiempo exacto.",
        ejemplo: [
          { jp: "学校[がっこう]に行[い]きます。", es: "Voy a la escuela." },
          { jp: "部屋[へや]に猫[ねこ]がいます。", es: "Hay un gato en la habitación." },
          { jp: "七時[しちじ]に起[お]きます。", es: "Me levanto a las siete." }
        ]
      },
      {
        id: "C1P2",
        diferencia: "Herramienta o escenario. Lugar donde ocurre la acción.",
        ejemplo: { jp: "公園[こうえん]で遊[あそ]びます。", es: "Juego en el parque." }
      },
      {
        id: "C1P3",
        diferencia: "Recorrido u objeto directo. Espacio que se atraviesa.",
        ejemplo: [
          { jp: "公園[こうえん]を散歩[さんぽ]します。", es: "Paseo por el parque." },
          { jp: "パンを食[た]べます。", es: "Como pan." }
        ]
      },
      {
        id: "C1P4",
        diferencia: "Dirección (hacia). Enfatiza el trayecto, no el punto final.",
        ejemplo: { jp: "日本[にほん]へ行[い]きます。", es: "Voy hacia Japón." }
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
        ejemplo: { jp: "パンと卵[たまご]を買[か]いました。", es: "Compré pan y huevos." }
      },
      {
        id: "C1C2",
        diferencia: "Lista abierta (A, B, etcétera).",
        ejemplo: { jp: "パンや卵[たまご]を買[か]いました。", es: "Compré pan, huevos, entre otras cosas." }
      },
      {
        id: "C1C9",
        diferencia: "Lista abierta informal. También sirve para verbos.",
        ejemplo: [
          { jp: "映画[えいが]を見[み]るとか、買[か]い物[もの]をするとかします。", es: "Hago cosas como ver películas o ir de compras." },
          { jp: "パンとか卵[たまご]とかを買[か]いました。", es: "Compré pan, huevos y cosas así." }
        ]
      },
      {
        id: "C4L1",
        diferencia: "Lista de acciones representativas (hacer cosas como...).",
        ejemplo: { jp: "日本[にほん]のクリスマスは、ケンタッキーを食[た]べたり、プレゼントをもらったりして、お祝[いわ]いします。", es: "En la Navidad japonesa se celebra comiendo pollo frito y recibiendo regalos, entre otras cosas." }
      }
    ]
  },
  {
    bloque: "Partículas, listas y estados",
    titulo: "Solo",
    filas: [
      {
        id: "C1C5",
        diferencia: "Solo neutral. No implica falta de otras cosas.",
        ejemplo: [
          { jp: "水[みず]だけあります。", es: "Solo hay agua." },
          { jp: "昨日[きのう]、3時間[じかん]だけ寝[ね]ました。", es: "Ayer solo dormí 3 horas. (Neutral)" }
        ]
      },
      {
        id: "C1C6",
        diferencia: "Solo, con verbo negativo. Suele sugerir que es poco o insuficiente.",
        ejemplo: [
          { jp: "水[みず]しかありません。", es: "No hay más que agua." },
          { jp: "昨日[きのう]、3時間[じかん]にしか寝[ね]ませんでした。", es: "Ayer no dormí más que 3 horas. (Con queja/lamento)" }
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
        diferencia: "Acción en curso. Algo está ocurriendo ahora mismo.",
        ejemplo: { jp: "今[いま]、ご飯[はん]を食[た]べています。", es: "Ahora estoy comiendo." }
      },
      {
        id: "C2T2",
        diferencia: "Estado resultante. Resultado de un cambio previo.",
        ejemplo: { jp: "ドアが開[あ]いています。", es: "La puerta está abierta." }
      },
      {
        id: "C2T5",
        diferencia: "Estado intencionado. Alguien hizo algo con un propósito.",
        ejemplo: { jp: "ドアが開[あ]けてあります。", es: "La puerta está abierta (alguien la dejó así)." }
      },
      {
        id: "C2T6",
        diferencia: "Acción preparatoria. Hacer algo de antemano.",
        ejemplo: { jp: "ホテルを予約[よやく]しておきます。", es: "Reservaré el hotel de antemano." }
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
        ejemplo: { jp: "日本[にほん]に行[い]きたいです。", es: "Quiero ir a Japón." }
      },
      {
        id: "C3H4",
        diferencia: "Intención firme o plan (tengo la intención de).",
        ejemplo: { jp: "来年[らいねん]、日本[にほん]へ行[い]くつもりです。", es: "Tengo la intención de ir a Japón el año que viene." }
      },
      {
        id: "C3H5",
        diferencia: "Intención en desarrollo (estoy pensando en).",
        ejemplo: { jp: "来年[らいねん]、日本[にほん]へ行[い]こうと思[おも]っています。", es: "Estoy pensando en ir a Japón el año que viene." }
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
        ejemplo: { jp: "日本語[にほんご]が分[わ]かるように、勉強[べんきょう]します。", es: "Estudio para poder entender el japonés." }
      },
      {
        id: "C3H7",
        diferencia: "Para / Con el fin de. Con verbos de acción voluntaria.",
        ejemplo: { jp: "日本[にほん]に留学[りゅうがく]するために、お金[かね]を貯[た]めています。", es: "Estoy ahorrando para estudiar en Japón." }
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
        ejemplo: { jp: "寒[さむ]くなりました。", es: "Ha empezado a hacer frío." }
      },
      {
        id: "C3C2",
        diferencia: "Cambio de hábito o capacidad (llegar a poder/hacer).",
        ejemplo: { jp: "日本語[にほんご]が話[はな]せるようになりました。", es: "He llegado a poder hablar japonés." }
      },
      {
        id: "C3C3",
        diferencia: "Decisión propia (しました) vs decisión externa (なりました).",
        ejemplo: [
          { jp: "毎日[まいにち]、勉強[べんきょう]することにしました。", es: "He decidido estudiar todos los días." },
          { jp: "大阪[おおさか]に行[い]くことになりました。", es: "Se ha decidido que voy a Osaka." }
        ]
      },
      {
        id: "C3C7",
        diferencia: "Transformación intencionada. El sujeto cambia algo.",
        ejemplo: { jp: "部屋[へや]を綺麗[きれい]にします。", es: "Voy a limpiar la habitación." }
      }
    ]
  },
  {
    bloque: "Opinión y certeza",
    titulo: "Grado de certeza (de evidencia a intención)",
    filas: [
      {
        id: "C3A5",
        diferencia: "Certeza basada en evidencia visual. Estás casi seguro de lo que va a pasar.",
        ejemplo: { jp: "日本[にほん]のクラスに送[おく]れそうです。", es: "Parece que voy a llegar tarde a la clase de japonés." }
      },
      {
        id: "C3A10",
        diferencia: "Apariencia de posibilidad. Parece factible por lo que ves o sabes (potencial + そう).",
        ejemplo: { jp: "次[つぎ]の試験[しけん]はいい成績[せいせき]が取[と]れそうです。", es: "Parece que podré sacar una buena nota en el próximo examen." }
      },
      {
        id: "C3A3",
        diferencia: "Información de segunda mano. Alguien te lo ha dicho.",
        ejemplo: { jp: "明日[あした]は雨[あめ]が降[ふ]るそうです。", es: "Dicen que mañana lloverá." }
      },
      {
        id: "C3A8",
        diferencia: "Posibilidad real. No tienes evidencia directa, solo una corazonada.",
        ejemplo: { jp: "明日[あした]は雨[あめ]かもしれません。", es: "Puede que llueva mañana." }
      },
      {
        id: "C3H5",
        diferencia: "Intención propia. Has decidido hacer algo (voluntad).",
        ejemplo: [
          { jp: "今日[きょう]は渋谷[しぶや]スクランブル交差点[こうさてん]を見[み]に行[い]こうと思[おも]います。", es: "Hoy creo que iré a ver el cruce de Shibuya." },
          { jp: "大学[だいがく]を卒業[そつぎょう]したら、日本[にほん]に留学[りゅうがく]しようと思[おも]っています。", es: "Cuando me gradúe de la universidad, estoy pensando en estudiar en Japón." }
        ]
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
          jp: "妹[いもうと]と2人[ふたり]で、京都[きょうと]に来[き]ました。",
          es: "Mi hermana menor y yo (2 personas en total) vinimos a Kioto."
        }
      },
      {
        id: "C1C1",
        patron: "Persona + 人数 + と",
        diferencia: "El contador va antes de と. No incluye al hablante en la cuenta (se suma aparte).",
        ejemplo: {
          jp: "妹[いもうと]2人[ふたり]と、京都[きょうと]に来[き]ました。",
          es: "Mis dos hermanas menores y yo (3 personas en total) vinimos a Kioto."
        }
      }
    ]
  }
];

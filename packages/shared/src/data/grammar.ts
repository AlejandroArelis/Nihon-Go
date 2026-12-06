// Generado por data/scripts/build-grammar.mjs a partir de data/grammar/n5-es.json. No editar a mano.
import type { GrammarPoint } from '../grammar.js';

export const GRAMMAR_N5: GrammarPoint[] = [
 {
  "id": "wa-desu",
  "title": "AはBです",
  "meaning": "A es B",
  "pattern": "［tema］は［sustantivo］です",
  "explanation": [
   [
    {
     "text": "La oración más básica del japonés. は marca el tema: de qué se está hablando. です al final dice «es / soy / son» de forma cortés."
    }
   ],
   [
    {
     "text": "El tema va primero y lo que se dice de él va después: "
    },
    {
     "text": "私",
     "reading": "わたし"
    },
    {
     "text": "は"
    },
    {
     "text": "学生",
     "reading": "がくせい"
    },
    {
     "text": "です = «En cuanto a mí, (soy) estudiante»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "La partícula は se escribe con は pero se pronuncia «wa»."
    }
   ],
   [
    {
     "text": "No hace falta repetir el sujeto si ya se sabe de quién se habla: "
    },
    {
     "text": "学生",
     "reading": "がくせい"
    },
    {
     "text": "です = «(Soy) estudiante»."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私は学生です。",
    "kana": "わたしはがくせいです。",
    "translation": "Yo soy estudiante."
   },
   {
    "segments": [
     {
      "text": "田中",
      "reading": "たなか"
     },
     {
      "text": "さん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんは先生です。",
    "kana": "たなかさんはせんせいです。",
    "translation": "Tanaka es profesor."
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これは本です。",
    "kana": "これはほんです。",
    "translation": "Esto es un libro."
   },
   {
    "segments": [
     {
      "text": "今日",
      "reading": "きょう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "月曜日",
      "reading": "げつようび"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "今日は月曜日です。",
    "kana": "きょうはげつようびです。",
    "translation": "Hoy es lunes."
   },
   {
    "segments": [
     {
      "text": "山田",
      "reading": "やまだ"
     },
     {
      "text": "さん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "日本人",
      "reading": "にほんじん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "山田さんは日本人です。",
    "kana": "やまださんはにほんじんです。",
    "translation": "Yamada es japonés."
   }
  ]
 },
 {
  "id": "ja-arimasen",
  "title": "AはBじゃありません",
  "meaning": "A no es B",
  "pattern": "［tema］は［sustantivo］じゃありません",
  "explanation": [
   [
    {
     "text": "Es la forma negativa de です. Se usa para decir que algo no es lo que se dice."
    }
   ],
   [
    {
     "text": "じゃありません es la forma más común al hablar; ではありません significa lo mismo y suena un poco más formal."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "También se oye じゃないです, más informal."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "じゃありません",
      "slot": true,
      "alts": [
       "ではありません"
      ]
     },
     {
      "text": "。"
     }
    ],
    "text": "私は先生じゃありません。",
    "kana": "わたしはせんせいじゃありません。",
    "translation": "Yo no soy profesor."
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "じゃありません",
      "slot": true,
      "alts": [
       "ではありません"
      ]
     },
     {
      "text": "。"
     }
    ],
    "text": "これは水じゃありません。",
    "kana": "これはみずじゃありません。",
    "translation": "Esto no es agua."
   },
   {
    "segments": [
     {
      "text": "今日",
      "reading": "きょう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "日曜日",
      "reading": "にちようび"
     },
     {
      "text": "じゃありません",
      "slot": true,
      "alts": [
       "ではありません"
      ]
     },
     {
      "text": "。"
     }
    ],
    "text": "今日は日曜日じゃありません。",
    "kana": "きょうはにちようびじゃありません。",
    "translation": "Hoy no es domingo."
   },
   {
    "segments": [
     {
      "text": "山田",
      "reading": "やまだ"
     },
     {
      "text": "さん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "ではありません",
      "slot": true,
      "alts": [
       "じゃありません"
      ]
     },
     {
      "text": "。"
     }
    ],
    "text": "山田さんは学生ではありません。",
    "kana": "やまださんはがくせいではありません。",
    "translation": "Yamada no es estudiante."
   }
  ]
 },
 {
  "id": "ka",
  "title": "～か",
  "meaning": "Pregunta",
  "pattern": "［oración］か",
  "explanation": [
   [
    {
     "text": "Para hacer una pregunta basta con agregar か al final de la oración. No se usa signo de interrogación: el punto 。 es suficiente."
    }
   ],
   [
    {
     "text": "Con palabras interrogativas como "
    },
    {
     "text": "何",
     "reading": "なん"
    },
    {
     "text": " (qué), だれ (quién) o どこ (dónde) también se termina con か."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Al hablar, la voz sube al final, igual que en español."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "学生ですか。",
    "kana": "がくせいですか。",
    "translation": "¿Eres estudiante?"
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "何",
      "reading": "なん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これは何ですか。",
    "kana": "これはなんですか。",
    "translation": "¿Qué es esto?"
   },
   {
    "segments": [
     {
      "text": "田中",
      "reading": "たなか"
     },
     {
      "text": "さん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんは先生ですか。",
    "kana": "たなかさんはせんせいですか。",
    "translation": "¿Tanaka es profesor?"
   },
   {
    "segments": [
     {
      "text": "あの",
      "slot": true
     },
     {
      "text": "人",
      "reading": "ひと"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "だれ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "あの人はだれですか。",
    "kana": "あのひとはだれですか。",
    "translation": "¿Quién es esa persona?"
   },
   {
    "segments": [
     {
      "text": "トイレ"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "どこ",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "トイレはどこですか。",
    "kana": "トイレはどこですか。",
    "translation": "¿Dónde está el baño?"
   }
  ]
 },
 {
  "id": "no",
  "title": "AのB",
  "meaning": "B de A (posesión y relación)",
  "pattern": "［sustantivo］の［sustantivo］",
  "explanation": [
   [
    {
     "text": "の une dos sustantivos: el primero describe o es dueño del segundo. Es como «de» en español, pero en orden inverso: "
    },
    {
     "text": "私",
     "reading": "わたし"
    },
    {
     "text": "の"
    },
    {
     "text": "本",
     "reading": "ほん"
    },
    {
     "text": " = «el libro de mí» → «mi libro»."
    }
   ],
   [
    {
     "text": "También indica origen o tipo: "
    },
    {
     "text": "日本",
     "reading": "にほん"
    },
    {
     "text": "の"
    },
    {
     "text": "車",
     "reading": "くるま"
    },
    {
     "text": " = «carro de Japón», «carro japonés»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "だれの = «de quién»: だれのかさですか = «¿De quién es el paraguas?»."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私の本です。",
    "kana": "わたしのほんです。",
    "translation": "Es mi libro."
   },
   {
    "segments": [
     {
      "text": "田中",
      "reading": "たなか"
     },
     {
      "text": "さん"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんの車です。",
    "kana": "たなかさんのくるまです。",
    "translation": "Es el carro de Tanaka."
   },
   {
    "segments": [
     {
      "text": "日本",
      "reading": "にほん"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本の車です。",
    "kana": "にほんのくるまです。",
    "translation": "Es un carro japonés."
   },
   {
    "segments": [
     {
      "text": "友",
      "reading": "とも"
     },
     {
      "text": "だち"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "名前",
      "reading": "なまえ"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "山田",
      "reading": "やまだ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "友だちの名前は山田です。",
    "kana": "ともだちのなまえはやまだです。",
    "translation": "El nombre de mi amigo es Yamada."
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "だれ"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "かさ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これはだれのかさですか。",
    "kana": "これはだれのかさですか。",
    "translation": "¿De quién es este paraguas?"
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これは私の本です。",
    "kana": "これはわたしのほんです。",
    "translation": "Este es mi libro."
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "田中",
      "reading": "たなか"
     },
     {
      "text": "さん"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これは田中さんの車です。",
    "kana": "これはたなかさんのくるまです。",
    "translation": "Este es el carro de Tanaka."
   }
  ]
 },
 {
  "id": "kore-sore-are",
  "title": "これ・それ・あれ・どれ",
  "meaning": "Esto, eso, aquello, ¿cuál?",
  "pattern": "これ／それ／あれ は［sustantivo］です",
  "explanation": [
   [
    {
     "text": "Indican cosas según la distancia: これ = esto (cerca de quien habla), それ = eso (cerca de quien escucha), あれ = aquello (lejos de los dos). どれ pregunta «¿cuál?»."
    }
   ],
   [
    {
     "text": "Antes de un sustantivo se usan この、その、あの、どの: この"
    },
    {
     "text": "本",
     "reading": "ほん"
    },
    {
     "text": " = «este libro»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "これ・それ・あれ van solos; この・その・あの siempre llevan un sustantivo después."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "これは水です。",
    "kana": "これはみずです。",
    "translation": "Esto es agua."
   },
   {
    "segments": [
     {
      "text": "それ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "何",
      "reading": "なん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "それは何ですか。",
    "kana": "それはなんですか。",
    "translation": "¿Qué es eso?"
   },
   {
    "segments": [
     {
      "text": "あれ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "山",
      "reading": "やま"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "あれは山です。",
    "kana": "あれはやまです。",
    "translation": "Aquello es una montaña."
   },
   {
    "segments": [
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "かばん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "どれ",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私のかばんはどれですか。",
    "kana": "わたしのかばんはどれですか。",
    "translation": "¿Cuál es mi bolsa?"
   },
   {
    "segments": [
     {
      "text": "この",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "高",
      "reading": "たか"
     },
     {
      "text": "いです。"
     }
    ],
    "text": "この本は高いです。",
    "kana": "このほんはたかいです。",
    "translation": "Este libro es caro."
   }
  ]
 },
 {
  "id": "o",
  "title": "［objeto］を［verbo］ます",
  "meaning": "Objeto directo",
  "pattern": "［objeto］を［verbo］ます",
  "explanation": [
   [
    {
     "text": "を marca el objeto: lo que recibe la acción del verbo. "
    },
    {
     "text": "水",
     "reading": "みず"
    },
    {
     "text": "を"
    },
    {
     "text": "飲",
     "reading": "の"
    },
    {
     "text": "みます = «tomo agua»."
    }
   ],
   [
    {
     "text": "El verbo va siempre al final. La forma ～ます es la forma cortés del presente y del futuro: "
    },
    {
     "text": "飲",
     "reading": "の"
    },
    {
     "text": "みます = «tomo» o «voy a tomar»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "を se pronuncia «o»; solo se usa como partícula."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "飲",
      "reading": "の"
     },
     {
      "text": "み"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "水を飲みます。",
    "kana": "みずをのみます。",
    "translation": "Tomo agua."
   },
   {
    "segments": [
     {
      "text": "パン"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べ"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "パンを食べます。",
    "kana": "パンをたべます。",
    "translation": "Como pan."
   },
   {
    "segments": [
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "読",
      "reading": "よ"
     },
     {
      "text": "み"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "本を読みます。",
    "kana": "ほんをよみます。",
    "translation": "Leo un libro."
   },
   {
    "segments": [
     {
      "text": "日本語",
      "reading": "にほんご"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "話",
      "reading": "はな"
     },
     {
      "text": "し"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本語を話します。",
    "kana": "にほんごをはなします。",
    "translation": "Hablo japonés."
   },
   {
    "segments": [
     {
      "text": "テレビ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "テレビを見ます。",
    "kana": "テレビをみます。",
    "translation": "Veo la tele."
   }
  ]
 },
 {
  "id": "ni-he",
  "title": "［lugar］に／へ［verbo de movimiento］・［hora］に",
  "meaning": "Destino y momento",
  "pattern": "［lugar］に／へ　行きます・来ます・帰ります",
  "explanation": [
   [
    {
     "text": "Con verbos de movimiento (ir, venir, regresar), に o へ marcan el destino: "
    },
    {
     "text": "学校",
     "reading": "がっこう"
    },
    {
     "text": "に"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます = «voy a la escuela». へ se pronuncia «e» y significa lo mismo."
    }
   ],
   [
    {
     "text": "に también marca un momento exacto: "
    },
    {
     "text": "七時",
     "reading": "しちじ"
    },
    {
     "text": "に = «a las siete», "
    },
    {
     "text": "日曜日",
     "reading": "にちようび"
    },
    {
     "text": "に = «el domingo»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Con palabras relativas como "
    },
    {
     "text": "今日",
     "reading": "きょう"
    },
    {
     "text": " (hoy) o "
    },
    {
     "text": "明日",
     "reading": "あした"
    },
    {
     "text": " (mañana) no se usa に."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "学校",
      "reading": "がっこう"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "へ"
      ]
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "学校に行きます。",
    "kana": "がっこうにいきます。",
    "translation": "Voy a la escuela."
   },
   {
    "segments": [
     {
      "text": "日本",
      "reading": "にほん"
     },
     {
      "text": "へ",
      "slot": true,
      "alts": [
       "に"
      ]
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本へ行きます。",
    "kana": "にほんへいきます。",
    "translation": "Voy a Japón."
   },
   {
    "segments": [
     {
      "text": "七時",
      "reading": "しちじ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "おき"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "七時におきます。",
    "kana": "しちじにおきます。",
    "translation": "Me levanto a las siete."
   },
   {
    "segments": [
     {
      "text": "日曜日",
      "reading": "にちようび"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "友",
      "reading": "とも"
     },
     {
      "text": "だち"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "会",
      "reading": "あ"
     },
     {
      "text": "い"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日曜日に友だちに会います。",
    "kana": "にちようびにともだちにあいます。",
    "translation": "El domingo veo a un amigo."
   },
   {
    "segments": [
     {
      "text": "うち"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "へ"
      ]
     },
     {
      "text": "帰",
      "reading": "かえ"
     },
     {
      "text": "り"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "うちに帰ります。",
    "kana": "うちにかえります。",
    "translation": "Regreso a casa."
   }
  ]
 },
 {
  "id": "de",
  "title": "［lugar／medio］で",
  "meaning": "Dónde ocurre algo y con qué",
  "pattern": "［lugar］で［acción］ます・［medio］で",
  "explanation": [
   [
    {
     "text": "で marca el lugar donde se hace una acción: "
    },
    {
     "text": "家",
     "reading": "いえ"
    },
    {
     "text": "でテレビを"
    },
    {
     "text": "見",
     "reading": "み"
    },
    {
     "text": "ます = «veo la tele en casa»."
    }
   ],
   [
    {
     "text": "También marca el medio o instrumento: バスで = «en autobús», "
    },
    {
     "text": "日本語",
     "reading": "にほんご"
    },
    {
     "text": "で = «en japonés»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Compara: "
    },
    {
     "text": "学校",
     "reading": "がっこう"
    },
    {
     "text": "に"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます (destino) / "
    },
    {
     "text": "学校",
     "reading": "がっこう"
    },
    {
     "text": "で"
    },
    {
     "text": "勉強",
     "reading": "べんきょう"
    },
    {
     "text": "します (lugar de la acción)."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "図書館",
      "reading": "としょかん"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "読",
      "reading": "よ"
     },
     {
      "text": "み"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "図書館で本を読みます。",
    "kana": "としょかんでほんをよみます。",
    "translation": "Leo libros en la biblioteca."
   },
   {
    "segments": [
     {
      "text": "家",
      "reading": "いえ"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "テレビ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "家でテレビを見ます。",
    "kana": "いえでテレビをみます。",
    "translation": "Veo la tele en casa."
   },
   {
    "segments": [
     {
      "text": "バス"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "学校",
      "reading": "がっこう"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "へ"
      ]
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "バスで学校に行きます。",
    "kana": "バスでがっこうにいきます。",
    "translation": "Voy a la escuela en autobús."
   },
   {
    "segments": [
     {
      "text": "日本語",
      "reading": "にほんご"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "話",
      "reading": "はな"
     },
     {
      "text": "し"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本語で話します。",
    "kana": "にほんごではなします。",
    "translation": "Hablo en japonés."
   },
   {
    "segments": [
     {
      "text": "レストラン"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べ"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "レストランで食べます。",
    "kana": "レストランでたべます。",
    "translation": "Como en un restaurante."
   }
  ]
 },
 {
  "id": "mashita",
  "title": "～ました・～ませんでした",
  "meaning": "Pasado cortés",
  "pattern": "［verbo］ます → ました（afirmativo）・ませんでした（negativo）",
  "explanation": [
   [
    {
     "text": "Para hablar del pasado se cambia ～ます por ～ました: "
    },
    {
     "text": "見",
     "reading": "み"
    },
    {
     "text": "ます (veo) → "
    },
    {
     "text": "見",
     "reading": "み"
    },
    {
     "text": "ました (vi)."
    }
   ],
   [
    {
     "text": "Para el pasado negativo, ～ませんでした: "
    },
    {
     "text": "食",
     "reading": "た"
    },
    {
     "text": "べませんでした = «no comí»."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Presente negativo: ～ません ("
    },
    {
     "text": "飲",
     "reading": "の"
    },
    {
     "text": "みません = «no tomo»)."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "昨日",
      "reading": "きのう"
     },
     {
      "text": "、"
     },
     {
      "text": "映画",
      "reading": "えいが"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "昨日、映画を見ました。",
    "kana": "きのう、えいがをみました。",
    "translation": "Ayer vi una película."
   },
   {
    "segments": [
     {
      "text": "朝",
      "reading": "あさ"
     },
     {
      "text": "ごはん"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べ"
     },
     {
      "text": "ませんでした",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "朝ごはんを食べませんでした。",
    "kana": "あさごはんをたべませんでした。",
    "translation": "No desayuné."
   },
   {
    "segments": [
     {
      "text": "先週",
      "reading": "せんしゅう"
     },
     {
      "text": "、"
     },
     {
      "text": "京都",
      "reading": "きょうと"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "へ"
      ]
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "先週、京都に行きました。",
    "kana": "せんしゅう、きょうとにいきました。",
    "translation": "La semana pasada fui a Kioto."
   },
   {
    "segments": [
     {
      "text": "昨日",
      "reading": "きのう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "勉強",
      "reading": "べんきょう"
     },
     {
      "text": "し"
     },
     {
      "text": "ませんでした",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "昨日は勉強しませんでした。",
    "kana": "きのうはべんきょうしませんでした。",
    "translation": "Ayer no estudié."
   },
   {
    "segments": [
     {
      "text": "昨日",
      "reading": "きのう"
     },
     {
      "text": "、テレビ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "昨日、テレビを見ました。",
    "kana": "きのう、テレビをみました。",
    "translation": "Ayer vi la tele."
   }
  ]
 },
 {
  "id": "tai",
  "title": "～たいです",
  "meaning": "Querer hacer algo",
  "pattern": "［verbo sin ます］＋たいです",
  "explanation": [
   [
    {
     "text": "Para decir que quieres hacer algo, quita ます al verbo y agrega たいです: "
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます → "
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きたいです = «quiero ir»."
    }
   ],
   [
    {
     "text": "Negativo: ～たくないです ("
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きたくないです = «no quiero ir»). Para preguntar: ～たいですか."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Con ～たい, el objeto puede marcarse con を o con が: "
    },
    {
     "text": "水",
     "reading": "みず"
    },
    {
     "text": "が"
    },
    {
     "text": "飲",
     "reading": "の"
    },
    {
     "text": "みたいです."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "日本",
      "reading": "にほん"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "へ"
      ]
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "日本に行きたいです。",
    "kana": "にほんにいきたいです。",
    "translation": "Quiero ir a Japón."
   },
   {
    "segments": [
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "が",
      "slot": true,
      "alts": [
       "を"
      ]
     },
     {
      "text": "飲",
      "reading": "の"
     },
     {
      "text": "み"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "水が飲みたいです。",
    "kana": "みずがのみたいです。",
    "translation": "Quiero tomar agua."
   },
   {
    "segments": [
     {
      "text": "何",
      "reading": "なに"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べ"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です"
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "何を食べたいですか。",
    "kana": "なにをたべたいですか。",
    "translation": "¿Qué quieres comer?"
   },
   {
    "segments": [
     {
      "text": "今日",
      "reading": "きょう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "何",
      "reading": "なに"
     },
     {
      "text": "もし"
     },
     {
      "text": "たくない",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "今日は何もしたくないです。",
    "kana": "きょうはなにもしたくないです。",
    "translation": "Hoy no quiero hacer nada."
   }
  ]
 }
];

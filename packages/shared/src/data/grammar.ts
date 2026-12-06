// Generado por data/scripts/build-grammar.mjs a partir de data/grammar/n5-es.json y vocab-es.json. No editar a mano.
import type { GrammarPoint, GrammarWord } from '../grammar.js';

export const GRAMMAR_N5: GrammarPoint[] = [
 {
  "id": "wa-desu",
  "title": "AはBです",
  "meaning": "A es B",
  "pattern": "［tema］は［sustantivo］です",
  "pieces": [
   "は",
   "です"
  ],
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
   },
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
      "text": "メキシコ"
     },
     {
      "text": "人",
      "reading": "じん"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私はメキシコ人です。",
    "kana": "わたしはメキシコじんです。",
    "translation": "Soy mexicano."
   },
   {
    "segments": [
     {
      "text": "父",
      "reading": "ちち"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "医者",
      "reading": "いしゃ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "父は医者です。",
    "kana": "ちちはいしゃです。",
    "translation": "Mi papá es médico."
   },
   {
    "segments": [
     {
      "text": "今",
      "reading": "いま"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "三時",
      "reading": "さんじ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "今は三時です。",
    "kana": "いまはさんじです。",
    "translation": "Ahora son las tres."
   }
  ]
 },
 {
  "id": "ja-arimasen",
  "title": "AはBじゃありません",
  "meaning": "A no es B",
  "pattern": "［tema］は［sustantivo］じゃありません",
  "pieces": [
   "じゃありません",
   "ではありません"
  ],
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
      "text": "私",
      "reading": "わたし"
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
    "text": "あれは私の車じゃありません。",
    "kana": "あれはわたしのくるまじゃありません。",
    "translation": "Aquel no es mi carro."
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
      "text": "医者",
      "reading": "いしゃ"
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
    "text": "田中さんは医者じゃありません。",
    "kana": "たなかさんはいしゃじゃありません。",
    "translation": "Tanaka no es médico."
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
      "text": "日本",
      "reading": "にほん"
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
    "text": "それは日本の本じゃありません。",
    "kana": "それはにほんのほんじゃありません。",
    "translation": "Eso no es un libro japonés."
   },
   {
    "segments": [
     {
      "text": "明日",
      "reading": "あした"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "休",
      "reading": "やす"
     },
     {
      "text": "み"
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
    "text": "明日は休みじゃありません。",
    "kana": "あしたはやすみじゃありません。",
    "translation": "Mañana no es día libre."
   }
  ]
 },
 {
  "id": "ka",
  "title": "～か",
  "meaning": "Pregunta",
  "pattern": "［oración］か",
  "pieces": [
   "か"
  ],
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
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "山田さんは日本人ですか。",
    "kana": "やまださんはにほんじんですか。",
    "translation": "¿Yamada es japonés?"
   },
   {
    "segments": [
     {
      "text": "コーヒー"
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
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "コーヒーを飲みますか。",
    "kana": "コーヒーをのみますか。",
    "translation": "¿Tomas café?"
   },
   {
    "segments": [
     {
      "text": "今",
      "reading": "いま"
     },
     {
      "text": "、"
     },
     {
      "text": "何時",
      "reading": "なんじ"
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
    "text": "今、何時ですか。",
    "kana": "いま、なんじですか。",
    "translation": "¿Qué hora es ahora?"
   }
  ]
 },
 {
  "id": "mo",
  "title": "～も",
  "meaning": "También / tampoco",
  "pattern": "［A］も［B］です・［objeto］も［verbo］",
  "pieces": [
   "も"
  ],
  "explanation": [
   [
    {
     "text": "も significa «también». Va en el lugar de は, が o を: "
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
     "text": "です → "
    },
    {
     "text": "田中",
     "reading": "たなか"
    },
    {
     "text": "さんも"
    },
    {
     "text": "学生",
     "reading": "がくせい"
    },
    {
     "text": "です («Tanaka también es estudiante»)."
    }
   ],
   [
    {
     "text": "Con un verbo en negativo significa «tampoco»: "
    },
    {
     "text": "田中",
     "reading": "たなか"
    },
    {
     "text": "さんも"
    },
    {
     "text": "来",
     "reading": "き"
    },
    {
     "text": "ませんでした («Tanaka tampoco vino»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Nunca se dice はも ni をも: も los reemplaza. Con に, で o へ se suma: "
    },
    {
     "text": "学校",
     "reading": "がっこう"
    },
    {
     "text": "にも"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます."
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
      "text": "も",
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
    "text": "私も学生です。",
    "kana": "わたしもがくせいです。",
    "translation": "Yo también soy estudiante."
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
      "text": "も",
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
    "text": "山田さんも先生です。",
    "kana": "やまださんもせんせいです。",
    "translation": "Yamada también es profesor."
   },
   {
    "segments": [
     {
      "text": "これ",
      "slot": true
     },
     {
      "text": "も",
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
    "text": "これも私の本です。",
    "kana": "これもわたしのほんです。",
    "translation": "Este también es mi libro."
   },
   {
    "segments": [
     {
      "text": "パン"
     },
     {
      "text": "も",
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
    "text": "パンも食べます。",
    "kana": "パンもたべます。",
    "translation": "También como pan."
   },
   {
    "segments": [
     {
      "text": "コーヒー"
     },
     {
      "text": "も",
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
    "text": "コーヒーも飲みます。",
    "kana": "コーヒーものみます。",
    "translation": "También tomo café."
   },
   {
    "segments": [
     {
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "も",
      "slot": true
     },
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
    "text": "私も日本に行きたいです。",
    "kana": "わたしもにほんにいきたいです。",
    "translation": "Yo también quiero ir a Japón."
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
      "text": "も",
      "slot": true
     },
     {
      "text": "来",
      "reading": "き"
     },
     {
      "text": "ませんでした",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんも来ませんでした。",
    "kana": "たなかさんもきませんでした。",
    "translation": "Tanaka tampoco vino."
   },
   {
    "segments": [
     {
      "text": "今日",
      "reading": "きょう"
     },
     {
      "text": "も",
      "slot": true
     },
     {
      "text": "雨",
      "reading": "あめ"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "今日も雨です。",
    "kana": "きょうもあめです。",
    "translation": "Hoy también llueve."
   }
  ]
 },
 {
  "id": "no",
  "title": "AのB",
  "meaning": "B de A (posesión y relación)",
  "pattern": "［sustantivo］の［sustantivo］",
  "pieces": [
   "の"
  ],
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
   },
   {
    "segments": [
     {
      "text": "日本語",
      "reading": "にほんご"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "先生",
      "reading": "せんせい"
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
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本語の先生は田中さんです。",
    "kana": "にほんごのせんせいはたなかさんです。",
    "translation": "El profesor de japonés es Tanaka."
   }
  ]
 },
 {
  "id": "kore-sore-are",
  "title": "これ・それ・あれ・どれ",
  "meaning": "Esto, eso, aquello, ¿cuál?",
  "pattern": "これ／それ／あれ は［sustantivo］です",
  "pieces": [
   "これ",
   "それ",
   "あれ",
   "どれ",
   "この",
   "その",
   "あの",
   "どの"
  ],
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
   },
   {
    "segments": [
     {
      "text": "その",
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
      "text": "私",
      "reading": "わたし"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "そのかばんは私のです。",
    "kana": "そのかばんはわたしのです。",
    "translation": "Esa bolsa es mía."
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
    "text": "あの人は先生です。",
    "kana": "あのひとはせんせいです。",
    "translation": "Aquella persona es profesora."
   },
   {
    "segments": [
     {
      "text": "どの",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "いいです"
     },
     {
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "どの本がいいですか。",
    "kana": "どのほんがいいですか。",
    "translation": "¿Qué libro te parece bien?"
   }
  ]
 },
 {
  "id": "koko-soko",
  "title": "ここ・そこ・あそこ・どこ",
  "meaning": "Aquí, ahí, allá, ¿dónde?",
  "pattern": "［lugar］は ここ／そこ／あそこ です",
  "pieces": [
   "ここ",
   "そこ",
   "あそこ",
   "どこ"
  ],
  "explanation": [
   [
    {
     "text": "Como これ・それ・あれ, pero para lugares: ここ = aquí (cerca de quien habla), そこ = ahí (cerca de quien escucha), あそこ = allá (lejos de los dos). どこ pregunta «¿dónde?»."
    }
   ],
   [
    {
     "text": "Se usan como cualquier lugar, con sus partículas: ここで"
    },
    {
     "text": "食",
     "reading": "た"
    },
    {
     "text": "べます («como aquí»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Más formales: こちら・そちら・あちら・どちら."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "ここ",
      "slot": true
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "学校",
      "reading": "がっこう"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "ここは学校です。",
    "kana": "ここはがっこうです。",
    "translation": "Aquí es la escuela."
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
      "text": "あそこ",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "トイレはあそこです。",
    "kana": "トイレはあそこです。",
    "translation": "El baño está allá."
   },
   {
    "segments": [
     {
      "text": "駅",
      "reading": "えき"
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
    "text": "駅はどこですか。",
    "kana": "えきはどこですか。",
    "translation": "¿Dónde está la estación?"
   },
   {
    "segments": [
     {
      "text": "そこ",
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
      "text": "席",
      "reading": "せき"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "そこは私の席です。",
    "kana": "そこはわたしのせきです。",
    "translation": "Ahí es mi asiento."
   },
   {
    "segments": [
     {
      "text": "ここ",
      "slot": true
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
    "text": "ここで食べます。",
    "kana": "ここでたべます。",
    "translation": "Como aquí."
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
      "text": "どこ",
      "slot": true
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
      "text": "か",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんはどこに行きましたか。",
    "kana": "たなかさんはどこにいきましたか。",
    "translation": "¿A dónde fue Tanaka?"
   },
   {
    "segments": [
     {
      "text": "あそこ",
      "slot": true
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "銀行",
      "reading": "ぎんこう"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "あります",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "あそこに銀行があります。",
    "kana": "あそこにぎんこうがあります。",
    "translation": "Allá hay un banco."
   },
   {
    "segments": [
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "そこ",
      "slot": true
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "います",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "先生はそこにいます。",
    "kana": "せんせいはそこにいます。",
    "translation": "El profesor está ahí."
   }
  ]
 },
 {
  "id": "o",
  "title": "［objeto］を［verbo］ます",
  "meaning": "Objeto directo",
  "pattern": "［objeto］を［verbo］ます",
  "pieces": [
   "を",
   "ます"
  ],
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
   },
   {
    "segments": [
     {
      "text": "毎朝",
      "reading": "まいあさ"
     },
     {
      "text": "、コーヒー"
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
    "text": "毎朝、コーヒーを飲みます。",
    "kana": "まいあさ、コーヒーをのみます。",
    "translation": "Todas las mañanas tomo café."
   },
   {
    "segments": [
     {
      "text": "手紙",
      "reading": "てがみ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "書",
      "reading": "か"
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
    "text": "手紙を書きます。",
    "kana": "てがみをかきます。",
    "translation": "Escribo una carta."
   },
   {
    "segments": [
     {
      "text": "音楽",
      "reading": "おんがく"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "聞",
      "reading": "き"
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
    "text": "音楽を聞きます。",
    "kana": "おんがくをききます。",
    "translation": "Escucho música."
   }
  ]
 },
 {
  "id": "ni-he",
  "title": "［lugar］に／へ［verbo de movimiento］・［hora］に",
  "meaning": "Destino y momento",
  "pattern": "［lugar］に／へ　行きます・来ます・帰ります",
  "pieces": [
   "に",
   "へ"
  ],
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
   },
   {
    "segments": [
     {
      "text": "毎日",
      "reading": "まいにち"
     },
     {
      "text": "、"
     },
     {
      "text": "会社",
      "reading": "かいしゃ"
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
    "text": "毎日、会社に行きます。",
    "kana": "まいにち、かいしゃにいきます。",
    "translation": "Todos los días voy a la empresa."
   },
   {
    "segments": [
     {
      "text": "十二時",
      "reading": "じゅうにじ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "寝",
      "reading": "ね"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "十二時に寝ます。",
    "kana": "じゅうにじにねます。",
    "translation": "Me duermo a las doce."
   },
   {
    "segments": [
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "手紙",
      "reading": "てがみ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "書",
      "reading": "か"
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
    "text": "先生に手紙を書きます。",
    "kana": "せんせいにてがみをかきます。",
    "translation": "Le escribo una carta al profesor."
   }
  ]
 },
 {
  "id": "de",
  "title": "［lugar／medio］で",
  "meaning": "Dónde ocurre algo y con qué",
  "pattern": "［lugar］で［acción］ます・［medio］で",
  "pieces": [
   "で"
  ],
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
   },
   {
    "segments": [
     {
      "text": "はし"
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
    "text": "はしで食べます。",
    "kana": "はしでたべます。",
    "translation": "Como con palillos."
   },
   {
    "segments": [
     {
      "text": "公園",
      "reading": "こうえん"
     },
     {
      "text": "で",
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
      "slot": true,
      "alts": [
       "と"
      ]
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
    "text": "公園で友だちに会います。",
    "kana": "こうえんでともだちにあいます。",
    "translation": "Veo a un amigo en el parque."
   },
   {
    "segments": [
     {
      "text": "ペン"
     },
     {
      "text": "で",
      "slot": true
     },
     {
      "text": "名前",
      "reading": "なまえ"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "書",
      "reading": "か"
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
    "text": "ペンで名前を書きます。",
    "kana": "ペンでなまえをかきます。",
    "translation": "Escribo el nombre con pluma."
   }
  ]
 },
 {
  "id": "to",
  "title": "AとB・［persona］と",
  "meaning": "«Y» entre cosas; «con» alguien",
  "pattern": "［sustantivo］と［sustantivo］・［persona］と［verbo］",
  "pieces": [
   "と"
  ],
  "explanation": [
   [
    {
     "text": "Entre dos sustantivos, と es «y»: パンと"
    },
    {
     "text": "卵",
     "reading": "たまご"
    },
    {
     "text": " («pan y huevo»). Solo une sustantivos, no oraciones."
    }
   ],
   [
    {
     "text": "Después de una persona, と es «con»: "
    },
    {
     "text": "友",
     "reading": "とも"
    },
    {
     "text": "だちと"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます («voy con un amigo»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Para decir «solo», sin compañía: "
    },
    {
     "text": "一人",
     "reading": "ひとり"
    },
    {
     "text": "で"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きます."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "パン"
     },
     {
      "text": "と",
      "slot": true
     },
     {
      "text": "卵",
      "reading": "たまご"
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
    "text": "パンと卵を食べます。",
    "kana": "パンとたまごをたべます。",
    "translation": "Como pan y huevo."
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
      "text": "と",
      "slot": true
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
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "友だちと映画を見ます。",
    "kana": "ともだちとえいがをみます。",
    "translation": "Veo una película con un amigo."
   },
   {
    "segments": [
     {
      "text": "母",
      "reading": "はは"
     },
     {
      "text": "と",
      "slot": true
     },
     {
      "text": "買",
      "reading": "か"
     },
     {
      "text": "い"
     },
     {
      "text": "物",
      "reading": "もの"
     },
     {
      "text": "に",
      "slot": true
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
    "text": "母と買い物に行きます。",
    "kana": "ははとかいものにいきます。",
    "translation": "Voy de compras con mi mamá."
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
      "text": "と",
      "slot": true
     },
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
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんと山田さんは学生です。",
    "kana": "たなかさんとやまださんはがくせいです。",
    "translation": "Tanaka y Yamada son estudiantes."
   },
   {
    "segments": [
     {
      "text": "家族",
      "reading": "かぞく"
     },
     {
      "text": "と",
      "slot": true
     },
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
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "家族と日本に行きました。",
    "kana": "かぞくとにほんにいきました。",
    "translation": "Fui a Japón con mi familia."
   },
   {
    "segments": [
     {
      "text": "犬",
      "reading": "いぬ"
     },
     {
      "text": "と",
      "slot": true
     },
     {
      "text": "公園",
      "reading": "こうえん"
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
    "text": "犬と公園に行きます。",
    "kana": "いぬとこうえんにいきます。",
    "translation": "Voy al parque con mi perro."
   },
   {
    "segments": [
     {
      "text": "姉",
      "reading": "あね"
     },
     {
      "text": "と",
      "slot": true
     },
     {
      "text": "テニス"
     },
     {
      "text": "を",
      "slot": true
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
    "text": "姉とテニスをします。",
    "kana": "あねとテニスをします。",
    "translation": "Juego tenis con mi hermana mayor."
   },
   {
    "segments": [
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "と",
      "slot": true
     },
     {
      "text": "ペン"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "買",
      "reading": "か"
     },
     {
      "text": "い"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "本とペンを買いました。",
    "kana": "ほんとペンをかいました。",
    "translation": "Compré un libro y una pluma."
   }
  ]
 },
 {
  "id": "kara-made",
  "title": "～から～まで",
  "meaning": "Desde… hasta…",
  "pattern": "［hora／lugar］から［hora／lugar］まで",
  "pieces": [
   "から",
   "まで"
  ],
  "explanation": [
   [
    {
     "text": "から marca el punto de partida («desde») y まで el límite («hasta»), en el tiempo o en el espacio."
    }
   ],
   [
    {
     "text": "Pueden ir juntas o solas: "
    },
    {
     "text": "銀行",
     "reading": "ぎんこう"
    },
    {
     "text": "は"
    },
    {
     "text": "三時",
     "reading": "さんじ"
    },
    {
     "text": "までです («el banco abre hasta las tres»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Para decir de dónde es alguien también sirve から: メキシコから"
    },
    {
     "text": "来",
     "reading": "き"
    },
    {
     "text": "ました («vengo de México»)."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "九時",
      "reading": "くじ"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "五時",
      "reading": "ごじ"
     },
     {
      "text": "まで",
      "slot": true
     },
     {
      "text": "働",
      "reading": "はたら"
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
    "text": "九時から五時まで働きます。",
    "kana": "くじからごじまではたらきます。",
    "translation": "Trabajo de nueve a cinco."
   },
   {
    "segments": [
     {
      "text": "銀行",
      "reading": "ぎんこう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "三時",
      "reading": "さんじ"
     },
     {
      "text": "まで",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "銀行は三時までです。",
    "kana": "ぎんこうはさんじまでです。",
    "translation": "El banco abre hasta las tres."
   },
   {
    "segments": [
     {
      "text": "家",
      "reading": "いえ"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "駅",
      "reading": "えき"
     },
     {
      "text": "まで",
      "slot": true
     },
     {
      "text": "歩",
      "reading": "ある"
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
    "text": "家から駅まで歩きます。",
    "kana": "いえからえきまであるきます。",
    "translation": "Camino de mi casa a la estación."
   },
   {
    "segments": [
     {
      "text": "学校",
      "reading": "がっこう"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "八時",
      "reading": "はちじ"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "学校は八時からです。",
    "kana": "がっこうははちじからです。",
    "translation": "La escuela empieza a las ocho."
   },
   {
    "segments": [
     {
      "text": "東京",
      "reading": "とうきょう"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "大阪",
      "reading": "おおさか"
     },
     {
      "text": "まで",
      "slot": true
     },
     {
      "text": "新幹線",
      "reading": "しんかんせん"
     },
     {
      "text": "で",
      "slot": true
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
    "text": "東京から大阪まで新幹線で行きます。",
    "kana": "とうきょうからおおさかまでしんかんせんでいきます。",
    "translation": "Voy de Tokio a Osaka en tren bala."
   },
   {
    "segments": [
     {
      "text": "月曜日",
      "reading": "げつようび"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "金曜日",
      "reading": "きんようび"
     },
     {
      "text": "まで",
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
    "text": "月曜日から金曜日まで学校に行きます。",
    "kana": "げつようびからきんようびまでがっこうにいきます。",
    "translation": "Voy a la escuela de lunes a viernes."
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
      "text": "十時",
      "reading": "じゅうじ"
     },
     {
      "text": "まで",
      "slot": true
     },
     {
      "text": "寝",
      "reading": "ね"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "昨日は十時まで寝ました。",
    "kana": "きのうはじゅうじまでねました。",
    "translation": "Ayer dormí hasta las diez."
   },
   {
    "segments": [
     {
      "text": "メキシコ"
     },
     {
      "text": "から",
      "slot": true
     },
     {
      "text": "来",
      "reading": "き"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "メキシコから来ました。",
    "kana": "メキシコからきました。",
    "translation": "Vengo de México."
   }
  ]
 },
 {
  "id": "mashita",
  "title": "～ました・～ませんでした",
  "meaning": "Pasado cortés",
  "pattern": "［verbo］ます → ました（afirmativo）・ませんでした（negativo）",
  "pieces": [
   "ました",
   "ません",
   "ませんでした"
  ],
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
   },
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
      "text": "友",
      "reading": "とも"
     },
     {
      "text": "だち"
     },
     {
      "text": "に",
      "slot": true,
      "alts": [
       "と"
      ]
     },
     {
      "text": "会",
      "reading": "あ"
     },
     {
      "text": "い"
     },
     {
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "昨日、友だちに会いました。",
    "kana": "きのう、ともだちにあいました。",
    "translation": "Ayer vi a un amigo."
   },
   {
    "segments": [
     {
      "text": "今朝",
      "reading": "けさ"
     },
     {
      "text": "、コーヒー"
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
      "text": "ませんでした",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "今朝、コーヒーを飲みませんでした。",
    "kana": "けさ、コーヒーをのみませんでした。",
    "translation": "Esta mañana no tomé café."
   },
   {
    "segments": [
     {
      "text": "去年",
      "reading": "きょねん"
     },
     {
      "text": "、"
     },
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
      "text": "ました",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "去年、日本に行きました。",
    "kana": "きょねん、にほんにいきました。",
    "translation": "El año pasado fui a Japón."
   }
  ]
 },
 {
  "id": "tai",
  "title": "～たいです",
  "meaning": "Querer hacer algo",
  "pattern": "［verbo sin ます］＋たいです",
  "pieces": [
   "たい",
   "たくない"
  ],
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
   },
   {
    "segments": [
     {
      "text": "新",
      "reading": "あたら"
     },
     {
      "text": "しい"
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "が",
      "slot": true,
      "alts": [
       "を"
      ]
     },
     {
      "text": "買",
      "reading": "か"
     },
     {
      "text": "い"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "新しい車が買いたいです。",
    "kana": "あたらしいくるまがかいたいです。",
    "translation": "Quiero comprar un carro nuevo."
   },
   {
    "segments": [
     {
      "text": "映画",
      "reading": "えいが"
     },
     {
      "text": "が",
      "slot": true,
      "alts": [
       "を"
      ]
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "映画が見たいです。",
    "kana": "えいががみたいです。",
    "translation": "Quiero ver una película."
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
      "text": "勉強",
      "reading": "べんきょう"
     },
     {
      "text": "し"
     },
     {
      "text": "たい",
      "slot": true
     },
     {
      "text": "です。"
     }
    ],
    "text": "日本語を勉強したいです。",
    "kana": "にほんごをべんきょうしたいです。",
    "translation": "Quiero estudiar japonés."
   },
   {
    "segments": [
     {
      "text": "明日",
      "reading": "あした"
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
    "text": "明日はどこに行きたいですか。",
    "kana": "あしたはどこにいきたいですか。",
    "translation": "¿A dónde quieres ir mañana?"
   }
  ]
 },
 {
  "id": "mashou",
  "title": "～ましょう・～ませんか",
  "meaning": "Invitar y proponer",
  "pattern": "［verbo］ませんか・［verbo］ましょう",
  "pieces": [
   "ましょう"
  ],
  "explanation": [
   [
    {
     "text": "〜ませんか invita con cortesía: «¿no quieres…?». Aunque parece negativo, es una invitación: "
    },
    {
     "text": "一緒",
     "reading": "いっしょ"
    },
    {
     "text": "に"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きませんか («¿vamos juntos?»)."
    }
   ],
   [
    {
     "text": "〜ましょう propone o acepta: «hagámoslo». 〜ましょうか ofrece ayuda o pregunta qué hacer: "
    },
    {
     "text": "窓",
     "reading": "まど"
    },
    {
     "text": "を"
    },
    {
     "text": "開",
     "reading": "あ"
    },
    {
     "text": "けましょうか («¿abro la ventana?»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Para aceptar: ええ、"
    },
    {
     "text": "行",
     "reading": "い"
    },
    {
     "text": "きましょう. Para rechazar con cortesía: すみません、ちょっと…"
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "一緒",
      "reading": "いっしょ"
     },
     {
      "text": "に"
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
      "text": "ません",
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
    "text": "一緒に映画を見ませんか。",
    "kana": "いっしょにえいがをみませんか。",
    "translation": "¿Vemos una película juntos?"
   },
   {
    "segments": [
     {
      "text": "一緒",
      "reading": "いっしょ"
     },
     {
      "text": "に"
     },
     {
      "text": "昼",
      "reading": "ひる"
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
      "text": "ましょう",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "一緒に昼ごはんを食べましょう。",
    "kana": "いっしょにひるごはんをたべましょう。",
    "translation": "Comamos juntos."
   },
   {
    "segments": [
     {
      "text": "ちょっと"
     },
     {
      "text": "休",
      "reading": "やす"
     },
     {
      "text": "み"
     },
     {
      "text": "ましょう",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "ちょっと休みましょう。",
    "kana": "ちょっとやすみましょう。",
    "translation": "Descansemos un poco."
   },
   {
    "segments": [
     {
      "text": "明日",
      "reading": "あした"
     },
     {
      "text": "、"
     },
     {
      "text": "公園",
      "reading": "こうえん"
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
      "text": "ません",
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
    "text": "明日、公園に行きませんか。",
    "kana": "あした、こうえんにいきませんか。",
    "translation": "¿Vamos al parque mañana?"
   },
   {
    "segments": [
     {
      "text": "窓",
      "reading": "まど"
     },
     {
      "text": "を",
      "slot": true
     },
     {
      "text": "開",
      "reading": "あ"
     },
     {
      "text": "け"
     },
     {
      "text": "ましょう",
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
    "text": "窓を開けましょうか。",
    "kana": "まどをあけましょうか。",
    "translation": "¿Abro la ventana?"
   },
   {
    "segments": [
     {
      "text": "コーヒー"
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
      "text": "ません",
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
    "text": "コーヒーを飲みませんか。",
    "kana": "コーヒーをのみませんか。",
    "translation": "¿Tomamos un café?"
   },
   {
    "segments": [
     {
      "text": "駅",
      "reading": "えき"
     },
     {
      "text": "で",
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
      "text": "ましょう",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "駅で会いましょう。",
    "kana": "えきであいましょう。",
    "translation": "Veámonos en la estación."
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
      "text": "ましょう",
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
    "text": "何を食べましょうか。",
    "kana": "なにをたべましょうか。",
    "translation": "¿Qué comemos?"
   }
  ]
 },
 {
  "id": "arimasu-imasu",
  "title": "～があります・～がいます",
  "meaning": "Hay / estar (cosas y seres vivos)",
  "pattern": "［lugar］に［cosa］があります・［lugar］に［persona／animal］がいます",
  "pieces": [
   "あります",
   "います",
   "ありません",
   "いません",
   "ありました",
   "いました"
  ],
  "explanation": [
   [
    {
     "text": "あります es para cosas y plantas; います, para personas y animales. Los dos significan «hay» o «estar»."
    }
   ],
   [
    {
     "text": "El lugar va con に (no con で) y lo que hay va con が: "
    },
    {
     "text": "机",
     "reading": "つくえ"
    },
    {
     "text": "の"
    },
    {
     "text": "上",
     "reading": "うえ"
    },
    {
     "text": "に"
    },
    {
     "text": "本",
     "reading": "ほん"
    },
    {
     "text": "があります («hay un libro sobre el escritorio»)."
    }
   ],
   [
    {
     "text": "Para decir dónde está algo ya conocido, el tema va con は: "
    },
    {
     "text": "田中",
     "reading": "たなか"
    },
    {
     "text": "さんは"
    },
    {
     "text": "家",
     "reading": "いえ"
    },
    {
     "text": "にいます («Tanaka está en casa»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Negativo: ありません・いません. Pasado: ありました・いました. "
    },
    {
     "text": "時間",
     "reading": "じかん"
    },
    {
     "text": "がありません = «no tengo tiempo»."
    }
   ]
  ],
  "examples": [
   {
    "segments": [
     {
      "text": "机",
      "reading": "つくえ"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "上",
      "reading": "うえ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "あります",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "机の上に本があります。",
    "kana": "つくえのうえにほんがあります。",
    "translation": "Hay un libro sobre el escritorio."
   },
   {
    "segments": [
     {
      "text": "公園",
      "reading": "こうえん"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "犬",
      "reading": "いぬ"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "います",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "公園に犬がいます。",
    "kana": "こうえんにいぬがいます。",
    "translation": "Hay un perro en el parque."
   },
   {
    "segments": [
     {
      "text": "教室",
      "reading": "きょうしつ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "います",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "教室に学生がいます。",
    "kana": "きょうしつにがくせいがいます。",
    "translation": "Hay estudiantes en el salón."
   },
   {
    "segments": [
     {
      "text": "駅",
      "reading": "えき"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "前",
      "reading": "まえ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "銀行",
      "reading": "ぎんこう"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "あります",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "駅の前に銀行があります。",
    "kana": "えきのまえにぎんこうがあります。",
    "translation": "Hay un banco frente a la estación."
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
      "text": "家",
      "reading": "いえ"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "います",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんは家にいます。",
    "kana": "たなかさんはいえにいます。",
    "translation": "Tanaka está en casa."
   },
   {
    "segments": [
     {
      "text": "時間",
      "reading": "じかん"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "ありません",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "時間がありません。",
    "kana": "じかんがありません。",
    "translation": "No tengo tiempo."
   },
   {
    "segments": [
     {
      "text": "兄弟",
      "reading": "きょうだい"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "いません",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "兄弟がいません。",
    "kana": "きょうだいがいません。",
    "translation": "No tengo hermanos."
   },
   {
    "segments": [
     {
      "text": "かばん"
     },
     {
      "text": "の",
      "slot": true
     },
     {
      "text": "中",
      "reading": "なか"
     },
     {
      "text": "に",
      "slot": true
     },
     {
      "text": "何",
      "reading": "なに"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "あります",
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
    "text": "かばんの中に何がありますか。",
    "kana": "かばんのなかになにがありますか。",
    "translation": "¿Qué hay dentro de la bolsa?"
   }
  ]
 },
 {
  "id": "ga-suki",
  "title": "～が好きです・～が上手です",
  "meaning": "Gustos, habilidades y entender",
  "pattern": "［cosa］が 好きです／きらいです／上手です／わかります",
  "pieces": [
   "が"
  ],
  "explanation": [
   [
    {
     "text": "Con "
    },
    {
     "text": "好",
     "reading": "す"
    },
    {
     "text": "き («gustar»), きらい («no gustar»), "
    },
    {
     "text": "上手",
     "reading": "じょうず"
    },
    {
     "text": " («hacer bien»), "
    },
    {
     "text": "下手",
     "reading": "へた"
    },
    {
     "text": " («hacer mal») y わかります («entender»), lo que gusta o se entiende va con が, no con を."
    }
   ],
   [
    {
     "text": "好",
     "reading": "す"
    },
    {
     "text": "き, きらい, "
    },
    {
     "text": "上手",
     "reading": "じょうず"
    },
    {
     "text": " y "
    },
    {
     "text": "下手",
     "reading": "へた"
    },
    {
     "text": " son adjetivos な: su negativo es "
    },
    {
     "text": "好",
     "reading": "す"
    },
    {
     "text": "きじゃありません."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "Cuidado: «me gusta el café» es コーヒーが"
    },
    {
     "text": "好",
     "reading": "す"
    },
    {
     "text": "きです. Quien siente el gusto va con は: "
    },
    {
     "text": "私",
     "reading": "わたし"
    },
    {
     "text": "は…"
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
      "text": "猫",
      "reading": "ねこ"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "好",
      "reading": "す"
     },
     {
      "text": "き"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私は猫が好きです。",
    "kana": "わたしはねこがすきです。",
    "translation": "Me gustan los gatos."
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
      "text": "料理",
      "reading": "りょうり"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "上手",
      "reading": "じょうず"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんは料理が上手です。",
    "kana": "たなかさんはりょうりがじょうずです。",
    "translation": "Tanaka cocina bien."
   },
   {
    "segments": [
     {
      "text": "日本語",
      "reading": "にほんご"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "わかり"
     },
     {
      "text": "ます",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本語がわかります。",
    "kana": "にほんごがわかります。",
    "translation": "Entiendo japonés."
   },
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
      "text": "魚",
      "reading": "さかな"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "きらい"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私は魚がきらいです。",
    "kana": "わたしはさかながきらいです。",
    "translation": "No me gusta el pescado."
   },
   {
    "segments": [
     {
      "text": "何",
      "reading": "なに"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "好",
      "reading": "す"
     },
     {
      "text": "き"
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
    "text": "何が好きですか。",
    "kana": "なにがすきですか。",
    "translation": "¿Qué te gusta?"
   },
   {
    "segments": [
     {
      "text": "英語",
      "reading": "えいご"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "わかり"
     },
     {
      "text": "ません",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "英語がわかりません。",
    "kana": "えいごがわかりません。",
    "translation": "No entiendo inglés."
   },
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
      "text": "歌",
      "reading": "うた"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "下手",
      "reading": "へた"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "私は歌が下手です。",
    "kana": "わたしはうたがへたです。",
    "translation": "Canto mal."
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
      "text": "スポーツ"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "好",
      "reading": "す"
     },
     {
      "text": "き"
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
    "text": "山田さんはスポーツが好きじゃありません。",
    "kana": "やまださんはスポーツがすきじゃありません。",
    "translation": "A Yamada no le gustan los deportes."
   }
  ]
 },
 {
  "id": "ne-yo",
  "title": "～ね・～よ",
  "meaning": "«¿Verdad?» y «¡te digo!»",
  "pattern": "［oración］ね・［oración］よ",
  "pieces": [
   "ね",
   "よ"
  ],
  "explanation": [
   [
    {
     "text": "ね al final busca que el otro esté de acuerdo, como «¿verdad?» o «¿no?»: いい"
    },
    {
     "text": "天気",
     "reading": "てんき"
    },
    {
     "text": "ですね."
    }
   ],
   [
    {
     "text": "よ al final informa algo que el otro no sabe o insiste en ello: その"
    },
    {
     "text": "店",
     "reading": "みせ"
    },
    {
     "text": "は"
    },
    {
     "text": "高",
     "reading": "たか"
    },
    {
     "text": "いですよ («esa tienda es cara, ¿eh?»)."
    }
   ]
  ],
  "notes": [
   [
    {
     "text": "よね junta las dos: confirma algo que crees saber."
    }
   ]
  ],
  "examples": [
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
      "text": "暑",
      "reading": "あつ"
     },
     {
      "text": "いです"
     },
     {
      "text": "ね",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "今日は暑いですね。",
    "kana": "きょうはあついですね。",
    "translation": "Hoy hace calor, ¿verdad?"
   },
   {
    "segments": [
     {
      "text": "この",
      "slot": true
     },
     {
      "text": "ケーキ"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "おいしいです"
     },
     {
      "text": "ね",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "このケーキはおいしいですね。",
    "kana": "このケーキはおいしいですね。",
    "translation": "Este pastel está rico, ¿verdad?"
   },
   {
    "segments": [
     {
      "text": "明日",
      "reading": "あした"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "休",
      "reading": "やす"
     },
     {
      "text": "み"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "よ",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "明日は休みですよ。",
    "kana": "あしたはやすみですよ。",
    "translation": "Mañana es día libre, ¿eh?"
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
      "text": "来",
      "reading": "き"
     },
     {
      "text": "ません",
      "slot": true
     },
     {
      "text": "よ",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "田中さんは来ませんよ。",
    "kana": "たなかさんはきませんよ。",
    "translation": "Tanaka no va a venir, te digo."
   },
   {
    "segments": [
     {
      "text": "その",
      "slot": true
     },
     {
      "text": "店",
      "reading": "みせ"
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
      "text": "いです"
     },
     {
      "text": "よ",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "その店は高いですよ。",
    "kana": "そのみせはたかいですよ。",
    "translation": "Esa tienda es cara, ¿eh?"
   },
   {
    "segments": [
     {
      "text": "いい"
     },
     {
      "text": "天気",
      "reading": "てんき"
     },
     {
      "text": "です"
     },
     {
      "text": "ね",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "いい天気ですね。",
    "kana": "いいてんきですね。",
    "translation": "Hace buen tiempo, ¿verdad?"
   },
   {
    "segments": [
     {
      "text": "日本語",
      "reading": "にほんご"
     },
     {
      "text": "が",
      "slot": true
     },
     {
      "text": "上手",
      "reading": "じょうず"
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "ね",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "日本語が上手ですね。",
    "kana": "にほんごがじょうずですね。",
    "translation": "Hablas bien japonés, ¿eh?"
   },
   {
    "segments": [
     {
      "text": "駅",
      "reading": "えき"
     },
     {
      "text": "は",
      "slot": true
     },
     {
      "text": "あそこ",
      "slot": true
     },
     {
      "text": "です",
      "slot": true
     },
     {
      "text": "よ",
      "slot": true
     },
     {
      "text": "。"
     }
    ],
    "text": "駅はあそこですよ。",
    "kana": "えきはあそこですよ。",
    "translation": "La estación está allá, ¿eh?"
   }
  ]
 }
];

export const GRAMMAR_VOCAB: GrammarWord[] = [
 {
  "surfaces": [
   "私"
  ],
  "word": [
   {
    "text": "私",
    "reading": "わたし"
   }
  ],
  "meaning": "yo"
 },
 {
  "surfaces": [
   "学生"
  ],
  "word": [
   {
    "text": "学生",
    "reading": "がくせい"
   }
  ],
  "meaning": "estudiante"
 },
 {
  "surfaces": [
   "先生"
  ],
  "word": [
   {
    "text": "先生",
    "reading": "せんせい"
   }
  ],
  "meaning": "profesor, profesora"
 },
 {
  "surfaces": [
   "医者"
  ],
  "word": [
   {
    "text": "医者",
    "reading": "いしゃ"
   }
  ],
  "meaning": "médico"
 },
 {
  "surfaces": [
   "さん"
  ],
  "word": [
   {
    "text": "〜さん"
   }
  ],
  "meaning": "señor, señora (se agrega al nombre de otra persona)"
 },
 {
  "surfaces": [
   "田中"
  ],
  "word": [
   {
    "text": "田中",
    "reading": "たなか"
   }
  ],
  "meaning": "Tanaka (apellido)"
 },
 {
  "surfaces": [
   "山田"
  ],
  "word": [
   {
    "text": "山田",
    "reading": "やまだ"
   }
  ],
  "meaning": "Yamada (apellido)"
 },
 {
  "surfaces": [
   "人"
  ],
  "word": [
   {
    "text": "人",
    "reading": "ひと"
   }
  ],
  "meaning": "persona"
 },
 {
  "surfaces": [
   "日本人"
  ],
  "word": [
   {
    "text": "日本人",
    "reading": "にほんじん"
   }
  ],
  "meaning": "japonés, japonesa (persona)"
 },
 {
  "surfaces": [
   "メキシコ人"
  ],
  "word": [
   {
    "text": "メキシコ"
   },
   {
    "text": "人",
    "reading": "じん"
   }
  ],
  "meaning": "mexicano, mexicana (persona)"
 },
 {
  "surfaces": [
   "メキシコ"
  ],
  "word": [
   {
    "text": "メキシコ"
   }
  ],
  "meaning": "México"
 },
 {
  "surfaces": [
   "日本"
  ],
  "word": [
   {
    "text": "日本",
    "reading": "にほん"
   }
  ],
  "meaning": "Japón"
 },
 {
  "surfaces": [
   "日本語"
  ],
  "word": [
   {
    "text": "日本語",
    "reading": "にほんご"
   }
  ],
  "meaning": "idioma japonés"
 },
 {
  "surfaces": [
   "英語"
  ],
  "word": [
   {
    "text": "英語",
    "reading": "えいご"
   }
  ],
  "meaning": "inglés"
 },
 {
  "surfaces": [
   "東京"
  ],
  "word": [
   {
    "text": "東京",
    "reading": "とうきょう"
   }
  ],
  "meaning": "Tokio"
 },
 {
  "surfaces": [
   "大阪"
  ],
  "word": [
   {
    "text": "大阪",
    "reading": "おおさか"
   }
  ],
  "meaning": "Osaka"
 },
 {
  "surfaces": [
   "京都"
  ],
  "word": [
   {
    "text": "京都",
    "reading": "きょうと"
   }
  ],
  "meaning": "Kioto"
 },
 {
  "surfaces": [
   "父"
  ],
  "word": [
   {
    "text": "父",
    "reading": "ちち"
   }
  ],
  "meaning": "mi papá"
 },
 {
  "surfaces": [
   "母"
  ],
  "word": [
   {
    "text": "母",
    "reading": "はは"
   }
  ],
  "meaning": "mi mamá"
 },
 {
  "surfaces": [
   "姉"
  ],
  "word": [
   {
    "text": "姉",
    "reading": "あね"
   }
  ],
  "meaning": "mi hermana mayor"
 },
 {
  "surfaces": [
   "兄弟"
  ],
  "word": [
   {
    "text": "兄弟",
    "reading": "きょうだい"
   }
  ],
  "meaning": "hermanos"
 },
 {
  "surfaces": [
   "家族"
  ],
  "word": [
   {
    "text": "家族",
    "reading": "かぞく"
   }
  ],
  "meaning": "familia"
 },
 {
  "surfaces": [
   "友だち"
  ],
  "word": [
   {
    "text": "友",
    "reading": "とも"
   },
   {
    "text": "だち"
   }
  ],
  "meaning": "amigo, amiga"
 },
 {
  "surfaces": [
   "名前"
  ],
  "word": [
   {
    "text": "名前",
    "reading": "なまえ"
   }
  ],
  "meaning": "nombre"
 },
 {
  "surfaces": [
   "本"
  ],
  "word": [
   {
    "text": "本",
    "reading": "ほん"
   }
  ],
  "meaning": "libro"
 },
 {
  "surfaces": [
   "水"
  ],
  "word": [
   {
    "text": "水",
    "reading": "みず"
   }
  ],
  "meaning": "agua"
 },
 {
  "surfaces": [
   "車"
  ],
  "word": [
   {
    "text": "車",
    "reading": "くるま"
   }
  ],
  "meaning": "carro, coche"
 },
 {
  "surfaces": [
   "山"
  ],
  "word": [
   {
    "text": "山",
    "reading": "やま"
   }
  ],
  "meaning": "montaña"
 },
 {
  "surfaces": [
   "かさ"
  ],
  "word": [
   {
    "text": "かさ"
   }
  ],
  "meaning": "paraguas"
 },
 {
  "surfaces": [
   "かばん"
  ],
  "word": [
   {
    "text": "かばん"
   }
  ],
  "meaning": "bolsa, mochila"
 },
 {
  "surfaces": [
   "はし"
  ],
  "word": [
   {
    "text": "はし"
   }
  ],
  "meaning": "palillos (para comer)"
 },
 {
  "surfaces": [
   "ペン"
  ],
  "word": [
   {
    "text": "ペン"
   }
  ],
  "meaning": "pluma, bolígrafo"
 },
 {
  "surfaces": [
   "パン"
  ],
  "word": [
   {
    "text": "パン"
   }
  ],
  "meaning": "pan"
 },
 {
  "surfaces": [
   "卵"
  ],
  "word": [
   {
    "text": "卵",
    "reading": "たまご"
   }
  ],
  "meaning": "huevo"
 },
 {
  "surfaces": [
   "魚"
  ],
  "word": [
   {
    "text": "魚",
    "reading": "さかな"
   }
  ],
  "meaning": "pescado"
 },
 {
  "surfaces": [
   "コーヒー"
  ],
  "word": [
   {
    "text": "コーヒー"
   }
  ],
  "meaning": "café"
 },
 {
  "surfaces": [
   "ケーキ"
  ],
  "word": [
   {
    "text": "ケーキ"
   }
  ],
  "meaning": "pastel"
 },
 {
  "surfaces": [
   "朝ごはん"
  ],
  "word": [
   {
    "text": "朝",
    "reading": "あさ"
   },
   {
    "text": "ごはん"
   }
  ],
  "meaning": "desayuno"
 },
 {
  "surfaces": [
   "昼ごはん"
  ],
  "word": [
   {
    "text": "昼",
    "reading": "ひる"
   },
   {
    "text": "ごはん"
   }
  ],
  "meaning": "comida (del mediodía)"
 },
 {
  "surfaces": [
   "料理"
  ],
  "word": [
   {
    "text": "料理",
    "reading": "りょうり"
   }
  ],
  "meaning": "cocina, comida (cocinar)"
 },
 {
  "surfaces": [
   "手紙"
  ],
  "word": [
   {
    "text": "手紙",
    "reading": "てがみ"
   }
  ],
  "meaning": "carta"
 },
 {
  "surfaces": [
   "テレビ"
  ],
  "word": [
   {
    "text": "テレビ"
   }
  ],
  "meaning": "televisión"
 },
 {
  "surfaces": [
   "映画"
  ],
  "word": [
   {
    "text": "映画",
    "reading": "えいが"
   }
  ],
  "meaning": "película"
 },
 {
  "surfaces": [
   "音楽"
  ],
  "word": [
   {
    "text": "音楽",
    "reading": "おんがく"
   }
  ],
  "meaning": "música"
 },
 {
  "surfaces": [
   "歌"
  ],
  "word": [
   {
    "text": "歌",
    "reading": "うた"
   }
  ],
  "meaning": "canción, cantar"
 },
 {
  "surfaces": [
   "スポーツ"
  ],
  "word": [
   {
    "text": "スポーツ"
   }
  ],
  "meaning": "deportes"
 },
 {
  "surfaces": [
   "テニス"
  ],
  "word": [
   {
    "text": "テニス"
   }
  ],
  "meaning": "tenis"
 },
 {
  "surfaces": [
   "犬"
  ],
  "word": [
   {
    "text": "犬",
    "reading": "いぬ"
   }
  ],
  "meaning": "perro"
 },
 {
  "surfaces": [
   "猫"
  ],
  "word": [
   {
    "text": "猫",
    "reading": "ねこ"
   }
  ],
  "meaning": "gato"
 },
 {
  "surfaces": [
   "机"
  ],
  "word": [
   {
    "text": "机",
    "reading": "つくえ"
   }
  ],
  "meaning": "escritorio"
 },
 {
  "surfaces": [
   "上"
  ],
  "word": [
   {
    "text": "上",
    "reading": "うえ"
   }
  ],
  "meaning": "arriba, encima"
 },
 {
  "surfaces": [
   "中"
  ],
  "word": [
   {
    "text": "中",
    "reading": "なか"
   }
  ],
  "meaning": "dentro"
 },
 {
  "surfaces": [
   "前"
  ],
  "word": [
   {
    "text": "前",
    "reading": "まえ"
   }
  ],
  "meaning": "frente, delante"
 },
 {
  "surfaces": [
   "窓"
  ],
  "word": [
   {
    "text": "窓",
    "reading": "まど"
   }
  ],
  "meaning": "ventana"
 },
 {
  "surfaces": [
   "席"
  ],
  "word": [
   {
    "text": "席",
    "reading": "せき"
   }
  ],
  "meaning": "asiento, lugar"
 },
 {
  "surfaces": [
   "トイレ"
  ],
  "word": [
   {
    "text": "トイレ"
   }
  ],
  "meaning": "baño"
 },
 {
  "surfaces": [
   "学校"
  ],
  "word": [
   {
    "text": "学校",
    "reading": "がっこう"
   }
  ],
  "meaning": "escuela"
 },
 {
  "surfaces": [
   "教室"
  ],
  "word": [
   {
    "text": "教室",
    "reading": "きょうしつ"
   }
  ],
  "meaning": "salón de clases"
 },
 {
  "surfaces": [
   "図書館"
  ],
  "word": [
   {
    "text": "図書館",
    "reading": "としょかん"
   }
  ],
  "meaning": "biblioteca"
 },
 {
  "surfaces": [
   "会社"
  ],
  "word": [
   {
    "text": "会社",
    "reading": "かいしゃ"
   }
  ],
  "meaning": "empresa, oficina"
 },
 {
  "surfaces": [
   "銀行"
  ],
  "word": [
   {
    "text": "銀行",
    "reading": "ぎんこう"
   }
  ],
  "meaning": "banco"
 },
 {
  "surfaces": [
   "駅"
  ],
  "word": [
   {
    "text": "駅",
    "reading": "えき"
   }
  ],
  "meaning": "estación"
 },
 {
  "surfaces": [
   "公園"
  ],
  "word": [
   {
    "text": "公園",
    "reading": "こうえん"
   }
  ],
  "meaning": "parque"
 },
 {
  "surfaces": [
   "店"
  ],
  "word": [
   {
    "text": "店",
    "reading": "みせ"
   }
  ],
  "meaning": "tienda"
 },
 {
  "surfaces": [
   "レストラン"
  ],
  "word": [
   {
    "text": "レストラン"
   }
  ],
  "meaning": "restaurante"
 },
 {
  "surfaces": [
   "家"
  ],
  "word": [
   {
    "text": "家",
    "reading": "いえ"
   }
  ],
  "meaning": "casa"
 },
 {
  "surfaces": [
   "うち"
  ],
  "word": [
   {
    "text": "うち"
   }
  ],
  "meaning": "casa, mi casa"
 },
 {
  "surfaces": [
   "バス"
  ],
  "word": [
   {
    "text": "バス"
   }
  ],
  "meaning": "autobús"
 },
 {
  "surfaces": [
   "新幹線"
  ],
  "word": [
   {
    "text": "新幹線",
    "reading": "しんかんせん"
   }
  ],
  "meaning": "tren bala"
 },
 {
  "surfaces": [
   "雨"
  ],
  "word": [
   {
    "text": "雨",
    "reading": "あめ"
   }
  ],
  "meaning": "lluvia"
 },
 {
  "surfaces": [
   "天気"
  ],
  "word": [
   {
    "text": "天気",
    "reading": "てんき"
   }
  ],
  "meaning": "clima, tiempo"
 },
 {
  "surfaces": [
   "時間"
  ],
  "word": [
   {
    "text": "時間",
    "reading": "じかん"
   }
  ],
  "meaning": "tiempo (horas, minutos)"
 },
 {
  "surfaces": [
   "今"
  ],
  "word": [
   {
    "text": "今",
    "reading": "いま"
   }
  ],
  "meaning": "ahora"
 },
 {
  "surfaces": [
   "今日"
  ],
  "word": [
   {
    "text": "今日",
    "reading": "きょう"
   }
  ],
  "meaning": "hoy"
 },
 {
  "surfaces": [
   "明日"
  ],
  "word": [
   {
    "text": "明日",
    "reading": "あした"
   }
  ],
  "meaning": "mañana (el día siguiente)"
 },
 {
  "surfaces": [
   "昨日"
  ],
  "word": [
   {
    "text": "昨日",
    "reading": "きのう"
   }
  ],
  "meaning": "ayer"
 },
 {
  "surfaces": [
   "今朝"
  ],
  "word": [
   {
    "text": "今朝",
    "reading": "けさ"
   }
  ],
  "meaning": "esta mañana"
 },
 {
  "surfaces": [
   "毎朝"
  ],
  "word": [
   {
    "text": "毎朝",
    "reading": "まいあさ"
   }
  ],
  "meaning": "todas las mañanas"
 },
 {
  "surfaces": [
   "毎日"
  ],
  "word": [
   {
    "text": "毎日",
    "reading": "まいにち"
   }
  ],
  "meaning": "todos los días"
 },
 {
  "surfaces": [
   "先週"
  ],
  "word": [
   {
    "text": "先週",
    "reading": "せんしゅう"
   }
  ],
  "meaning": "la semana pasada"
 },
 {
  "surfaces": [
   "去年"
  ],
  "word": [
   {
    "text": "去年",
    "reading": "きょねん"
   }
  ],
  "meaning": "el año pasado"
 },
 {
  "surfaces": [
   "月曜日"
  ],
  "word": [
   {
    "text": "月曜日",
    "reading": "げつようび"
   }
  ],
  "meaning": "lunes"
 },
 {
  "surfaces": [
   "金曜日"
  ],
  "word": [
   {
    "text": "金曜日",
    "reading": "きんようび"
   }
  ],
  "meaning": "viernes"
 },
 {
  "surfaces": [
   "日曜日"
  ],
  "word": [
   {
    "text": "日曜日",
    "reading": "にちようび"
   }
  ],
  "meaning": "domingo"
 },
 {
  "surfaces": [
   "何時"
  ],
  "word": [
   {
    "text": "何時",
    "reading": "なんじ"
   }
  ],
  "meaning": "¿qué hora?"
 },
 {
  "surfaces": [
   "三時"
  ],
  "word": [
   {
    "text": "三時",
    "reading": "さんじ"
   }
  ],
  "meaning": "las tres"
 },
 {
  "surfaces": [
   "五時"
  ],
  "word": [
   {
    "text": "五時",
    "reading": "ごじ"
   }
  ],
  "meaning": "las cinco"
 },
 {
  "surfaces": [
   "七時"
  ],
  "word": [
   {
    "text": "七時",
    "reading": "しちじ"
   }
  ],
  "meaning": "las siete"
 },
 {
  "surfaces": [
   "八時"
  ],
  "word": [
   {
    "text": "八時",
    "reading": "はちじ"
   }
  ],
  "meaning": "las ocho"
 },
 {
  "surfaces": [
   "九時"
  ],
  "word": [
   {
    "text": "九時",
    "reading": "くじ"
   }
  ],
  "meaning": "las nueve"
 },
 {
  "surfaces": [
   "十時"
  ],
  "word": [
   {
    "text": "十時",
    "reading": "じゅうじ"
   }
  ],
  "meaning": "las diez"
 },
 {
  "surfaces": [
   "十二時"
  ],
  "word": [
   {
    "text": "十二時",
    "reading": "じゅうにじ"
   }
  ],
  "meaning": "las doce"
 },
 {
  "surfaces": [
   "何"
  ],
  "word": [
   {
    "text": "何",
    "reading": "なに"
   }
  ],
  "meaning": "qué (なに o なん)"
 },
 {
  "surfaces": [
   "だれ"
  ],
  "word": [
   {
    "text": "だれ"
   }
  ],
  "meaning": "quién"
 },
 {
  "surfaces": [
   "休み"
  ],
  "word": [
   {
    "text": "休",
    "reading": "やす"
   },
   {
    "text": "み"
   }
  ],
  "meaning": "descanso, día libre (休みます: descansar)"
 },
 {
  "surfaces": [
   "いい"
  ],
  "word": [
   {
    "text": "いい"
   }
  ],
  "meaning": "bueno, bien"
 },
 {
  "surfaces": [
   "高い"
  ],
  "word": [
   {
    "text": "高",
    "reading": "たか"
   },
   {
    "text": "い"
   }
  ],
  "meaning": "caro; alto"
 },
 {
  "surfaces": [
   "暑い"
  ],
  "word": [
   {
    "text": "暑",
    "reading": "あつ"
   },
   {
    "text": "い"
   }
  ],
  "meaning": "caluroso (hace calor)"
 },
 {
  "surfaces": [
   "新しい"
  ],
  "word": [
   {
    "text": "新",
    "reading": "あたら"
   },
   {
    "text": "しい"
   }
  ],
  "meaning": "nuevo"
 },
 {
  "surfaces": [
   "おいしい"
  ],
  "word": [
   {
    "text": "おいしい"
   }
  ],
  "meaning": "rico, sabroso"
 },
 {
  "surfaces": [
   "好き"
  ],
  "word": [
   {
    "text": "好",
    "reading": "す"
   },
   {
    "text": "き"
   }
  ],
  "meaning": "que gusta (好きです: me gusta)"
 },
 {
  "surfaces": [
   "きらい"
  ],
  "word": [
   {
    "text": "きらい"
   }
  ],
  "meaning": "que no gusta (きらいです: no me gusta)"
 },
 {
  "surfaces": [
   "上手"
  ],
  "word": [
   {
    "text": "上手",
    "reading": "じょうず"
   }
  ],
  "meaning": "hábil, que hace algo bien"
 },
 {
  "surfaces": [
   "下手"
  ],
  "word": [
   {
    "text": "下手",
    "reading": "へた"
   }
  ],
  "meaning": "torpe, que hace algo mal"
 },
 {
  "surfaces": [
   "一緒に"
  ],
  "word": [
   {
    "text": "一緒",
    "reading": "いっしょ"
   },
   {
    "text": "に"
   }
  ],
  "meaning": "juntos"
 },
 {
  "surfaces": [
   "ちょっと"
  ],
  "word": [
   {
    "text": "ちょっと"
   }
  ],
  "meaning": "un poco"
 },
 {
  "surfaces": [
   "買い物"
  ],
  "word": [
   {
    "text": "買",
    "reading": "か"
   },
   {
    "text": "い"
   },
   {
    "text": "物",
    "reading": "もの"
   }
  ],
  "meaning": "compras (買い物に行きます: ir de compras)"
 },
 {
  "surfaces": [
   "食べ"
  ],
  "word": [
   {
    "text": "食",
    "reading": "た"
   },
   {
    "text": "べます"
   }
  ],
  "meaning": "comer"
 },
 {
  "surfaces": [
   "飲み"
  ],
  "word": [
   {
    "text": "飲",
    "reading": "の"
   },
   {
    "text": "みます"
   }
  ],
  "meaning": "beber, tomar"
 },
 {
  "surfaces": [
   "読み"
  ],
  "word": [
   {
    "text": "読",
    "reading": "よ"
   },
   {
    "text": "みます"
   }
  ],
  "meaning": "leer"
 },
 {
  "surfaces": [
   "話し"
  ],
  "word": [
   {
    "text": "話",
    "reading": "はな"
   },
   {
    "text": "します"
   }
  ],
  "meaning": "hablar"
 },
 {
  "surfaces": [
   "見"
  ],
  "word": [
   {
    "text": "見",
    "reading": "み"
   },
   {
    "text": "ます"
   }
  ],
  "meaning": "ver, mirar"
 },
 {
  "surfaces": [
   "聞き"
  ],
  "word": [
   {
    "text": "聞",
    "reading": "き"
   },
   {
    "text": "きます"
   }
  ],
  "meaning": "escuchar"
 },
 {
  "surfaces": [
   "書き"
  ],
  "word": [
   {
    "text": "書",
    "reading": "か"
   },
   {
    "text": "きます"
   }
  ],
  "meaning": "escribir"
 },
 {
  "surfaces": [
   "買い"
  ],
  "word": [
   {
    "text": "買",
    "reading": "か"
   },
   {
    "text": "います"
   }
  ],
  "meaning": "comprar"
 },
 {
  "surfaces": [
   "行き"
  ],
  "word": [
   {
    "text": "行",
    "reading": "い"
   },
   {
    "text": "きます"
   }
  ],
  "meaning": "ir"
 },
 {
  "surfaces": [
   "来"
  ],
  "word": [
   {
    "text": "来",
    "reading": "き"
   },
   {
    "text": "ます"
   }
  ],
  "meaning": "venir"
 },
 {
  "surfaces": [
   "帰り"
  ],
  "word": [
   {
    "text": "帰",
    "reading": "かえ"
   },
   {
    "text": "ります"
   }
  ],
  "meaning": "regresar (a casa)"
 },
 {
  "surfaces": [
   "会い"
  ],
  "word": [
   {
    "text": "会",
    "reading": "あ"
   },
   {
    "text": "います"
   }
  ],
  "meaning": "ver a alguien, encontrarse"
 },
 {
  "surfaces": [
   "寝"
  ],
  "word": [
   {
    "text": "寝",
    "reading": "ね"
   },
   {
    "text": "ます"
   }
  ],
  "meaning": "dormir, acostarse"
 },
 {
  "surfaces": [
   "おき"
  ],
  "word": [
   {
    "text": "おきます"
   }
  ],
  "meaning": "levantarse, despertarse"
 },
 {
  "surfaces": [
   "働き"
  ],
  "word": [
   {
    "text": "働",
    "reading": "はたら"
   },
   {
    "text": "きます"
   }
  ],
  "meaning": "trabajar"
 },
 {
  "surfaces": [
   "歩き"
  ],
  "word": [
   {
    "text": "歩",
    "reading": "ある"
   },
   {
    "text": "きます"
   }
  ],
  "meaning": "caminar"
 },
 {
  "surfaces": [
   "開け"
  ],
  "word": [
   {
    "text": "開",
    "reading": "あ"
   },
   {
    "text": "けます"
   }
  ],
  "meaning": "abrir"
 },
 {
  "surfaces": [
   "勉強し"
  ],
  "word": [
   {
    "text": "勉強",
    "reading": "べんきょう"
   },
   {
    "text": "します"
   }
  ],
  "meaning": "estudiar"
 },
 {
  "surfaces": [
   "します",
   "したい",
   "したく"
  ],
  "word": [
   {
    "text": "します"
   }
  ],
  "meaning": "hacer"
 },
 {
  "surfaces": [
   "わかり"
  ],
  "word": [
   {
    "text": "わかります"
   }
  ],
  "meaning": "entender"
 }
];

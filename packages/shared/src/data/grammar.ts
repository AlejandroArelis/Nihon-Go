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
      "text": "は"
     },
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "です。"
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
      "text": "さんは"
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "です。"
     }
    ],
    "text": "田中さんは先生です。",
    "kana": "たなかさんはせんせいです。",
    "translation": "Tanaka es profesor."
   },
   {
    "segments": [
     {
      "text": "これは"
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です。"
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
      "text": "は"
     },
     {
      "text": "月曜日",
      "reading": "げつようび"
     },
     {
      "text": "です。"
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
      "text": "さんは"
     },
     {
      "text": "日本人",
      "reading": "にほんじん"
     },
     {
      "text": "です。"
     }
    ],
    "text": "山田さんは日本人です。",
    "kana": "やまださんはにほんじんです。",
    "translation": "Yamada es japonés."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "私",
      "reading": "わたし"
     }
    ],
    "after": [
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "です。"
     }
    ],
    "answer": "は",
    "options": [
     "は",
     "を",
     "に",
     "で"
    ],
    "full": {
     "segments": [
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
       "text": "です。"
      }
     ],
     "text": "私は学生です。",
     "kana": "わたしはがくせいです。",
     "translation": "Yo soy estudiante."
    }
   },
   {
    "type": "fill",
    "before": [
     {
      "text": "これは"
     },
     {
      "text": "本",
      "reading": "ほん"
     }
    ],
    "after": [
     {
      "text": "。"
     }
    ],
    "answer": "です",
    "options": [
     "です",
     "ます",
     "か",
     "の"
    ],
    "full": {
     "segments": [
      {
       "text": "これは"
      },
      {
       "text": "本",
       "reading": "ほん"
      },
      {
       "text": "です。"
      }
     ],
     "text": "これは本です。",
     "kana": "これはほんです。",
     "translation": "Esto es un libro."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "田中",
        "reading": "たなか"
       },
       {
        "text": "さん"
       }
      ],
      "text": "田中さん"
     },
     {
      "segments": [
       {
        "text": "は"
       }
      ],
      "text": "は"
     },
     {
      "segments": [
       {
        "text": "先生",
        "reading": "せんせい"
       }
      ],
      "text": "先生"
     },
     {
      "segments": [
       {
        "text": "です"
       }
      ],
      "text": "です"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "田中",
       "reading": "たなか"
      },
      {
       "text": "さんは"
      },
      {
       "text": "先生",
       "reading": "せんせい"
      },
      {
       "text": "です。"
      }
     ],
     "text": "田中さんは先生です。",
     "kana": "たなかさんはせんせいです。",
     "translation": "Tanaka es profesor."
    }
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
      "text": "は"
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "じゃありません。"
     }
    ],
    "text": "私は先生じゃありません。",
    "kana": "わたしはせんせいじゃありません。",
    "translation": "Yo no soy profesor."
   },
   {
    "segments": [
     {
      "text": "これは"
     },
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "じゃありません。"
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
      "text": "は"
     },
     {
      "text": "日曜日",
      "reading": "にちようび"
     },
     {
      "text": "じゃありません。"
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
      "text": "さんは"
     },
     {
      "text": "学生",
      "reading": "がくせい"
     },
     {
      "text": "ではありません。"
     }
    ],
    "text": "山田さんは学生ではありません。",
    "kana": "やまださんはがくせいではありません。",
    "translation": "Yamada no es estudiante."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "これは"
     },
     {
      "text": "水",
      "reading": "みず"
     }
    ],
    "after": [
     {
      "text": "ありません。"
     }
    ],
    "answer": "じゃ",
    "options": [
     "じゃ",
     "は",
     "を",
     "か"
    ],
    "full": {
     "segments": [
      {
       "text": "これは"
      },
      {
       "text": "水",
       "reading": "みず"
      },
      {
       "text": "じゃありません。"
      }
     ],
     "text": "これは水じゃありません。",
     "kana": "これはみずじゃありません。",
     "translation": "Esto no es agua."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "私",
        "reading": "わたし"
       }
      ],
      "text": "私"
     },
     {
      "segments": [
       {
        "text": "は"
       }
      ],
      "text": "は"
     },
     {
      "segments": [
       {
        "text": "先生",
        "reading": "せんせい"
       }
      ],
      "text": "先生"
     },
     {
      "segments": [
       {
        "text": "じゃありません"
       }
      ],
      "text": "じゃありません"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "私",
       "reading": "わたし"
      },
      {
       "text": "は"
      },
      {
       "text": "先生",
       "reading": "せんせい"
      },
      {
       "text": "じゃありません。"
      }
     ],
     "text": "私は先生じゃありません。",
     "kana": "わたしはせんせいじゃありません。",
     "translation": "Yo no soy profesor."
    }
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
      "text": "ですか。"
     }
    ],
    "text": "学生ですか。",
    "kana": "がくせいですか。",
    "translation": "¿Eres estudiante?"
   },
   {
    "segments": [
     {
      "text": "これは"
     },
     {
      "text": "何",
      "reading": "なん"
     },
     {
      "text": "ですか。"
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
      "text": "さんは"
     },
     {
      "text": "先生",
      "reading": "せんせい"
     },
     {
      "text": "ですか。"
     }
    ],
    "text": "田中さんは先生ですか。",
    "kana": "たなかさんはせんせいですか。",
    "translation": "¿Tanaka es profesor?"
   },
   {
    "segments": [
     {
      "text": "あの"
     },
     {
      "text": "人",
      "reading": "ひと"
     },
     {
      "text": "はだれですか。"
     }
    ],
    "text": "あの人はだれですか。",
    "kana": "あのひとはだれですか。",
    "translation": "¿Quién es esa persona?"
   },
   {
    "segments": [
     {
      "text": "トイレはどこですか。"
     }
    ],
    "text": "トイレはどこですか。",
    "kana": "トイレはどこですか。",
    "translation": "¿Dónde está el baño?"
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "これは"
     },
     {
      "text": "何",
      "reading": "なん"
     },
     {
      "text": "です"
     }
    ],
    "after": [
     {
      "text": "。"
     }
    ],
    "answer": "か",
    "options": [
     "か",
     "は",
     "の",
     "を"
    ],
    "full": {
     "segments": [
      {
       "text": "これは"
      },
      {
       "text": "何",
       "reading": "なん"
      },
      {
       "text": "ですか。"
      }
     ],
     "text": "これは何ですか。",
     "kana": "これはなんですか。",
     "translation": "¿Qué es esto?"
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "トイレ"
       }
      ],
      "text": "トイレ"
     },
     {
      "segments": [
       {
        "text": "は"
       }
      ],
      "text": "は"
     },
     {
      "segments": [
       {
        "text": "どこ"
       }
      ],
      "text": "どこ"
     },
     {
      "segments": [
       {
        "text": "ですか"
       }
      ],
      "text": "ですか"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "トイレはどこですか。"
      }
     ],
     "text": "トイレはどこですか。",
     "kana": "トイレはどこですか。",
     "translation": "¿Dónde está el baño?"
    }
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
      "text": "の"
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です。"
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
      "text": "さんの"
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "です。"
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
      "text": "の"
     },
     {
      "text": "車",
      "reading": "くるま"
     },
     {
      "text": "です。"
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
      "text": "だちの"
     },
     {
      "text": "名前",
      "reading": "なまえ"
     },
     {
      "text": "は"
     },
     {
      "text": "山田",
      "reading": "やまだ"
     },
     {
      "text": "です。"
     }
    ],
    "text": "友だちの名前は山田です。",
    "kana": "ともだちのなまえはやまだです。",
    "translation": "El nombre de mi amigo es Yamada."
   },
   {
    "segments": [
     {
      "text": "これはだれのかさですか。"
     }
    ],
    "text": "これはだれのかさですか。",
    "kana": "これはだれのかさですか。",
    "translation": "¿De quién es este paraguas?"
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "これは"
     },
     {
      "text": "私",
      "reading": "わたし"
     }
    ],
    "after": [
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "です。"
     }
    ],
    "answer": "の",
    "options": [
     "の",
     "は",
     "を",
     "に"
    ],
    "full": {
     "segments": [
      {
       "text": "これは"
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
       "text": "です。"
      }
     ],
     "text": "これは私の本です。",
     "kana": "これはわたしのほんです。",
     "translation": "Este es mi libro."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "これ"
       }
      ],
      "text": "これ"
     },
     {
      "segments": [
       {
        "text": "は"
       }
      ],
      "text": "は"
     },
     {
      "segments": [
       {
        "text": "田中",
        "reading": "たなか"
       },
       {
        "text": "さん"
       }
      ],
      "text": "田中さん"
     },
     {
      "segments": [
       {
        "text": "の"
       }
      ],
      "text": "の"
     },
     {
      "segments": [
       {
        "text": "車",
        "reading": "くるま"
       }
      ],
      "text": "車"
     },
     {
      "segments": [
       {
        "text": "です"
       }
      ],
      "text": "です"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "これは"
      },
      {
       "text": "田中",
       "reading": "たなか"
      },
      {
       "text": "さんの"
      },
      {
       "text": "車",
       "reading": "くるま"
      },
      {
       "text": "です。"
      }
     ],
     "text": "これは田中さんの車です。",
     "kana": "これはたなかさんのくるまです。",
     "translation": "Este es el carro de Tanaka."
    }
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
      "text": "これは"
     },
     {
      "text": "水",
      "reading": "みず"
     },
     {
      "text": "です。"
     }
    ],
    "text": "これは水です。",
    "kana": "これはみずです。",
    "translation": "Esto es agua."
   },
   {
    "segments": [
     {
      "text": "それは"
     },
     {
      "text": "何",
      "reading": "なん"
     },
     {
      "text": "ですか。"
     }
    ],
    "text": "それは何ですか。",
    "kana": "それはなんですか。",
    "translation": "¿Qué es eso?"
   },
   {
    "segments": [
     {
      "text": "あれは"
     },
     {
      "text": "山",
      "reading": "やま"
     },
     {
      "text": "です。"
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
      "text": "のかばんはどれですか。"
     }
    ],
    "text": "私のかばんはどれですか。",
    "kana": "わたしのかばんはどれですか。",
    "translation": "¿Cuál es mi bolsa?"
   },
   {
    "segments": [
     {
      "text": "この"
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "は"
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
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [],
    "after": [
     {
      "text": "は"
     },
     {
      "text": "山",
      "reading": "やま"
     },
     {
      "text": "です。"
     }
    ],
    "answer": "あれ",
    "options": [
     "これ",
     "それ",
     "あれ",
     "どれ"
    ],
    "hint": "La montaña está lejos de los dos.",
    "full": {
     "segments": [
      {
       "text": "あれは"
      },
      {
       "text": "山",
       "reading": "やま"
      },
      {
       "text": "です。"
      }
     ],
     "text": "あれは山です。",
     "kana": "あれはやまです。",
     "translation": "Aquello es una montaña."
    }
   },
   {
    "type": "fill",
    "before": [],
    "after": [
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "は"
     },
     {
      "text": "高",
      "reading": "たか"
     },
     {
      "text": "いです。"
     }
    ],
    "answer": "この",
    "options": [
     "この",
     "これ",
     "その",
     "どの"
    ],
    "hint": "Tengo el libro en mi mano.",
    "full": {
     "segments": [
      {
       "text": "この"
      },
      {
       "text": "本",
       "reading": "ほん"
      },
      {
       "text": "は"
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
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "それ"
       }
      ],
      "text": "それ"
     },
     {
      "segments": [
       {
        "text": "は"
       }
      ],
      "text": "は"
     },
     {
      "segments": [
       {
        "text": "何",
        "reading": "なん"
       }
      ],
      "text": "何"
     },
     {
      "segments": [
       {
        "text": "ですか"
       }
      ],
      "text": "ですか"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "それは"
      },
      {
       "text": "何",
       "reading": "なん"
      },
      {
       "text": "ですか。"
      }
     ],
     "text": "それは何ですか。",
     "kana": "それはなんですか。",
     "translation": "¿Qué es eso?"
    }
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
      "text": "を"
     },
     {
      "text": "飲",
      "reading": "の"
     },
     {
      "text": "みます。"
     }
    ],
    "text": "水を飲みます。",
    "kana": "みずをのみます。",
    "translation": "Tomo agua."
   },
   {
    "segments": [
     {
      "text": "パンを"
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べます。"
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
      "text": "を"
     },
     {
      "text": "読",
      "reading": "よ"
     },
     {
      "text": "みます。"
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
      "text": "を"
     },
     {
      "text": "話",
      "reading": "はな"
     },
     {
      "text": "します。"
     }
    ],
    "text": "日本語を話します。",
    "kana": "にほんごをはなします。",
    "translation": "Hablo japonés."
   },
   {
    "segments": [
     {
      "text": "テレビを"
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ます。"
     }
    ],
    "text": "テレビを見ます。",
    "kana": "テレビをみます。",
    "translation": "Veo la tele."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "パン"
     }
    ],
    "after": [
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べます。"
     }
    ],
    "answer": "を",
    "options": [
     "を",
     "は",
     "に",
     "で"
    ],
    "full": {
     "segments": [
      {
       "text": "パンを"
      },
      {
       "text": "食",
       "reading": "た"
      },
      {
       "text": "べます。"
      }
     ],
     "text": "パンを食べます。",
     "kana": "パンをたべます。",
     "translation": "Como pan."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "日本語",
        "reading": "にほんご"
       }
      ],
      "text": "日本語"
     },
     {
      "segments": [
       {
        "text": "を"
       }
      ],
      "text": "を"
     },
     {
      "segments": [
       {
        "text": "話",
        "reading": "はな"
       },
       {
        "text": "します"
       }
      ],
      "text": "話します"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "日本語",
       "reading": "にほんご"
      },
      {
       "text": "を"
      },
      {
       "text": "話",
       "reading": "はな"
      },
      {
       "text": "します。"
      }
     ],
     "text": "日本語を話します。",
     "kana": "にほんごをはなします。",
     "translation": "Hablo japonés."
    }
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
      "text": "に"
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "きます。"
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
      "text": "へ"
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "きます。"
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
      "text": "におきます。"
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
      "text": "に"
     },
     {
      "text": "友",
      "reading": "とも"
     },
     {
      "text": "だちに"
     },
     {
      "text": "会",
      "reading": "あ"
     },
     {
      "text": "います。"
     }
    ],
    "text": "日曜日に友だちに会います。",
    "kana": "にちようびにともだちにあいます。",
    "translation": "El domingo veo a un amigo."
   },
   {
    "segments": [
     {
      "text": "うちに"
     },
     {
      "text": "帰",
      "reading": "かえ"
     },
     {
      "text": "ります。"
     }
    ],
    "text": "うちに帰ります。",
    "kana": "うちにかえります。",
    "translation": "Regreso a casa."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "学校",
      "reading": "がっこう"
     }
    ],
    "after": [
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "きます。"
     }
    ],
    "answer": "に",
    "options": [
     "に",
     "を",
     "で",
     "の"
    ],
    "full": {
     "segments": [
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
       "text": "きます。"
      }
     ],
     "text": "学校に行きます。",
     "kana": "がっこうにいきます。",
     "translation": "Voy a la escuela."
    }
   },
   {
    "type": "fill",
    "before": [
     {
      "text": "七時",
      "reading": "しちじ"
     }
    ],
    "after": [
     {
      "text": "おきます。"
     }
    ],
    "answer": "に",
    "options": [
     "に",
     "を",
     "で",
     "は"
    ],
    "full": {
     "segments": [
      {
       "text": "七時",
       "reading": "しちじ"
      },
      {
       "text": "におきます。"
      }
     ],
     "text": "七時におきます。",
     "kana": "しちじにおきます。",
     "translation": "Me levanto a las siete."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "うち"
       }
      ],
      "text": "うち"
     },
     {
      "segments": [
       {
        "text": "に"
       }
      ],
      "text": "に"
     },
     {
      "segments": [
       {
        "text": "帰",
        "reading": "かえ"
       },
       {
        "text": "ります"
       }
      ],
      "text": "帰ります"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "うちに"
      },
      {
       "text": "帰",
       "reading": "かえ"
      },
      {
       "text": "ります。"
      }
     ],
     "text": "うちに帰ります。",
     "kana": "うちにかえります。",
     "translation": "Regreso a casa."
    }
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
      "text": "で"
     },
     {
      "text": "本",
      "reading": "ほん"
     },
     {
      "text": "を"
     },
     {
      "text": "読",
      "reading": "よ"
     },
     {
      "text": "みます。"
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
      "text": "でテレビを"
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ます。"
     }
    ],
    "text": "家でテレビを見ます。",
    "kana": "いえでテレビをみます。",
    "translation": "Veo la tele en casa."
   },
   {
    "segments": [
     {
      "text": "バスで"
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
      "text": "きます。"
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
      "text": "で"
     },
     {
      "text": "話",
      "reading": "はな"
     },
     {
      "text": "します。"
     }
    ],
    "text": "日本語で話します。",
    "kana": "にほんごではなします。",
    "translation": "Hablo en japonés."
   },
   {
    "segments": [
     {
      "text": "レストランで"
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べます。"
     }
    ],
    "text": "レストランで食べます。",
    "kana": "レストランでたべます。",
    "translation": "Como en un restaurante."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "レストラン"
     }
    ],
    "after": [
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べます。"
     }
    ],
    "answer": "で",
    "options": [
     "で",
     "に",
     "を",
     "は"
    ],
    "full": {
     "segments": [
      {
       "text": "レストランで"
      },
      {
       "text": "食",
       "reading": "た"
      },
      {
       "text": "べます。"
      }
     ],
     "text": "レストランで食べます。",
     "kana": "レストランでたべます。",
     "translation": "Como en un restaurante."
    }
   },
   {
    "type": "fill",
    "before": [
     {
      "text": "バス"
     }
    ],
    "after": [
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
      "text": "きます。"
     }
    ],
    "answer": "で",
    "options": [
     "で",
     "に",
     "を",
     "の"
    ],
    "full": {
     "segments": [
      {
       "text": "バスで"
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
       "text": "きます。"
      }
     ],
     "text": "バスで学校に行きます。",
     "kana": "バスでがっこうにいきます。",
     "translation": "Voy a la escuela en autobús."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "家",
        "reading": "いえ"
       }
      ],
      "text": "家"
     },
     {
      "segments": [
       {
        "text": "で"
       }
      ],
      "text": "で"
     },
     {
      "segments": [
       {
        "text": "テレビ"
       }
      ],
      "text": "テレビ"
     },
     {
      "segments": [
       {
        "text": "を"
       }
      ],
      "text": "を"
     },
     {
      "segments": [
       {
        "text": "見",
        "reading": "み"
       },
       {
        "text": "ます"
       }
      ],
      "text": "見ます"
     }
    ],
    "full": {
     "segments": [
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
       "text": "ます。"
      }
     ],
     "text": "家でテレビを見ます。",
     "kana": "いえでテレビをみます。",
     "translation": "Veo la tele en casa."
    }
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
      "text": "を"
     },
     {
      "text": "見",
      "reading": "み"
     },
     {
      "text": "ました。"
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
      "text": "ごはんを"
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べませんでした。"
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
      "text": "に"
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "きました。"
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
      "text": "は"
     },
     {
      "text": "勉強",
      "reading": "べんきょう"
     },
     {
      "text": "しませんでした。"
     }
    ],
    "text": "昨日は勉強しませんでした。",
    "kana": "きのうはべんきょうしませんでした。",
    "translation": "Ayer no estudié."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "昨日",
      "reading": "きのう"
     },
     {
      "text": "、テレビを"
     },
     {
      "text": "見",
      "reading": "み"
     }
    ],
    "after": [
     {
      "text": "。"
     }
    ],
    "answer": "ました",
    "options": [
     "ました",
     "ます",
     "ません",
     "ませんでした"
    ],
    "hint": "Pasado afirmativo.",
    "full": {
     "segments": [
      {
       "text": "昨日",
       "reading": "きのう"
      },
      {
       "text": "、テレビを"
      },
      {
       "text": "見",
       "reading": "み"
      },
      {
       "text": "ました。"
      }
     ],
     "text": "昨日、テレビを見ました。",
     "kana": "きのう、テレビをみました。",
     "translation": "Ayer vi la tele."
    }
   },
   {
    "type": "fill",
    "before": [
     {
      "text": "朝",
      "reading": "あさ"
     },
     {
      "text": "ごはんを"
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べ"
     }
    ],
    "after": [
     {
      "text": "。"
     }
    ],
    "answer": "ませんでした",
    "options": [
     "ませんでした",
     "ました",
     "ません",
     "ます"
    ],
    "hint": "Pasado negativo.",
    "full": {
     "segments": [
      {
       "text": "朝",
       "reading": "あさ"
      },
      {
       "text": "ごはんを"
      },
      {
       "text": "食",
       "reading": "た"
      },
      {
       "text": "べませんでした。"
      }
     ],
     "text": "朝ごはんを食べませんでした。",
     "kana": "あさごはんをたべませんでした。",
     "translation": "No desayuné."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "昨日",
        "reading": "きのう"
       }
      ],
      "text": "昨日"
     },
     {
      "segments": [
       {
        "text": "映画",
        "reading": "えいが"
       }
      ],
      "text": "映画"
     },
     {
      "segments": [
       {
        "text": "を"
       }
      ],
      "text": "を"
     },
     {
      "segments": [
       {
        "text": "見",
        "reading": "み"
       },
       {
        "text": "ました"
       }
      ],
      "text": "見ました"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "昨日",
       "reading": "きのう"
      },
      {
       "text": "映画",
       "reading": "えいが"
      },
      {
       "text": "を"
      },
      {
       "text": "見",
       "reading": "み"
      },
      {
       "text": "ました。"
      }
     ],
     "text": "昨日映画を見ました。",
     "kana": "きのうえいがをみました。",
     "translation": "Ayer vi una película."
    }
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
      "text": "に"
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "きたいです。"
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
      "text": "が"
     },
     {
      "text": "飲",
      "reading": "の"
     },
     {
      "text": "みたいです。"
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
      "text": "を"
     },
     {
      "text": "食",
      "reading": "た"
     },
     {
      "text": "べたいですか。"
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
      "text": "は"
     },
     {
      "text": "何",
      "reading": "なに"
     },
     {
      "text": "もしたくないです。"
     }
    ],
    "text": "今日は何もしたくないです。",
    "kana": "きょうはなにもしたくないです。",
    "translation": "Hoy no quiero hacer nada."
   }
  ],
  "exercises": [
   {
    "type": "fill",
    "before": [
     {
      "text": "日本",
      "reading": "にほん"
     },
     {
      "text": "に"
     },
     {
      "text": "行",
      "reading": "い"
     },
     {
      "text": "き"
     }
    ],
    "after": [
     {
      "text": "です。"
     }
    ],
    "answer": "たい",
    "options": [
     "たい",
     "ます",
     "ました",
     "ない"
    ],
    "full": {
     "segments": [
      {
       "text": "日本",
       "reading": "にほん"
      },
      {
       "text": "に"
      },
      {
       "text": "行",
       "reading": "い"
      },
      {
       "text": "きたいです。"
      }
     ],
     "text": "日本に行きたいです。",
     "kana": "にほんにいきたいです。",
     "translation": "Quiero ir a Japón."
    }
   },
   {
    "type": "order",
    "tokens": [
     {
      "segments": [
       {
        "text": "何",
        "reading": "なに"
       }
      ],
      "text": "何"
     },
     {
      "segments": [
       {
        "text": "を"
       }
      ],
      "text": "を"
     },
     {
      "segments": [
       {
        "text": "食",
        "reading": "た"
       },
       {
        "text": "べたい"
       }
      ],
      "text": "食べたい"
     },
     {
      "segments": [
       {
        "text": "ですか"
       }
      ],
      "text": "ですか"
     }
    ],
    "full": {
     "segments": [
      {
       "text": "何",
       "reading": "なに"
      },
      {
       "text": "を"
      },
      {
       "text": "食",
       "reading": "た"
      },
      {
       "text": "べたいですか。"
      }
     ],
     "text": "何を食べたいですか。",
     "kana": "なにをたべたいですか。",
     "translation": "¿Qué quieres comer?"
    }
   }
  ]
 }
];

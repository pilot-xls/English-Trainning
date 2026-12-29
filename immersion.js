// Mensagens em inglês britânico e respetivos exercícios de compreensão.
// Cada bloco inclui duas perguntas, quatro respostas modelo e expressões para revisão.
// Os identificadores seguem a biblioteca anterior para manter o histórico e as cópias de segurança.
for (const lesson of [
  {
    "category": "briefing",
    "level": "intermediate",
    "title": "A last-minute crew change",
    "context": "Integra uma colega nova pouco antes do briefing.",
    "role": "Crew leader",
    "passage": "There’s been a change to the roster. Priya will be joining us instead of Dan. She knows the aircraft well, but it’s her first day at this base. We’re still meeting at eight thirty. I’ve booked a bigger room so the whole team can attend.",
    "questions": [
      {
        "prompt": "Who is new to the base?",
        "answer": "Priya",
        "choices": [
          "Priya",
          "Dan",
          "The crew leader"
        ],
        "detail": "É a primeira vez de Priya nesta base, embora conheça bem a aeronave."
      },
      {
        "prompt": "What has stayed the same?",
        "answer": "The meeting time",
        "choices": [
          "The meeting time",
          "The room",
          "The crew list"
        ],
        "detail": "“Still meeting” indica que a hora se mantém."
      }
    ],
    "turns": [
      {
        "prompt": "Have you met Priya before?",
        "answer": "We met briefly during training last year.",
        "translation": "Conhecemo-nos brevemente durante a formação do ano passado.",
        "keywords": [
          "met",
          "briefly",
          "training"
        ]
      },
      {
        "prompt": "What might she need help with?",
        "answer": "She might need a hand finding her way around the base.",
        "translation": "Talvez precise de ajuda para se orientar na base.",
        "keywords": [
          "hand",
          "finding",
          "base"
        ]
      },
      {
        "prompt": "Could you meet her downstairs?",
        "answer": "Certainly. I will meet her by the lifts at quarter past eight.",
        "translation": "Claro. Vou ter com ela junto aos elevadores às oito e um quarto.",
        "keywords": [
          "lifts",
          "quarter",
          "eight"
        ]
      },
      {
        "prompt": "What shall I tell Dan?",
        "answer": "Please thank him for sending us his notes.",
        "translation": "Agradeça-lhe por nos ter enviado os apontamentos, por favor.",
        "keywords": [
          "thank",
          "sending",
          "notes"
        ]
      }
    ],
    "words": [
      {
        "en": "roster",
        "pt": "escala de serviço"
      },
      {
        "en": "instead of",
        "pt": "em vez de"
      },
      {
        "en": "briefly",
        "pt": "brevemente"
      },
      {
        "en": "find your way",
        "pt": "orientar-te"
      },
      {
        "en": "by the lifts",
        "pt": "junto aos elevadores"
      }
    ]
  },
  {
    "category": "briefing",
    "level": "advanced",
    "title": "A forecast with two versions",
    "context": "Compara dois documentos fictícios sem confundir a hora de emissão com a de receção.",
    "role": "Flight instructor",
    "passage": "I emailed you a weather summary at seven. The version on the desk was printed at seven ten, but it was based on yesterday’s figures. The one in your inbox includes this morning’s changes. In the briefing, explain why the later printout might be misleading.",
    "questions": [
      {
        "prompt": "Which copy contains the changes?",
        "answer": "The email",
        "choices": [
          "The email",
          "The printout",
          "Neither copy"
        ],
        "detail": "O documento impresso mais tarde usa dados da véspera."
      },
      {
        "prompt": "What should you explain?",
        "answer": "Why the printout could mislead",
        "choices": [
          "Why the printout could mislead",
          "Why the email failed",
          "Why the figures match"
        ],
        "detail": "“Misleading” significa que pode induzir em erro."
      }
    ],
    "turns": [
      {
        "prompt": "Which version did you read first?",
        "answer": "I read the printed copy before checking my inbox.",
        "translation": "Li a cópia impressa antes de consultar a caixa de entrada.",
        "keywords": [
          "printed",
          "copy",
          "inbox"
        ]
      },
      {
        "prompt": "What caught your eye?",
        "answer": "The dates on the two summaries did not match.",
        "translation": "As datas dos dois resumos não coincidiam.",
        "keywords": [
          "dates",
          "summaries",
          "match"
        ]
      },
      {
        "prompt": "How could that cause confusion?",
        "answer": "The later printing time might make the figures look more recent.",
        "translation": "A hora de impressão posterior pode fazer os dados parecer mais recentes.",
        "keywords": [
          "printing",
          "figures",
          "recent"
        ]
      },
      {
        "prompt": "Can you put that more simply?",
        "answer": "A newer printout can still contain older information.",
        "translation": "Uma impressão mais recente pode conter informação mais antiga.",
        "keywords": [
          "newer",
          "printout",
          "older"
        ]
      }
    ],
    "words": [
      {
        "en": "printout",
        "pt": "documento impresso"
      },
      {
        "en": "inbox",
        "pt": "caixa de entrada"
      },
      {
        "en": "figures",
        "pt": "dados numéricos"
      },
      {
        "en": "misleading",
        "pt": "enganador"
      },
      {
        "en": "catch your eye",
        "pt": "chamar a tua atenção"
      }
    ]
  },
  {
    "category": "briefing",
    "level": "intermediate",
    "title": "Setting up a joint briefing",
    "context": "Combina quem apresenta cada parte da sessão.",
    "role": "Co-pilot",
    "passage": "We have twelve minutes altogether. I’ll cover the route in the first five. Could you spend four minutes on the weather? That should leave three minutes for questions. I’ve already sent the slides round, so there’s no need to print them.",
    "questions": [
      {
        "prompt": "What is your topic?",
        "answer": "The weather",
        "choices": [
          "The weather",
          "The route",
          "The printing costs"
        ],
        "detail": "O colega fica com a rota e pede-te a meteorologia."
      },
      {
        "prompt": "How long is the question period?",
        "answer": "Three minutes",
        "choices": [
          "Three minutes",
          "Four minutes",
          "Five minutes"
        ],
        "detail": "Dos doze minutos, nove são para as apresentações."
      }
    ],
    "turns": [
      {
        "prompt": "Are you happy to cover the weather?",
        "answer": "Yes, I have prepared a short weather summary.",
        "translation": "Sim, preparei um pequeno resumo meteorológico.",
        "keywords": [
          "prepared",
          "weather",
          "summary"
        ]
      },
      {
        "prompt": "How will you keep it short?",
        "answer": "I will focus on the changes since our last meeting.",
        "translation": "Vou focar-me nas mudanças desde a última reunião.",
        "keywords": [
          "focus",
          "changes",
          "meeting"
        ]
      },
      {
        "prompt": "What if somebody interrupts?",
        "answer": "I can take brief questions and leave longer ones until the end.",
        "translation": "Posso responder a perguntas breves e deixar as mais longas para o fim.",
        "keywords": [
          "brief",
          "questions",
          "end"
        ]
      },
      {
        "prompt": "Shall we run through it once?",
        "answer": "Good idea. Could you time my part, please?",
        "translation": "Boa ideia. Podes cronometrar a minha parte, por favor?",
        "keywords": [
          "idea",
          "time",
          "part"
        ]
      }
    ],
    "words": [
      {
        "en": "altogether",
        "pt": "no total"
      },
      {
        "en": "cover a topic",
        "pt": "abordar um tema"
      },
      {
        "en": "send round",
        "pt": "fazer circular"
      },
      {
        "en": "run through",
        "pt": "ensaiar"
      },
      {
        "en": "time my part",
        "pt": "cronometrar a minha parte"
      }
    ]
  },
  {
    "category": "briefing",
    "level": "advanced",
    "title": "Speaking up about fatigue",
    "context": "Descreve cansaço e explica o seu impacto durante uma conversa de formação.",
    "role": "Training captain",
    "passage": "We brought the start forward by an hour yesterday and again today. Several people mentioned the early starts, but only Jo asked to move the afternoon discussion. We haven’t agreed a new time yet. I’d like to hear how the change has affected you personally.",
    "questions": [
      {
        "prompt": "What happened to the start time?",
        "answer": "It got earlier",
        "choices": [
          "It got earlier",
          "It got later",
          "It stayed fixed"
        ],
        "detail": "“Bring forward” significa antecipar."
      },
      {
        "prompt": "What is still undecided?",
        "answer": "The new discussion time",
        "choices": [
          "The new discussion time",
          "Who made the request",
          "Whether the start changed"
        ],
        "detail": "O pedido foi feito, mas a nova hora ainda não ficou acordada."
      }
    ],
    "turns": [
      {
        "prompt": "How did you sleep last night?",
        "answer": "I woke up several times and struggled to get back to sleep.",
        "translation": "Acordei várias vezes e tive dificuldade em voltar a dormir.",
        "keywords": [
          "woke",
          "times",
          "sleep"
        ]
      },
      {
        "prompt": "How do you feel this morning?",
        "answer": "I feel unusually tired and find it difficult to concentrate.",
        "translation": "Sinto-me invulgarmente cansado e custa-me concentrar-me.",
        "keywords": [
          "unusually",
          "tired",
          "concentrate"
        ]
      },
      {
        "prompt": "Can you give me an example?",
        "answer": "I had to read the same paragraph three times.",
        "translation": "Tive de ler o mesmo parágrafo três vezes.",
        "keywords": [
          "read",
          "paragraph",
          "times"
        ]
      },
      {
        "prompt": "What would you like to discuss?",
        "answer": "I would like to discuss the impact of these early starts.",
        "translation": "Gostaria de discutir o impacto destes inícios de dia tão cedo.",
        "keywords": [
          "impact",
          "early",
          "starts"
        ]
      }
    ],
    "words": [
      {
        "en": "bring forward",
        "pt": "antecipar"
      },
      {
        "en": "early start",
        "pt": "início de atividade cedo"
      },
      {
        "en": "unusually",
        "pt": "invulgarmente"
      },
      {
        "en": "struggle to",
        "pt": "ter dificuldade em"
      },
      {
        "en": "concentrate",
        "pt": "concentrar-se"
      }
    ]
  },
  {
    "category": "briefing",
    "level": "intermediate",
    "title": "A passenger announcement",
    "context": "Ensaia uma mensagem simples sobre um atraso fictício.",
    "role": "Cabin manager",
    "passage": "We initially expected a twenty-minute delay, but the latest estimate is forty minutes in total. The passengers already know about the first twenty. Some are worried about onward connections. There’s no confirmed departure time yet, so please keep the wording clear.",
    "questions": [
      {
        "prompt": "What is the latest estimate in total?",
        "answer": "Forty minutes",
        "choices": [
          "Forty minutes",
          "Twenty minutes",
          "Sixty minutes"
        ],
        "detail": "“In total” indica o atraso total, sem somar as duas estimativas."
      },
      {
        "prompt": "What are some passengers concerned about?",
        "answer": "Connecting flights",
        "choices": [
          "Connecting flights",
          "Missing luggage",
          "Their seats"
        ],
        "detail": "“Onward connections” são ligações para continuar a viagem."
      }
    ],
    "turns": [
      {
        "prompt": "How would you open the announcement?",
        "answer": "Good afternoon, everyone. I have an update on our delay.",
        "translation": "Boa tarde a todos. Tenho novidades sobre o nosso atraso.",
        "keywords": [
          "afternoon",
          "update",
          "delay"
        ]
      },
      {
        "prompt": "How would you explain the change?",
        "answer": "We now expect a total delay of around forty minutes.",
        "translation": "Prevemos agora um atraso total de cerca de quarenta minutos.",
        "keywords": [
          "total",
          "forty",
          "minutes"
        ]
      },
      {
        "prompt": "Can you acknowledge their concerns?",
        "answer": "We understand that some of you have connecting flights.",
        "translation": "Compreendemos que alguns de vós têm voos de ligação.",
        "keywords": [
          "understand",
          "connecting",
          "flights"
        ]
      },
      {
        "prompt": "How would you finish?",
        "answer": "Thank you for your patience. We will share any further news.",
        "translation": "Obrigado pela vossa paciência. Comunicaremos quaisquer novidades.",
        "keywords": [
          "patience",
          "share",
          "news"
        ]
      }
    ],
    "words": [
      {
        "en": "onward connection",
        "pt": "ligação para prosseguir viagem"
      },
      {
        "en": "wording",
        "pt": "formulação"
      },
      {
        "en": "acknowledge",
        "pt": "reconhecer"
      },
      {
        "en": "in total",
        "pt": "no total"
      },
      {
        "en": "patience",
        "pt": "paciência"
      }
    ]
  },
  {
    "category": "briefing",
    "level": "advanced",
    "title": "Separating feedback from criticism",
    "context": "Pede exemplos concretos e transforma uma crítica vaga num objetivo.",
    "role": "Instructor",
    "passage": "Your opening was clear and the examples were relevant. Halfway through, though, you started using abbreviations that two trainees didn’t recognise. The issue wasn’t your pace. For tomorrow, I’d like you to keep the same examples and make the language more accessible.",
    "questions": [
      {
        "prompt": "What caused the difficulty?",
        "answer": "Unfamiliar abbreviations",
        "choices": [
          "Unfamiliar abbreviations",
          "Excessive speed",
          "Irrelevant examples"
        ],
        "detail": "A dificuldade estava nas abreviaturas, não na velocidade."
      },
      {
        "prompt": "What should stay in the presentation?",
        "answer": "The examples",
        "choices": [
          "The examples",
          "Every abbreviation",
          "Only the opening"
        ],
        "detail": "O instrutor pede que mantenhas os exemplos."
      }
    ],
    "turns": [
      {
        "prompt": "How did you interpret my feedback?",
        "answer": "I understood that some of my terms were unfamiliar to the group.",
        "translation": "Percebi que alguns termos eram desconhecidos do grupo.",
        "keywords": [
          "understood",
          "terms",
          "group"
        ]
      },
      {
        "prompt": "Would you like a specific example?",
        "answer": "Yes, which abbreviation caused the most confusion?",
        "translation": "Sim, qual foi a abreviatura que gerou mais confusão?",
        "keywords": [
          "abbreviation",
          "caused",
          "confusion"
        ]
      },
      {
        "prompt": "How could you make that clearer?",
        "answer": "I could explain each term the first time I use it.",
        "translation": "Podia explicar cada termo na primeira vez que o utilizo.",
        "keywords": [
          "explain",
          "term",
          "first"
        ]
      },
      {
        "prompt": "What will you keep from today?",
        "answer": "I will keep the examples because they helped illustrate the main points.",
        "translation": "Vou manter os exemplos porque ajudaram a ilustrar as ideias principais.",
        "keywords": [
          "keep",
          "examples",
          "illustrate"
        ]
      }
    ],
    "words": [
      {
        "en": "halfway through",
        "pt": "a meio de"
      },
      {
        "en": "abbreviation",
        "pt": "abreviatura"
      },
      {
        "en": "trainee",
        "pt": "formando"
      },
      {
        "en": "pace",
        "pt": "ritmo"
      },
      {
        "en": "main points",
        "pt": "ideias principais"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "basic",
    "title": "Finding the crew shuttle",
    "context": "Confirma o local de partida do transporte da tripulação.",
    "role": "Shuttle driver",
    "passage": "The white minibus outside arrivals is for hotel guests. Our crew shuttle is the blue one across the road, beside the car hire office. It leaves at quarter to seven. If you have a large bag, let me know when you get here.",
    "questions": [
      {
        "prompt": "Which vehicle should you look for?",
        "answer": "The blue minibus",
        "choices": [
          "The blue minibus",
          "The white minibus",
          "A hire car"
        ],
        "detail": "A carrinha branca está reservada aos hóspedes do hotel."
      },
      {
        "prompt": "When does it leave?",
        "answer": "6:45",
        "choices": [
          "6:45",
          "7:15",
          "7:45"
        ],
        "detail": "“Quarter to seven” significa um quarto de hora antes das sete."
      }
    ],
    "turns": [
      {
        "prompt": "Are you travelling with the crew?",
        "answer": "Yes, I am joining the morning crew today.",
        "translation": "Sim, vou juntar-me hoje à tripulação da manhã.",
        "keywords": [
          "joining",
          "morning",
          "crew"
        ]
      },
      {
        "prompt": "Can you see the blue minibus?",
        "answer": "I can see the white one outside arrivals.",
        "translation": "Vejo a branca à saída das chegadas.",
        "keywords": [
          "see",
          "white",
          "arrivals"
        ]
      },
      {
        "prompt": "Have you crossed the road yet?",
        "answer": "Yes, I am beside the car hire office now.",
        "translation": "Sim, já estou junto ao balcão de aluguer de automóveis.",
        "keywords": [
          "beside",
          "hire",
          "office"
        ]
      },
      {
        "prompt": "Do you have any luggage?",
        "answer": "I have one large bag and a small case.",
        "translation": "Tenho um saco grande e uma mala pequena.",
        "keywords": [
          "large",
          "bag",
          "case"
        ]
      }
    ],
    "words": [
      {
        "en": "crew shuttle",
        "pt": "transporte da tripulação"
      },
      {
        "en": "arrivals",
        "pt": "chegadas"
      },
      {
        "en": "across the road",
        "pt": "do outro lado da estrada"
      },
      {
        "en": "car hire",
        "pt": "aluguer de automóveis"
      },
      {
        "en": "quarter to",
        "pt": "um quarto para a hora seguinte"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "intermediate",
    "title": "A headset that cuts out",
    "context": "Relata ao técnico uma falha de auscultadores num simulador.",
    "role": "Simulator technician",
    "passage": "Two headsets were returned this morning. The one with the red label has a damaged cable. The green one looks fine, but the previous trainee said the sound kept dropping out on the left. I need your observations about the green one only.",
    "questions": [
      {
        "prompt": "Which headset are you discussing?",
        "answer": "The green one",
        "choices": [
          "The green one",
          "The red one",
          "Both equally"
        ],
        "detail": "O técnico pede informação apenas sobre o verde."
      },
      {
        "prompt": "What did the previous trainee notice?",
        "answer": "Intermittent sound on the left",
        "choices": [
          "Intermittent sound on the left",
          "A damaged green cable",
          "A missing label"
        ],
        "detail": "“Dropping out” descreve cortes no som."
      }
    ],
    "turns": [
      {
        "prompt": "Which side was affected in your session?",
        "answer": "The sound was faint in the left ear.",
        "translation": "O som estava fraco no ouvido esquerdo.",
        "keywords": [
          "sound",
          "faint",
          "left"
        ]
      },
      {
        "prompt": "Was it like that from the beginning?",
        "answer": "No, it started about ten minutes into the session.",
        "translation": "Não, começou cerca de dez minutos depois do início da sessão.",
        "keywords": [
          "started",
          "minutes",
          "session"
        ]
      },
      {
        "prompt": "Did you notice any visible damage?",
        "answer": "I could not see any damage to the cable.",
        "translation": "Não consegui ver danos no cabo.",
        "keywords": [
          "see",
          "damage",
          "cable"
        ]
      },
      {
        "prompt": "How often did the sound disappear?",
        "answer": "It cut out twice while the instructor was speaking.",
        "translation": "O som falhou duas vezes enquanto o instrutor falava.",
        "keywords": [
          "cut",
          "twice",
          "speaking"
        ]
      }
    ],
    "words": [
      {
        "en": "headset",
        "pt": "auscultadores com microfone"
      },
      {
        "en": "faint",
        "pt": "pouco audível"
      },
      {
        "en": "left ear",
        "pt": "ouvido esquerdo"
      },
      {
        "en": "drop out",
        "pt": "sofrer cortes"
      },
      {
        "en": "visible damage",
        "pt": "danos visíveis"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "intermediate",
    "title": "The wrong aircraft in the log",
    "context": "Pede a correção de um registo de formação fictício.",
    "role": "Training administrator",
    "passage": "Your online record shows a session on the twin on Friday. The paper form says you flew the single on Thursday. There was also a simulator booking on Friday, but it was cancelled. Before I amend anything, could you tell me what you actually did?",
    "questions": [
      {
        "prompt": "What does the paper form show?",
        "answer": "A single on Thursday",
        "choices": [
          "A single on Thursday",
          "A twin on Friday",
          "A simulator on Thursday"
        ],
        "detail": "O formulário em papel indica o monomotor na quinta-feira."
      },
      {
        "prompt": "Which booking was cancelled?",
        "answer": "The simulator",
        "choices": [
          "The simulator",
          "The Thursday flight",
          "The paper record"
        ],
        "detail": "A reserva cancelada era a do simulador de sexta-feira."
      }
    ],
    "turns": [
      {
        "prompt": "What did you fly on Thursday?",
        "answer": "I flew the single with my usual instructor.",
        "translation": "Voei no monomotor com o meu instrutor habitual.",
        "keywords": [
          "flew",
          "single",
          "instructor"
        ]
      },
      {
        "prompt": "Did you fly again on Friday?",
        "answer": "No, my simulator session was cancelled that morning.",
        "translation": "Não, a minha sessão de simulador foi cancelada nessa manhã.",
        "keywords": [
          "simulator",
          "cancelled",
          "morning"
        ]
      },
      {
        "prompt": "Which record seems to be wrong?",
        "answer": "The online entry shows the wrong aircraft and date.",
        "translation": "O registo digital mostra a aeronave e a data erradas.",
        "keywords": [
          "entry",
          "aircraft",
          "date"
        ]
      },
      {
        "prompt": "What would you like me to do?",
        "answer": "Could you send me a copy of the corrected entry?",
        "translation": "Pode enviar-me uma cópia do registo corrigido?",
        "keywords": [
          "send",
          "corrected",
          "entry"
        ]
      }
    ],
    "words": [
      {
        "en": "twin",
        "pt": "bimotor"
      },
      {
        "en": "single",
        "pt": "monomotor"
      },
      {
        "en": "paper form",
        "pt": "formulário em papel"
      },
      {
        "en": "amend",
        "pt": "retificar"
      },
      {
        "en": "log entry",
        "pt": "entrada no registo"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "advanced",
    "title": "Noise over the village",
    "context": "Explica com cuidado o que sabes sobre uma queixa de ruído fictícia.",
    "role": "Airfield manager",
    "passage": "A resident called about a low, persistent noise over the village just after lunch. They heard it twice but never saw an aircraft. There were several training flights that day. I’m gathering accounts from everyone who was at the club, even those who were indoors.",
    "questions": [
      {
        "prompt": "What did the resident actually observe?",
        "answer": "A sound on two occasions",
        "choices": [
          "A sound on two occasions",
          "Two aircraft in sight",
          "A training flight landing"
        ],
        "detail": "A pessoa ouviu o som duas vezes, sem contacto visual."
      },
      {
        "prompt": "Whose accounts are being collected?",
        "answer": "Everyone at the club",
        "choices": [
          "Everyone at the club",
          "Only pilots in the air",
          "Only people outdoors"
        ],
        "detail": "O responsável inclui quem estava no interior."
      }
    ],
    "turns": [
      {
        "prompt": "Where were you at lunchtime?",
        "answer": "I was in the upstairs classroom overlooking the car park.",
        "translation": "Estava na sala do piso superior com vista para o parque de estacionamento.",
        "keywords": [
          "upstairs",
          "classroom",
          "overlooking"
        ]
      },
      {
        "prompt": "Did anything draw your attention?",
        "answer": "I heard a prolonged humming sound shortly after lunch.",
        "translation": "Ouvi um zumbido prolongado pouco depois do almoço.",
        "keywords": [
          "prolonged",
          "humming",
          "lunch"
        ]
      },
      {
        "prompt": "Can you link it to a particular aircraft?",
        "answer": "I could not identify the source from inside the building.",
        "translation": "Não consegui identificar a origem a partir do interior do edifício.",
        "keywords": [
          "identify",
          "source",
          "building"
        ]
      },
      {
        "prompt": "Would you describe the sound as continuous?",
        "answer": "There was a noticeable gap between the two sounds.",
        "translation": "Houve uma pausa percetível entre os dois sons.",
        "keywords": [
          "noticeable",
          "gap",
          "sounds"
        ]
      }
    ],
    "words": [
      {
        "en": "persistent",
        "pt": "persistente"
      },
      {
        "en": "gather accounts",
        "pt": "recolher testemunhos"
      },
      {
        "en": "overlooking",
        "pt": "com vista para"
      },
      {
        "en": "humming sound",
        "pt": "zumbido"
      },
      {
        "en": "noticeable gap",
        "pt": "intervalo percetível"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "intermediate",
    "title": "Visitor access at the hangar",
    "context": "Confirma onde encontrar a pessoa responsável pela visita.",
    "role": "Reception officer",
    "passage": "Your visitor badge is ready at the main desk. The tour was due to start in the hangar, but the guide will meet you in reception instead. Please keep the badge until the tour ends and hand it back at the same desk before you leave.",
    "questions": [
      {
        "prompt": "Where will the guide meet you?",
        "answer": "In reception",
        "choices": [
          "In reception",
          "In the hangar",
          "In the car park"
        ],
        "detail": "O ponto de encontro passou para a receção."
      },
      {
        "prompt": "When should you return the badge?",
        "answer": "At the end of the tour",
        "choices": [
          "At the end of the tour",
          "Before meeting the guide",
          "Tomorrow morning"
        ],
        "detail": "“Hand it back” significa devolver."
      }
    ],
    "turns": [
      {
        "prompt": "Are you here for the hangar tour?",
        "answer": "Yes, I am with the group from the flight school.",
        "translation": "Sim, estou com o grupo da escola de voo.",
        "keywords": [
          "group",
          "flight",
          "school"
        ]
      },
      {
        "prompt": "Have you collected your visitor badge?",
        "answer": "Not yet. Is this the right desk to collect it?",
        "translation": "Ainda não. É aqui que o posso levantar?",
        "keywords": [
          "right",
          "desk",
          "collect"
        ]
      },
      {
        "prompt": "Do you know where to meet the guide?",
        "answer": "I understand the guide will meet us in reception.",
        "translation": "Pelo que percebi, o guia vem ter connosco à receção.",
        "keywords": [
          "guide",
          "meet",
          "reception"
        ]
      },
      {
        "prompt": "Will you remember to return the badge?",
        "answer": "Yes, I will bring it back here after the tour.",
        "translation": "Sim, vou devolvê-lo aqui depois da visita.",
        "keywords": [
          "bring",
          "back",
          "tour"
        ]
      }
    ],
    "words": [
      {
        "en": "visitor badge",
        "pt": "cartão de visitante"
      },
      {
        "en": "due to start",
        "pt": "com início previsto"
      },
      {
        "en": "hand back",
        "pt": "devolver"
      },
      {
        "en": "collect",
        "pt": "levantar"
      },
      {
        "en": "guided tour",
        "pt": "visita guiada"
      }
    ]
  },
  {
    "category": "aviation",
    "level": "advanced",
    "title": "Describing a bumpy flight",
    "context": "Relata a um colega a experiência dos passageiros num voo fictício.",
    "role": "Cabin crew member",
    "passage": "Most passengers described the first half of the flight as smooth. It got rather bumpy about twenty minutes before we landed. A few people near the back felt uncomfortable, although nobody asked to change seats. One passenger later thanked us for the clear updates.",
    "questions": [
      {
        "prompt": "When did the conditions change?",
        "answer": "Shortly before landing",
        "choices": [
          "Shortly before landing",
          "Just after departure",
          "Halfway through boarding"
        ],
        "detail": "O relato situa a mudança vinte minutos antes da aterragem."
      },
      {
        "prompt": "What did one passenger appreciate?",
        "answer": "The updates",
        "choices": [
          "The updates",
          "A different seat",
          "An earlier arrival"
        ],
        "detail": "O agradecimento foi pelas informações claras."
      }
    ],
    "turns": [
      {
        "prompt": "How would you describe the first half?",
        "answer": "The first half of the flight felt quite smooth.",
        "translation": "A primeira metade do voo foi bastante tranquila.",
        "keywords": [
          "half",
          "flight",
          "smooth"
        ]
      },
      {
        "prompt": "When did you notice a difference?",
        "answer": "It became noticeably bumpier towards the end of the flight.",
        "translation": "O voo ficou visivelmente mais agitado perto do fim.",
        "keywords": [
          "noticeably",
          "bumpier",
          "end"
        ]
      },
      {
        "prompt": "Was everyone equally affected?",
        "answer": "Some passengers near the back seemed more uncomfortable than others.",
        "translation": "Alguns passageiros na parte de trás pareciam mais incomodados do que outros.",
        "keywords": [
          "passengers",
          "back",
          "uncomfortable"
        ]
      },
      {
        "prompt": "How did people react to the updates?",
        "answer": "One passenger said the explanations were particularly reassuring.",
        "translation": "Um passageiro disse que as explicações foram especialmente tranquilizadoras.",
        "keywords": [
          "explanations",
          "particularly",
          "reassuring"
        ]
      }
    ],
    "words": [
      {
        "en": "smooth flight",
        "pt": "voo tranquilo"
      },
      {
        "en": "bumpy",
        "pt": "agitado"
      },
      {
        "en": "towards the end",
        "pt": "perto do fim"
      },
      {
        "en": "equally",
        "pt": "igualmente"
      },
      {
        "en": "reassuring",
        "pt": "tranquilizador"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "intermediate",
    "title": "A smell in the cabin",
    "context": "Distingue observações de suposições num exercício de comunicação.",
    "role": "Cabin colleague",
    "passage": "In this exercise, a passenger near the front noticed a strange smell before anyone else did. Two minutes later a crew member noticed it too. Nobody could see smoke. The passenger described the smell as sweet, while the crew member thought it smelt burnt.",
    "questions": [
      {
        "prompt": "Who first noticed the smell?",
        "answer": "A passenger",
        "choices": [
          "A passenger",
          "A crew member",
          "The instructor"
        ],
        "detail": "“Before anyone else” identifica quem reparou primeiro."
      },
      {
        "prompt": "What did the two people describe differently?",
        "answer": "The smell",
        "choices": [
          "The smell",
          "The colour of the smoke",
          "The seat number"
        ],
        "detail": "Uma pessoa descreveu um cheiro adocicado e outra um cheiro a queimado."
      }
    ],
    "turns": [
      {
        "prompt": "Where was the passenger sitting?",
        "answer": "The passenger was sitting near the front of the cabin.",
        "translation": "O passageiro estava sentado na parte da frente da cabina.",
        "keywords": [
          "passenger",
          "front",
          "cabin"
        ]
      },
      {
        "prompt": "Who else noticed the smell?",
        "answer": "A crew member noticed it a couple of minutes later.",
        "translation": "Um tripulante reparou no cheiro uns dois minutos depois.",
        "keywords": [
          "member",
          "minutes",
          "later"
        ]
      },
      {
        "prompt": "Did their descriptions match?",
        "answer": "No, they used different words to describe the smell.",
        "translation": "Não, usaram palavras diferentes para descrever o cheiro.",
        "keywords": [
          "different",
          "words",
          "smell"
        ]
      },
      {
        "prompt": "Was any smoke visible?",
        "answer": "Neither person reported seeing any smoke.",
        "translation": "Nenhuma das duas pessoas referiu ter visto fumo.",
        "keywords": [
          "neither",
          "seeing",
          "smoke"
        ]
      }
    ],
    "words": [
      {
        "en": "strange smell",
        "pt": "cheiro estranho"
      },
      {
        "en": "sweet smell",
        "pt": "cheiro adocicado"
      },
      {
        "en": "smelt burnt",
        "pt": "cheirava a queimado"
      },
      {
        "en": "neither",
        "pt": "nenhum dos dois"
      },
      {
        "en": "near the front",
        "pt": "perto da frente"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "advanced",
    "title": "Conflicting witness accounts",
    "context": "Explica duas versões de um incidente fictício num exercício de inglês.",
    "role": "Debrief facilitator",
    "passage": "One witness remembers hearing a bang before the lights dimmed. Another remembers the lights dimming first. Both agree that the room went quiet immediately afterwards. The recording contains sound but no picture, so it cannot settle the question of when the lights changed.",
    "questions": [
      {
        "prompt": "What did both witnesses agree on?",
        "answer": "The room went quiet",
        "choices": [
          "The room went quiet",
          "The bang came first",
          "The lights changed first"
        ],
        "detail": "A sequência é disputada, mas ambos se lembram do silêncio."
      },
      {
        "prompt": "Why is the recording inconclusive?",
        "answer": "It has no picture",
        "choices": [
          "It has no picture",
          "It has no sound",
          "It starts the next day"
        ],
        "detail": "Sem imagem, a gravação não permite estabelecer quando a luz mudou."
      }
    ],
    "turns": [
      {
        "prompt": "What did the first witness recall?",
        "answer": "They recalled a loud bang before the lights dimmed.",
        "translation": "A pessoa recordou um estrondo antes de as luzes perderem intensidade.",
        "keywords": [
          "loud",
          "bang",
          "dimmed"
        ]
      },
      {
        "prompt": "How does the other account differ?",
        "answer": "The second witness remembered those events in reverse order.",
        "translation": "A segunda testemunha recordou os acontecimentos pela ordem inversa.",
        "keywords": [
          "second",
          "reverse",
          "order"
        ]
      },
      {
        "prompt": "What can we establish from both accounts?",
        "answer": "Both witnesses described a sudden silence afterwards.",
        "translation": "Ambas as testemunhas descreveram um silêncio súbito depois disso.",
        "keywords": [
          "witnesses",
          "sudden",
          "silence"
        ]
      },
      {
        "prompt": "Can we resolve the discrepancy?",
        "answer": "The recording alone cannot establish the exact sequence.",
        "translation": "A gravação por si só não permite determinar a sequência exata.",
        "keywords": [
          "recording",
          "exact",
          "sequence"
        ]
      }
    ],
    "words": [
      {
        "en": "witness",
        "pt": "testemunha"
      },
      {
        "en": "bang",
        "pt": "estrondo"
      },
      {
        "en": "dim",
        "pt": "perder intensidade"
      },
      {
        "en": "reverse order",
        "pt": "ordem inversa"
      },
      {
        "en": "discrepancy",
        "pt": "divergência"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "intermediate",
    "title": "A passenger needs an interpreter",
    "context": "Ajuda um colega a esclarecer o que disse uma passageira numa simulação.",
    "role": "Cabin colleague",
    "passage": "The passenger in the window seat speaks Portuguese. She understands everyday English, but she’s struggling to describe how she feels. Her daughter is sitting across the aisle and has offered to help. The passenger would prefer to speak for herself if someone could translate.",
    "questions": [
      {
        "prompt": "Who offered to help?",
        "answer": "Her daughter",
        "choices": [
          "Her daughter",
          "The person behind her",
          "The instructor"
        ],
        "detail": "A filha está sentada do outro lado do corredor."
      },
      {
        "prompt": "What does the passenger prefer?",
        "answer": "To speak through an interpreter",
        "choices": [
          "To speak through an interpreter",
          "To let her daughter answer everything",
          "To move seats"
        ],
        "detail": "Quer falar por si própria com tradução."
      }
    ],
    "turns": [
      {
        "prompt": "Could you explain what she is asking for?",
        "answer": "She would like someone to translate her own words.",
        "translation": "Gostaria que alguém traduzisse as suas próprias palavras.",
        "keywords": [
          "someone",
          "translate",
          "words"
        ]
      },
      {
        "prompt": "Does she understand any English?",
        "answer": "Yes, she understands everyday English quite well.",
        "translation": "Sim, compreende bastante bem o inglês do dia a dia.",
        "keywords": [
          "understands",
          "everyday",
          "English"
        ]
      },
      {
        "prompt": "Where is her daughter sitting?",
        "answer": "Her daughter is sitting directly across the aisle.",
        "translation": "A filha está sentada mesmo do outro lado do corredor.",
        "keywords": [
          "daughter",
          "across",
          "aisle"
        ]
      },
      {
        "prompt": "How should I phrase my questions for this exercise?",
        "answer": "Short questions would make it easier for me to translate accurately.",
        "translation": "Perguntas curtas ajudavam-me a traduzir com precisão.",
        "keywords": [
          "short",
          "questions",
          "accurately"
        ]
      }
    ],
    "words": [
      {
        "en": "interpreter",
        "pt": "intérprete"
      },
      {
        "en": "window seat",
        "pt": "lugar à janela"
      },
      {
        "en": "across the aisle",
        "pt": "do outro lado do corredor"
      },
      {
        "en": "speak for herself",
        "pt": "falar por si própria"
      },
      {
        "en": "phrase a question",
        "pt": "formular uma pergunta"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "advanced",
    "title": "A missing person in a drill",
    "context": "Compara uma lista de presenças com informação posterior num simulacro.",
    "role": "Exercise coordinator",
    "passage": "The attendance sheet has twelve names, but only eleven people were counted in the meeting room. A colleague thinks Sam left early for an appointment. No one has confirmed that yet. The person who signed in last was Lee, and Lee is definitely in the room.",
    "questions": [
      {
        "prompt": "How many people were counted?",
        "answer": "Eleven",
        "choices": [
          "Eleven",
          "Twelve",
          "Ten"
        ],
        "detail": "A lista contém doze nomes, mas a contagem foi de onze pessoas."
      },
      {
        "prompt": "Which detail is still unconfirmed?",
        "answer": "Whether Sam left early",
        "choices": [
          "Whether Sam left early",
          "Whether Lee is present",
          "How many names are listed"
        ],
        "detail": "“Thinks” assinala uma hipótese sobre Sam."
      }
    ],
    "turns": [
      {
        "prompt": "What does the sheet tell us?",
        "answer": "Twelve people signed in for the exercise.",
        "translation": "Doze pessoas registaram a presença no exercício.",
        "keywords": [
          "twelve",
          "people",
          "signed"
        ]
      },
      {
        "prompt": "Does that match the headcount?",
        "answer": "No, the headcount is one lower than the number on the list.",
        "translation": "Não, a contagem é inferior em uma pessoa ao número da lista.",
        "keywords": [
          "headcount",
          "lower",
          "list"
        ]
      },
      {
        "prompt": "What have you heard about Sam?",
        "answer": "A colleague thinks Sam may have left for an appointment.",
        "translation": "Um colega acha que Sam pode ter saído para um compromisso.",
        "keywords": [
          "colleague",
          "left",
          "appointment"
        ]
      },
      {
        "prompt": "Is Lee the person who is missing?",
        "answer": "No, Lee is present and was the last person to sign in.",
        "translation": "Não, Lee está presente e foi a última pessoa a registar a entrada.",
        "keywords": [
          "present",
          "last",
          "sign"
        ]
      }
    ],
    "words": [
      {
        "en": "attendance sheet",
        "pt": "folha de presenças"
      },
      {
        "en": "headcount",
        "pt": "contagem de pessoas"
      },
      {
        "en": "leave early",
        "pt": "sair mais cedo"
      },
      {
        "en": "unconfirmed",
        "pt": "por confirmar"
      },
      {
        "en": "drill",
        "pt": "simulacro"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "intermediate",
    "title": "A damaged bag after landing",
    "context": "Descreve danos e a cronologia da descoberta num cenário simulado.",
    "role": "Baggage officer",
    "passage": "The case arrived on the belt with one wheel missing and a crack near the handle. The passenger has a picture taken at check-in showing all four wheels. The handle is out of shot, so the picture tells us nothing about the crack.",
    "questions": [
      {
        "prompt": "What is missing from the case?",
        "answer": "A wheel",
        "choices": [
          "A wheel",
          "The handle",
          "A label"
        ],
        "detail": "A mala chegou sem uma das rodas."
      },
      {
        "prompt": "What can the picture establish?",
        "answer": "All four wheels were present",
        "choices": [
          "All four wheels were present",
          "The handle was broken",
          "The crack was already there"
        ],
        "detail": "A fotografia mostra as quatro rodas, mas o puxador ficou fora da imagem."
      }
    ],
    "turns": [
      {
        "prompt": "When did you notice the damage?",
        "answer": "I noticed it as soon as the case appeared on the belt.",
        "translation": "Reparei assim que a mala apareceu no tapete.",
        "keywords": [
          "noticed",
          "case",
          "belt"
        ]
      },
      {
        "prompt": "Can you describe the damage?",
        "answer": "One wheel is missing and there is a crack near the handle.",
        "translation": "Falta uma roda e há uma fissura perto do puxador.",
        "keywords": [
          "wheel",
          "crack",
          "handle"
        ]
      },
      {
        "prompt": "Do you have a photograph from earlier?",
        "answer": "Yes, this photograph was taken at the check-in desk.",
        "translation": "Sim, esta fotografia foi tirada no balcão de check-in.",
        "keywords": [
          "photograph",
          "taken",
          "desk"
        ]
      },
      {
        "prompt": "Does it show the handle clearly?",
        "answer": "No, the handle is just outside the picture.",
        "translation": "Não, o puxador fica mesmo fora da fotografia.",
        "keywords": [
          "handle",
          "outside",
          "picture"
        ]
      }
    ],
    "words": [
      {
        "en": "baggage belt",
        "pt": "tapete de bagagens"
      },
      {
        "en": "wheel",
        "pt": "roda"
      },
      {
        "en": "crack",
        "pt": "fissura"
      },
      {
        "en": "handle",
        "pt": "puxador"
      },
      {
        "en": "out of shot",
        "pt": "fora da imagem"
      }
    ]
  },
  {
    "category": "emergency",
    "level": "advanced",
    "title": "Correcting an incident report",
    "context": "Corrige uma afirmação demasiado categórica num relatório fictício.",
    "role": "Report reviewer",
    "passage": "The draft says the alarm continued for five minutes. Looking at my notes, I actually wrote that five minutes passed before somebody mentioned it to me. I didn’t hear it myself. We need to distinguish the delay in reporting from the duration of the sound.",
    "questions": [
      {
        "prompt": "What does the five-minute interval refer to?",
        "answer": "A reporting delay",
        "choices": [
          "A reporting delay",
          "The duration of the alarm",
          "The length of the meeting"
        ],
        "detail": "O intervalo refere-se à comunicação do facto."
      },
      {
        "prompt": "Who heard the alarm according to the reviewer?",
        "answer": "The reviewer did not hear it",
        "choices": [
          "The reviewer did not hear it",
          "The reviewer heard it twice",
          "Only the reviewer heard it"
        ],
        "detail": "“I didn’t hear it myself” exclui o testemunho auditivo direto do revisor."
      }
    ],
    "turns": [
      {
        "prompt": "Which sentence needs revising?",
        "answer": "The sentence about the duration of the alarm needs revising.",
        "translation": "A frase sobre a duração do alarme precisa de revisão.",
        "keywords": [
          "sentence",
          "duration",
          "alarm"
        ]
      },
      {
        "prompt": "What did the notes actually say?",
        "answer": "They mentioned a delay before the event was reported.",
        "translation": "Referiam um atraso até o acontecimento ser comunicado.",
        "keywords": [
          "delay",
          "event",
          "reported"
        ]
      },
      {
        "prompt": "Can you confirm how long the alarm lasted?",
        "answer": "No, the available information does not establish its duration.",
        "translation": "Não, a informação disponível não estabelece a duração.",
        "keywords": [
          "available",
          "establish",
          "duration"
        ]
      },
      {
        "prompt": "How would you describe the source?",
        "answer": "The information came from a colleague who reported the event later.",
        "translation": "A informação veio de um colega que relatou o acontecimento mais tarde.",
        "keywords": [
          "information",
          "colleague",
          "later"
        ]
      }
    ],
    "words": [
      {
        "en": "draft",
        "pt": "rascunho"
      },
      {
        "en": "duration",
        "pt": "duração"
      },
      {
        "en": "reporting delay",
        "pt": "atraso na comunicação"
      },
      {
        "en": "first-hand",
        "pt": "em primeira mão"
      },
      {
        "en": "revise a statement",
        "pt": "rever uma declaração"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "basic",
    "title": "No booking under my name",
    "context": "Descobre porque é que a receção não encontra a reserva.",
    "role": "Receptionist",
    "passage": "I’ve checked your surname twice and there’s nothing under it. We do have a group booking from a flight school in Bristol, though. It includes a single room for three nights from today. Could your school have used its own name?",
    "questions": [
      {
        "prompt": "What has the receptionist found?",
        "answer": "A group reservation",
        "choices": [
          "A group reservation",
          "Two bookings in your name",
          "A cancelled booking"
        ],
        "detail": "A reserva está possivelmente em nome da escola."
      },
      {
        "prompt": "How long is the room booked for?",
        "answer": "Three nights",
        "choices": [
          "Three nights",
          "Two nights",
          "One night"
        ],
        "detail": "“Twice” refere-se à pesquisa do apelido."
      }
    ],
    "turns": [
      {
        "prompt": "Who arranged your accommodation?",
        "answer": "The school booked the room on my behalf.",
        "translation": "A escola reservou o quarto em meu nome.",
        "keywords": [
          "school",
          "booked",
          "behalf"
        ]
      },
      {
        "prompt": "Which city is the school based in?",
        "answer": "The main office is in Bristol.",
        "translation": "A sede fica em Bristol.",
        "keywords": [
          "main",
          "office",
          "Bristol"
        ]
      },
      {
        "prompt": "How long are you staying?",
        "answer": "I am staying for three nights from today.",
        "translation": "Fico três noites a contar de hoje.",
        "keywords": [
          "three",
          "nights",
          "today"
        ]
      },
      {
        "prompt": "Could I see the email from your school?",
        "answer": "Certainly. The group reference is at the top.",
        "translation": "Claro. A referência do grupo está no topo.",
        "keywords": [
          "group",
          "reference",
          "top"
        ]
      }
    ],
    "words": [
      {
        "en": "surname",
        "pt": "apelido"
      },
      {
        "en": "under my name",
        "pt": "em meu nome"
      },
      {
        "en": "group booking",
        "pt": "reserva de grupo"
      },
      {
        "en": "on my behalf",
        "pt": "em meu nome"
      },
      {
        "en": "at the top",
        "pt": "no topo"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "intermediate",
    "title": "An unexpected deposit",
    "context": "Esclarece os valores apresentados pela receção de um hotel fictício.",
    "role": "Receptionist",
    "passage": "Your company has paid for the room and breakfast. We’d usually ask for a fifty-pound deposit, but the group rate brings that down to thirty. The figure on the screen includes the deposit and yesterday’s twelve-pound dinner. You’ll get an itemised receipt.",
    "questions": [
      {
        "prompt": "How much is the group deposit?",
        "answer": "£30",
        "choices": [
          "£30",
          "£50",
          "£12"
        ],
        "detail": "O depósito normal foi reduzido para trinta libras."
      },
      {
        "prompt": "Which meal was already paid for by the company?",
        "answer": "Breakfast",
        "choices": [
          "Breakfast",
          "Dinner",
          "Lunch"
        ],
        "detail": "A empresa pagou o quarto e o pequeno-almoço."
      }
    ],
    "turns": [
      {
        "prompt": "What would you like me to clarify?",
        "answer": "Could you explain the amount shown on the screen?",
        "translation": "Pode explicar o montante que aparece no ecrã?",
        "keywords": [
          "explain",
          "amount",
          "screen"
        ]
      },
      {
        "prompt": "Did your company mention the deposit?",
        "answer": "They mentioned a deposit but did not specify the amount.",
        "translation": "Falaram num depósito, mas não indicaram o montante.",
        "keywords": [
          "mentioned",
          "deposit",
          "amount"
        ]
      },
      {
        "prompt": "Did you have dinner here yesterday?",
        "answer": "Yes, I had dinner in the hotel restaurant.",
        "translation": "Sim, jantei ontem no restaurante do hotel.",
        "keywords": [
          "dinner",
          "hotel",
          "restaurant"
        ]
      },
      {
        "prompt": "Would a receipt be useful?",
        "answer": "Yes, could you list the meal and the deposit separately?",
        "translation": "Sim, pode discriminar a refeição e o depósito separadamente?",
        "keywords": [
          "meal",
          "deposit",
          "separately"
        ]
      }
    ],
    "words": [
      {
        "en": "deposit",
        "pt": "caução"
      },
      {
        "en": "group rate",
        "pt": "tarifa de grupo"
      },
      {
        "en": "bring down",
        "pt": "reduzir"
      },
      {
        "en": "itemised receipt",
        "pt": "recibo discriminado"
      },
      {
        "en": "separately",
        "pt": "separadamente"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "basic",
    "title": "Locked out of the room",
    "context": "Descreve um problema com o cartão do quarto.",
    "role": "Night receptionist",
    "passage": "There are two cards in your welcome pack. The grey one opens the side entrance after ten. The white one is for your room. You said the white card worked earlier, so I’ll check whether it needs replacing.",
    "questions": [
      {
        "prompt": "Which card is for the room?",
        "answer": "The white one",
        "choices": [
          "The white one",
          "The grey one",
          "Both cards"
        ],
        "detail": "O cartão branco dá acesso ao quarto."
      },
      {
        "prompt": "What did the guest report?",
        "answer": "The card worked earlier",
        "choices": [
          "The card worked earlier",
          "Both cards were lost",
          "The side door was broken"
        ],
        "detail": "“Worked earlier” significa que funcionou anteriormente."
      }
    ],
    "turns": [
      {
        "prompt": "What happens when you try the card?",
        "answer": "The light turns red and the door stays locked.",
        "translation": "A luz fica vermelha e a porta continua trancada.",
        "keywords": [
          "light",
          "red",
          "locked"
        ]
      },
      {
        "prompt": "Which card have you been using?",
        "answer": "I have been using the white card.",
        "translation": "Tenho usado o cartão branco.",
        "keywords": [
          "using",
          "white",
          "card"
        ]
      },
      {
        "prompt": "When did it last work?",
        "answer": "It worked when I came back from breakfast.",
        "translation": "Funcionou quando voltei do pequeno-almoço.",
        "keywords": [
          "worked",
          "back",
          "breakfast"
        ]
      },
      {
        "prompt": "Would you mind waiting here for a moment?",
        "answer": "Of course. Thank you for looking into it.",
        "translation": "Claro. Obrigado por verificar o que se passa.",
        "keywords": [
          "course",
          "thank",
          "looking"
        ]
      }
    ],
    "words": [
      {
        "en": "locked out",
        "pt": "sem conseguir entrar"
      },
      {
        "en": "welcome pack",
        "pt": "conjunto de boas-vindas"
      },
      {
        "en": "side entrance",
        "pt": "entrada lateral"
      },
      {
        "en": "replace",
        "pt": "substituir"
      },
      {
        "en": "stay locked",
        "pt": "continuar trancado"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "intermediate",
    "title": "An early wake-up call",
    "context": "Distingue a hora do despertador da hora do transporte.",
    "role": "Night receptionist",
    "passage": "I’ve got you down for a wake-up call at five fifteen and a taxi at five fifty. Hang on, I’ve just seen your note asking for the call ten minutes earlier. I’ll change the call to five oh five and leave the taxi as it is.",
    "questions": [
      {
        "prompt": "When is the revised wake-up call?",
        "answer": "5:05",
        "choices": [
          "5:05",
          "5:15",
          "5:50"
        ],
        "detail": "A chamada foi antecipada dez minutos."
      },
      {
        "prompt": "What remains unchanged?",
        "answer": "The taxi time",
        "choices": [
          "The taxi time",
          "The wake-up time",
          "Both times"
        ],
        "detail": "“Leave the taxi as it is” mantém a hora do táxi."
      }
    ],
    "turns": [
      {
        "prompt": "Could you confirm the time you want us to ring?",
        "answer": "Please ring me at five past five tomorrow morning.",
        "translation": "Ligue-me às cinco e cinco amanhã de manhã, por favor.",
        "keywords": [
          "ring",
          "five",
          "morning"
        ]
      },
      {
        "prompt": "Do you still need the taxi at five fifty?",
        "answer": "Yes, please keep the original taxi booking.",
        "translation": "Sim, mantenha a reserva inicial do táxi, por favor.",
        "keywords": [
          "keep",
          "original",
          "taxi"
        ]
      },
      {
        "prompt": "Will you need help with your bags?",
        "answer": "No, I am travelling with hand luggage only.",
        "translation": "Não, viajo apenas com bagagem de mão.",
        "keywords": [
          "travelling",
          "hand",
          "luggage"
        ]
      },
      {
        "prompt": "Where would you like to wait?",
        "answer": "I will wait for the driver in the lobby.",
        "translation": "Vou esperar pelo motorista no átrio.",
        "keywords": [
          "wait",
          "driver",
          "lobby"
        ]
      }
    ],
    "words": [
      {
        "en": "wake-up call",
        "pt": "chamada de despertar"
      },
      {
        "en": "hang on",
        "pt": "espere um momento"
      },
      {
        "en": "ring me",
        "pt": "ligue-me"
      },
      {
        "en": "hand luggage",
        "pt": "bagagem de mão"
      },
      {
        "en": "lobby",
        "pt": "átrio"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "advanced",
    "title": "A room change halfway through",
    "context": "Negocia condições para uma estadia longa com mudança de quarto.",
    "role": "Reservations manager",
    "passage": "We can offer the courtyard room for the first four nights. After that it’s reserved for a wedding party. You could move to a room facing the street for the remaining six nights, or stay in the smaller garden room for all ten nights at the same rate.",
    "questions": [
      {
        "prompt": "How long is the whole stay?",
        "answer": "Ten nights",
        "choices": [
          "Ten nights",
          "Six nights",
          "Four nights"
        ],
        "detail": "São quatro noites mais seis, ou dez no mesmo quarto."
      },
      {
        "prompt": "Which option avoids moving?",
        "answer": "The garden room",
        "choices": [
          "The garden room",
          "The courtyard room",
          "The street-facing room"
        ],
        "detail": "Só o quarto virado para o jardim está disponível durante toda a estadia."
      }
    ],
    "turns": [
      {
        "prompt": "What matters most to you during your stay?",
        "answer": "I would prefer to avoid changing rooms during the course.",
        "translation": "Preferia evitar mudar de quarto durante o curso.",
        "keywords": [
          "avoid",
          "changing",
          "course"
        ]
      },
      {
        "prompt": "Would a smaller room suit you?",
        "answer": "It would, provided there is enough space for a desk.",
        "translation": "Sim, desde que haja espaço suficiente para uma secretária.",
        "keywords": [
          "provided",
          "space",
          "desk"
        ]
      },
      {
        "prompt": "Are you concerned about traffic noise?",
        "answer": "Yes, I need somewhere quiet to study in the evenings.",
        "translation": "Sim, preciso de um sítio sossegado para estudar à noite.",
        "keywords": [
          "quiet",
          "study",
          "evenings"
        ]
      },
      {
        "prompt": "Shall I reserve the garden room for you?",
        "answer": "Yes, please confirm the same rate for all ten nights.",
        "translation": "Sim, confirme a mesma tarifa para as dez noites, por favor.",
        "keywords": [
          "confirm",
          "rate",
          "ten"
        ]
      }
    ],
    "words": [
      {
        "en": "courtyard",
        "pt": "pátio interior"
      },
      {
        "en": "wedding party",
        "pt": "grupo de convidados de casamento"
      },
      {
        "en": "street-facing",
        "pt": "virado para a rua"
      },
      {
        "en": "provided",
        "pt": "desde que"
      },
      {
        "en": "remaining nights",
        "pt": "noites restantes"
      }
    ]
  },
  {
    "category": "hotel",
    "level": "intermediate",
    "title": "A parcel delivered to reception",
    "context": "Localiza uma encomenda recebida durante a tua ausência.",
    "role": "Hotel porter",
    "passage": "Two parcels arrived for your group this afternoon. The large box is addressed to your instructor. The smaller envelope has your initials on it and was signed for by the duty manager. It’s in the office behind reception, along with the delivery note.",
    "questions": [
      {
        "prompt": "Which item appears to be yours?",
        "answer": "The smaller envelope",
        "choices": [
          "The smaller envelope",
          "The large box",
          "The delivery note alone"
        ],
        "detail": "O envelope tem as tuas iniciais."
      },
      {
        "prompt": "Who accepted the delivery?",
        "answer": "The duty manager",
        "choices": [
          "The duty manager",
          "The instructor",
          "A driver staying at the hotel"
        ],
        "detail": "“Signed for” significa que assinou a receção."
      }
    ],
    "turns": [
      {
        "prompt": "Were you expecting a delivery?",
        "answer": "Yes, I ordered a replacement charging cable yesterday.",
        "translation": "Sim, ontem encomendei um cabo de carregamento de substituição.",
        "keywords": [
          "ordered",
          "charging",
          "cable"
        ]
      },
      {
        "prompt": "Could you describe the packaging?",
        "answer": "It should be a small padded envelope.",
        "translation": "Deve ser um envelope almofadado pequeno.",
        "keywords": [
          "small",
          "padded",
          "envelope"
        ]
      },
      {
        "prompt": "Have you got the order confirmation?",
        "answer": "Yes, the reference number is in this email.",
        "translation": "Sim, o número de referência está neste email.",
        "keywords": [
          "reference",
          "number",
          "email"
        ]
      },
      {
        "prompt": "Would you like the delivery note as well?",
        "answer": "Yes, I need it for my records.",
        "translation": "Sim, preciso dela para os meus registos.",
        "keywords": [
          "need",
          "my",
          "records"
        ]
      }
    ],
    "words": [
      {
        "en": "parcel",
        "pt": "encomenda"
      },
      {
        "en": "padded envelope",
        "pt": "envelope almofadado"
      },
      {
        "en": "sign for",
        "pt": "assinar a receção de"
      },
      {
        "en": "duty manager",
        "pt": "responsável de turno"
      },
      {
        "en": "delivery note",
        "pt": "guia de remessa"
      }
    ]
  },
  {
    "category": "daily",
    "level": "basic",
    "title": "A platform change",
    "context": "Interpreta um aviso fictício numa estação inglesa.",
    "role": "Station assistant",
    "passage": "The ten twenty to Reading will now leave from platform six, not platform three. The train currently standing at platform six is the delayed service to Bath. Please listen for the next announcement about the Reading train.",
    "questions": [
      {
        "prompt": "Which platform is now listed for Reading?",
        "answer": "Six",
        "choices": [
          "Six",
          "Three",
          "Ten"
        ],
        "detail": "A plataforma mudou da três para a seis."
      },
      {
        "prompt": "Where is the train already there going?",
        "answer": "Bath",
        "choices": [
          "Bath",
          "Reading",
          "Bristol"
        ],
        "detail": "O comboio que está na plataforma segue para Bath."
      }
    ],
    "turns": [
      {
        "prompt": "Where are you trying to get to?",
        "answer": "I am travelling to Reading this morning.",
        "translation": "Vou para Reading esta manhã.",
        "keywords": [
          "travelling",
          "Reading",
          "morning"
        ]
      },
      {
        "prompt": "Which service is on your ticket?",
        "answer": "My ticket is for the ten twenty service.",
        "translation": "O meu bilhete é para o serviço das dez e vinte.",
        "keywords": [
          "ticket",
          "ten",
          "twenty"
        ]
      },
      {
        "prompt": "Did you hear the platform change?",
        "answer": "Yes, it has changed from three to six.",
        "translation": "Sim, mudou da três para a seis.",
        "keywords": [
          "changed",
          "three",
          "six"
        ]
      },
      {
        "prompt": "What would you like to check?",
        "answer": "Is this the train to Bath or the one to Reading?",
        "translation": "Este comboio vai para Bath ou para Reading?",
        "keywords": [
          "train",
          "Bath",
          "Reading"
        ]
      }
    ],
    "words": [
      {
        "en": "platform change",
        "pt": "mudança de plataforma"
      },
      {
        "en": "currently",
        "pt": "de momento"
      },
      {
        "en": "delayed service",
        "pt": "serviço atrasado"
      },
      {
        "en": "announcement",
        "pt": "aviso pelo altifalante"
      },
      {
        "en": "listen for",
        "pt": "estar atento a"
      }
    ]
  },
  {
    "category": "daily",
    "level": "intermediate",
    "title": "A taxi at the wrong entrance",
    "context": "Combina um ponto de encontro ao telefone.",
    "role": "Taxi driver",
    "passage": "I’m outside the main entrance on Station Road. Your message says Station Street, which is on the other side of the building. I can drive round, but it’ll take about eight minutes because of the one-way system. There’s a clock above my entrance.",
    "questions": [
      {
        "prompt": "Where is the driver now?",
        "answer": "Station Road",
        "choices": [
          "Station Road",
          "Station Street",
          "At the hotel"
        ],
        "detail": "Os nomes das ruas são parecidos, mas o motorista está em Station Road."
      },
      {
        "prompt": "Why would driving round take time?",
        "answer": "The streets are one-way",
        "choices": [
          "The streets are one-way",
          "The clock is broken",
          "The taxi is full"
        ],
        "detail": "“One-way system” refere-se ao sentido único das ruas."
      }
    ],
    "turns": [
      {
        "prompt": "Can you see a clock above the door?",
        "answer": "No, I am beside a small coffee shop.",
        "translation": "Não, estou junto a um pequeno café.",
        "keywords": [
          "beside",
          "coffee",
          "shop"
        ]
      },
      {
        "prompt": "What does the street sign say?",
        "answer": "It says Station Street rather than Station Road.",
        "translation": "Diz Station Street em vez de Station Road.",
        "keywords": [
          "says",
          "Street",
          "Road"
        ]
      },
      {
        "prompt": "Would you like me to drive round?",
        "answer": "Could you wait there while I walk through the building?",
        "translation": "Pode esperar aí enquanto atravesso o edifício a pé?",
        "keywords": [
          "wait",
          "walk",
          "building"
        ]
      },
      {
        "prompt": "How will I recognise you?",
        "answer": "I am wearing a blue jacket and carrying a grey bag.",
        "translation": "Tenho um casaco azul e levo um saco cinzento.",
        "keywords": [
          "blue",
          "jacket",
          "grey"
        ]
      }
    ],
    "words": [
      {
        "en": "drive round",
        "pt": "dar a volta de carro"
      },
      {
        "en": "one-way system",
        "pt": "sistema de sentido único"
      },
      {
        "en": "street sign",
        "pt": "placa da rua"
      },
      {
        "en": "walk through",
        "pt": "atravessar a pé"
      },
      {
        "en": "recognise",
        "pt": "reconhecer"
      }
    ]
  },
  {
    "category": "daily",
    "level": "intermediate",
    "title": "At the self-service checkout",
    "context": "Pede ajuda para corrigir uma compra duplicada.",
    "role": "Shop assistant",
    "passage": "It looks as though the machine scanned your sandwich twice. The orange juice has a discount, which is why there’s a minus sign next to it. I’ll remove the extra sandwich. Your total should come down by three pounds, not by the price of the juice.",
    "questions": [
      {
        "prompt": "Which item was scanned twice?",
        "answer": "The sandwich",
        "choices": [
          "The sandwich",
          "The orange juice",
          "Both items"
        ],
        "detail": "A sandes foi registada duas vezes."
      },
      {
        "prompt": "What explains the minus sign?",
        "answer": "A discount",
        "choices": [
          "A discount",
          "A second sandwich",
          "An unpaid bill"
        ],
        "detail": "O sinal negativo representa o desconto no sumo."
      }
    ],
    "turns": [
      {
        "prompt": "What seems wrong with the total?",
        "answer": "I think I have been charged twice for one sandwich.",
        "translation": "Acho que me cobraram duas vezes uma sandes.",
        "keywords": [
          "charged",
          "twice",
          "sandwich"
        ]
      },
      {
        "prompt": "Did you buy two drinks as well?",
        "answer": "No, I bought just one bottle of juice.",
        "translation": "Não, só comprei uma garrafa de sumo.",
        "keywords": [
          "one",
          "bottle",
          "juice"
        ]
      },
      {
        "prompt": "Would you like me to check the discount?",
        "answer": "Yes, please check that the discount still applies.",
        "translation": "Sim, confirme se o desconto continua a aplicar-se, por favor.",
        "keywords": [
          "check",
          "discount",
          "applies"
        ]
      },
      {
        "prompt": "Does the total look right now?",
        "answer": "Yes, the total is three pounds lower now.",
        "translation": "Sim, o total está agora três libras mais baixo.",
        "keywords": [
          "total",
          "three",
          "lower"
        ]
      }
    ],
    "words": [
      {
        "en": "self-service checkout",
        "pt": "caixa automática"
      },
      {
        "en": "scan",
        "pt": "ler o código de barras"
      },
      {
        "en": "minus sign",
        "pt": "sinal de menos"
      },
      {
        "en": "charged twice",
        "pt": "cobrado duas vezes"
      },
      {
        "en": "discount",
        "pt": "desconto"
      }
    ]
  },
  {
    "category": "daily",
    "level": "advanced",
    "title": "Reporting a fault in a rented flat",
    "context": "Explica uma avaria ao senhorio e combina uma visita.",
    "role": "Letting agent",
    "passage": "The landlord can send someone on Wednesday between eight and noon. If you need a specific time, the earliest fixed appointment is Friday at half past four. We’ve noted that the hot water works in the kitchen but not in the bathroom. Is that still accurate?",
    "questions": [
      {
        "prompt": "Which option has an exact time?",
        "answer": "Friday at 4:30",
        "choices": [
          "Friday at 4:30",
          "Wednesday at 8:00",
          "Wednesday at noon"
        ],
        "detail": "Quarta-feira tem uma janela de quatro horas, sem hora marcada."
      },
      {
        "prompt": "Where is hot water available?",
        "answer": "Only in the kitchen",
        "choices": [
          "Only in the kitchen",
          "Only in the bathroom",
          "In neither room"
        ],
        "detail": "A água quente funciona na cozinha."
      }
    ],
    "turns": [
      {
        "prompt": "Has anything changed since your last call?",
        "answer": "The bathroom tap still runs cold, even after several minutes.",
        "translation": "A água da torneira da casa de banho continua fria, mesmo após vários minutos.",
        "keywords": [
          "bathroom",
          "tap",
          "cold"
        ]
      },
      {
        "prompt": "Would Wednesday morning be convenient?",
        "answer": "I have training until lunchtime on Wednesday.",
        "translation": "Tenho formação até à hora de almoço na quarta-feira.",
        "keywords": [
          "training",
          "lunchtime",
          "Wednesday"
        ]
      },
      {
        "prompt": "Can you make the Friday appointment?",
        "answer": "Yes, I can be at the flat by four o’clock.",
        "translation": "Sim, consigo estar no apartamento até às quatro.",
        "keywords": [
          "flat",
          "four",
          "by"
        ]
      },
      {
        "prompt": "Would you like written confirmation?",
        "answer": "Please confirm the appointment and the name of the contractor.",
        "translation": "Confirme a marcação e o nome do prestador de serviços, por favor.",
        "keywords": [
          "confirm",
          "appointment",
          "contractor"
        ]
      }
    ],
    "words": [
      {
        "en": "landlord",
        "pt": "senhorio"
      },
      {
        "en": "letting agent",
        "pt": "agente de arrendamento"
      },
      {
        "en": "tap",
        "pt": "torneira"
      },
      {
        "en": "fixed appointment",
        "pt": "marcação com hora definida"
      },
      {
        "en": "contractor",
        "pt": "prestador de serviços"
      }
    ]
  },
  {
    "category": "daily",
    "level": "basic",
    "title": "Collecting a takeaway",
    "context": "Confirma o nome e os extras de uma encomenda de comida.",
    "role": "Counter staff",
    "passage": "I’ve got two orders for Alex. One is a chicken wrap with chips and the other is a vegetable curry with rice. The wrap is ready now. The curry will take another five minutes. Both orders were paid for online.",
    "questions": [
      {
        "prompt": "Which order is ready?",
        "answer": "The chicken wrap",
        "choices": [
          "The chicken wrap",
          "The vegetable curry",
          "Both meals"
        ],
        "detail": "Apenas o wrap está pronto."
      },
      {
        "prompt": "What do the two orders have in common?",
        "answer": "Both were paid for online",
        "choices": [
          "Both were paid for online",
          "Both include rice",
          "Both include chips"
        ],
        "detail": "As duas encomendas já estão pagas."
      }
    ],
    "turns": [
      {
        "prompt": "What name was the order under?",
        "answer": "The order was under the name Alex.",
        "translation": "A encomenda estava em nome de Alex.",
        "keywords": [
          "order",
          "name",
          "Alex"
        ]
      },
      {
        "prompt": "Which meal did you order?",
        "answer": "I ordered the vegetable curry with rice.",
        "translation": "Pedi o caril de legumes com arroz.",
        "keywords": [
          "vegetable",
          "curry",
          "rice"
        ]
      },
      {
        "prompt": "Are you happy to wait five minutes?",
        "answer": "Yes, I can wait by the window.",
        "translation": "Sim, posso esperar junto à janela.",
        "keywords": [
          "wait",
          "by",
          "window"
        ]
      },
      {
        "prompt": "Do you need a bag for that?",
        "answer": "Yes, a paper bag would be great.",
        "translation": "Sim, um saco de papel seria ótimo.",
        "keywords": [
          "paper",
          "bag",
          "great"
        ]
      }
    ],
    "words": [
      {
        "en": "takeaway",
        "pt": "refeição para levar"
      },
      {
        "en": "wrap",
        "pt": "tortilha recheada"
      },
      {
        "en": "chips",
        "pt": "batatas fritas"
      },
      {
        "en": "another five minutes",
        "pt": "mais cinco minutos"
      },
      {
        "en": "paper bag",
        "pt": "saco de papel"
      }
    ]
  },
  {
    "category": "daily",
    "level": "intermediate",
    "title": "Booking a haircut",
    "context": "Interpreta horários e preços numa marcação telefónica.",
    "role": "Barber",
    "passage": "We’re fully booked this Saturday, but we’ve just had a cancellation for Friday at quarter past five. A dry cut is eighteen pounds. A wash and cut is twenty-four. If you want the wash as well, we’ll need you here fifteen minutes earlier.",
    "questions": [
      {
        "prompt": "When is the new opening?",
        "answer": "Friday at 5:15",
        "choices": [
          "Friday at 5:15",
          "Saturday at 5:15",
          "Friday at 5:45"
        ],
        "detail": "Uma desistência libertou uma vaga na sexta-feira."
      },
      {
        "prompt": "When should you arrive for a wash and cut?",
        "answer": "5:00",
        "choices": [
          "5:00",
          "5:15",
          "5:30"
        ],
        "detail": "É preciso chegar quinze minutos antes das cinco e um quarto."
      }
    ],
    "turns": [
      {
        "prompt": "Are you after a cut or just a tidy-up?",
        "answer": "I would like a trim around the sides.",
        "translation": "Queria aparar o cabelo dos lados.",
        "keywords": [
          "trim",
          "around",
          "sides"
        ]
      },
      {
        "prompt": "Would you like a wash as well?",
        "answer": "Yes, I would like the wash and cut.",
        "translation": "Sim, queria lavagem e corte.",
        "keywords": [
          "like",
          "wash",
          "cut"
        ]
      },
      {
        "prompt": "Can you get here a little earlier?",
        "answer": "Yes, I can arrive at five on Friday.",
        "translation": "Sim, posso chegar às cinco na sexta-feira.",
        "keywords": [
          "arrive",
          "five",
          "Friday"
        ]
      },
      {
        "prompt": "Do you want me to book you in?",
        "answer": "Yes, please put me down for that appointment.",
        "translation": "Sim, reserve-me essa vaga, por favor.",
        "keywords": [
          "put",
          "down",
          "appointment"
        ]
      }
    ],
    "words": [
      {
        "en": "fully booked",
        "pt": "sem vagas"
      },
      {
        "en": "cancellation",
        "pt": "cancelamento"
      },
      {
        "en": "dry cut",
        "pt": "corte a seco"
      },
      {
        "en": "trim",
        "pt": "aparar"
      },
      {
        "en": "book someone in",
        "pt": "marcar uma hora para alguém"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "basic",
    "title": "Lunch with a colleague",
    "context": "Distingue um convite informal de um compromisso já combinado.",
    "role": "Colleague",
    "passage": "A few of us usually grab lunch at the café opposite the school. Today we’re taking sandwiches to the park because the sun’s out. We’re leaving at ten to one, but you can meet us there later if you’re still in class.",
    "questions": [
      {
        "prompt": "Where will the group eat today?",
        "answer": "In the park",
        "choices": [
          "In the park",
          "Inside the café",
          "In class"
        ],
        "detail": "O café é o lugar habitual, mas hoje vão ao parque."
      },
      {
        "prompt": "What time are they leaving?",
        "answer": "12:50",
        "choices": [
          "12:50",
          "1:10",
          "1:50"
        ],
        "detail": "“Ten to one” significa dez minutos para a uma."
      }
    ],
    "turns": [
      {
        "prompt": "Have you got plans for lunch?",
        "answer": "Nothing definite. I would love to join you.",
        "translation": "Nada de concreto. Adorava juntar-me a vocês.",
        "keywords": [
          "nothing",
          "love",
          "join"
        ]
      },
      {
        "prompt": "Have you brought anything to eat?",
        "answer": "I brought a sandwich and some fruit.",
        "translation": "Trouxe uma sandes e fruta.",
        "keywords": [
          "brought",
          "sandwich",
          "fruit"
        ]
      },
      {
        "prompt": "Will you be free by ten to one?",
        "answer": "My class finishes at one, so I might be late.",
        "translation": "A minha aula acaba à uma, por isso talvez me atrase.",
        "keywords": [
          "class",
          "finishes",
          "late"
        ]
      },
      {
        "prompt": "Do you know where the park is?",
        "answer": "Yes, I will meet you by the main gate.",
        "translation": "Sim, encontramo-nos junto ao portão principal.",
        "keywords": [
          "meet",
          "main",
          "gate"
        ]
      }
    ],
    "words": [
      {
        "en": "opposite",
        "pt": "em frente a"
      },
      {
        "en": "the sun’s out",
        "pt": "está sol"
      },
      {
        "en": "ten to one",
        "pt": "uma menos dez"
      },
      {
        "en": "nothing definite",
        "pt": "nada de concreto"
      },
      {
        "en": "main gate",
        "pt": "portão principal"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "intermediate",
    "title": "When a colleague says “I’m easy”",
    "context": "Interpreta uma expressão informal ao combinar um jantar.",
    "role": "Colleague",
    "passage": "I’m easy about where we eat. The Italian place is a bit pricey, mind you. The café round the corner does a decent curry, and it’s much closer to the station. Either way, I need to catch the last train, so I can’t stay late.",
    "questions": [
      {
        "prompt": "What does the speaker mean by “I’m easy”?",
        "answer": "Either place is fine",
        "choices": [
          "Either place is fine",
          "I refuse to eat out",
          "I want Italian food only"
        ],
        "detail": "Neste contexto significa que qualquer uma das opções serve."
      },
      {
        "prompt": "Why must the speaker leave early?",
        "answer": "To catch a train",
        "choices": [
          "To catch a train",
          "To finish work",
          "To meet the chef"
        ],
        "detail": "Precisa de apanhar o último comboio."
      }
    ],
    "turns": [
      {
        "prompt": "Which place would you go for?",
        "answer": "I would go for the café near the station.",
        "translation": "Escolheria o café perto da estação.",
        "keywords": [
          "café",
          "near",
          "station"
        ]
      },
      {
        "prompt": "Is it the price that appeals to you?",
        "answer": "The price helps, but the location matters more.",
        "translation": "O preço ajuda, mas a localização é mais importante.",
        "keywords": [
          "price",
          "location",
          "matters"
        ]
      },
      {
        "prompt": "Do you mind eating a bit earlier?",
        "answer": "Not at all. Shall we say half past six?",
        "translation": "De maneira nenhuma. Combinamos às seis e meia?",
        "keywords": [
          "shall",
          "half",
          "six"
        ]
      },
      {
        "prompt": "Could you let the others know?",
        "answer": "Sure, I will send a message to the group.",
        "translation": "Claro, vou enviar uma mensagem ao grupo.",
        "keywords": [
          "send",
          "message",
          "group"
        ]
      }
    ],
    "words": [
      {
        "en": "I’m easy",
        "pt": "por mim tanto faz"
      },
      {
        "en": "pricey",
        "pt": "caro"
      },
      {
        "en": "mind you",
        "pt": "bem entendido / atenção"
      },
      {
        "en": "round the corner",
        "pt": "ao virar da esquina"
      },
      {
        "en": "go for",
        "pt": "escolher"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "advanced",
    "title": "Reading between the lines",
    "context": "Interpreta uma sugestão indireta num grupo de estudo.",
    "role": "Study partner",
    "passage": "Your presentation is certainly thorough. I wonder, though, whether some of the detail might be better in a handout. We’ve only got a quarter of an hour, and it would be a shame if nobody had time to ask questions. The opening story really works.",
    "questions": [
      {
        "prompt": "What change is being suggested?",
        "answer": "Move some details into a handout",
        "choices": [
          "Move some details into a handout",
          "Remove all the examples",
          "Make the talk longer"
        ],
        "detail": "“I wonder whether” introduz uma sugestão delicada."
      },
      {
        "prompt": "What does the speaker like?",
        "answer": "The opening story",
        "choices": [
          "The opening story",
          "The lack of questions",
          "The short handout"
        ],
        "detail": "“Really works” elogia a história inicial."
      }
    ],
    "turns": [
      {
        "prompt": "How do you feel about shortening the talk?",
        "answer": "I can see why a shorter talk might work better.",
        "translation": "Percebo porque poderá resultar melhor uma apresentação mais curta.",
        "keywords": [
          "shorter",
          "talk",
          "better"
        ]
      },
      {
        "prompt": "Which part could go in the handout?",
        "answer": "I could move the detailed figures into a separate table.",
        "translation": "Podia passar os números detalhados para uma tabela separada.",
        "keywords": [
          "detailed",
          "separate",
          "table"
        ]
      },
      {
        "prompt": "Would you keep the opening story?",
        "answer": "Yes, it gives the audience a reason to listen.",
        "translation": "Sim, dá ao público um motivo para ouvir.",
        "keywords": [
          "audience",
          "reason",
          "listen"
        ]
      },
      {
        "prompt": "How much time will that free up?",
        "answer": "That should leave roughly five minutes for discussion.",
        "translation": "Isso deverá deixar cerca de cinco minutos para debate.",
        "keywords": [
          "roughly",
          "minutes",
          "discussion"
        ]
      }
    ],
    "words": [
      {
        "en": "thorough",
        "pt": "minucioso"
      },
      {
        "en": "handout",
        "pt": "folha de apoio"
      },
      {
        "en": "it would be a shame",
        "pt": "seria uma pena"
      },
      {
        "en": "free up time",
        "pt": "libertar tempo"
      },
      {
        "en": "roughly",
        "pt": "aproximadamente"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "intermediate",
    "title": "Turning down an invitation",
    "context": "Recusa um convite com simpatia e propõe outra data.",
    "role": "Friend",
    "passage": "We’re going out for a meal on Thursday after the course. I know you mentioned an early start on Friday, so don’t feel you have to come. If Thursday doesn’t work, I’ll be around on Sunday afternoon for a coffee.",
    "questions": [
      {
        "prompt": "What is planned for Thursday?",
        "answer": "A meal",
        "choices": [
          "A meal",
          "A morning flight",
          "An afternoon coffee"
        ],
        "detail": "O jantar está previsto para quinta-feira."
      },
      {
        "prompt": "What does the friend offer instead?",
        "answer": "Coffee on Sunday",
        "choices": [
          "Coffee on Sunday",
          "Lunch on Friday",
          "A different course"
        ],
        "detail": "Tomar café no domingo é a alternativa."
      }
    ],
    "turns": [
      {
        "prompt": "Can you make it on Thursday?",
        "answer": "Thanks for asking, but I have a very early start on Friday.",
        "translation": "Obrigado pelo convite, mas começo muito cedo na sexta-feira.",
        "keywords": [
          "thanks",
          "early",
          "Friday"
        ]
      },
      {
        "prompt": "Would Sunday suit you better?",
        "answer": "Sunday afternoon would be much easier for me.",
        "translation": "Domingo à tarde seria muito mais fácil para mim.",
        "keywords": [
          "Sunday",
          "afternoon",
          "easier"
        ]
      },
      {
        "prompt": "Where would you like to meet?",
        "answer": "How about the little café beside the library?",
        "translation": "Que tal o pequeno café junto à biblioteca?",
        "keywords": [
          "little",
          "beside",
          "library"
        ]
      },
      {
        "prompt": "Shall we say three o’clock?",
        "answer": "Three sounds perfect. I will see you there.",
        "translation": "Às três parece-me perfeito. Até lá.",
        "keywords": [
          "three",
          "sounds",
          "perfect"
        ]
      }
    ],
    "words": [
      {
        "en": "turn down an invitation",
        "pt": "recusar um convite"
      },
      {
        "en": "thanks for asking",
        "pt": "obrigado pelo convite"
      },
      {
        "en": "make it",
        "pt": "conseguir ir"
      },
      {
        "en": "be around",
        "pt": "estar por perto"
      },
      {
        "en": "how about",
        "pt": "que tal"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "advanced",
    "title": "A mix-up over “next Friday”",
    "context": "Esclarece datas sem atribuir culpas a um colega.",
    "role": "Course organiser",
    "passage": "When I said next Friday, I meant the Friday after this one, the nineteenth. I can see why you put the twelfth in your diary. Both dates were mentioned in the email, but the twelfth was the deadline for sending topics, not the date of the workshop.",
    "questions": [
      {
        "prompt": "When is the workshop?",
        "answer": "The 19th",
        "choices": [
          "The 19th",
          "The 12th",
          "The 20th"
        ],
        "detail": "O organizador especifica que a sessão é a 19."
      },
      {
        "prompt": "What is due on the 12th?",
        "answer": "The proposed topics",
        "choices": [
          "The proposed topics",
          "The workshop fee",
          "The final report"
        ],
        "detail": "O dia 12 é o prazo para enviar temas."
      }
    ],
    "turns": [
      {
        "prompt": "Which date had you written down?",
        "answer": "I had put the twelfth in my diary for the workshop.",
        "translation": "Tinha apontado o dia doze na agenda para a sessão.",
        "keywords": [
          "twelfth",
          "diary",
          "workshop"
        ]
      },
      {
        "prompt": "What made you choose that date?",
        "answer": "I saw both dates and misunderstood the first one.",
        "translation": "Vi as duas datas e interpretei mal a primeira.",
        "keywords": [
          "both",
          "dates",
          "misunderstood"
        ]
      },
      {
        "prompt": "Is the deadline clear now?",
        "answer": "Yes, I need to send my topic by the twelfth.",
        "translation": "Sim, preciso de enviar o meu tema até dia doze.",
        "keywords": [
          "send",
          "topic",
          "twelfth"
        ]
      },
      {
        "prompt": "How could we avoid this in future?",
        "answer": "We could include the full date in each calendar invitation.",
        "translation": "Podíamos incluir a data completa em cada convite do calendário.",
        "keywords": [
          "full",
          "calendar",
          "invitation"
        ]
      }
    ],
    "words": [
      {
        "en": "diary",
        "pt": "agenda"
      },
      {
        "en": "the nineteenth",
        "pt": "dia dezanove"
      },
      {
        "en": "deadline",
        "pt": "prazo limite"
      },
      {
        "en": "workshop",
        "pt": "sessão prática"
      },
      {
        "en": "write down",
        "pt": "apontar"
      }
    ]
  },
  {
    "category": "conversation",
    "level": "advanced",
    "title": "Following up after the course",
    "context": "Mantém o contacto e pede feedback por escrito no final da formação.",
    "role": "Course tutor",
    "passage": "It was good having you on the course. I’ll send the group photos tonight, but individual feedback will take a couple of days. If you’d like to practise together afterwards, several trainees are setting up an online conversation group. I can put you in touch with them.",
    "questions": [
      {
        "prompt": "What is due tonight?",
        "answer": "The group photos",
        "choices": [
          "The group photos",
          "Individual feedback",
          "An online lesson"
        ],
        "detail": "As fotografias chegam primeiro e o feedback demora alguns dias."
      },
      {
        "prompt": "What does the tutor offer to do?",
        "answer": "Introduce you to other trainees",
        "choices": [
          "Introduce you to other trainees",
          "Organise a new exam",
          "Write your application"
        ],
        "detail": "“Put you in touch” significa facilitar o contacto."
      }
    ],
    "turns": [
      {
        "prompt": "What did you take away from the course?",
        "answer": "I learnt to ask clearer questions when I felt unsure.",
        "translation": "Aprendi a fazer perguntas mais claras quando tinha dúvidas.",
        "keywords": [
          "learnt",
          "clearer",
          "unsure"
        ]
      },
      {
        "prompt": "Is there anything you would like in writing?",
        "answer": "I would appreciate specific feedback on my spoken English.",
        "translation": "Agradecia comentários concretos sobre o meu inglês falado.",
        "keywords": [
          "specific",
          "spoken",
          "English"
        ]
      },
      {
        "prompt": "Would you be interested in joining the group?",
        "answer": "Definitely. Regular conversation would help me keep practising.",
        "translation": "Sem dúvida. Conversar regularmente ajudava-me a continuar a praticar.",
        "keywords": [
          "regular",
          "conversation",
          "practising"
        ]
      },
      {
        "prompt": "Shall I put you in touch with the organiser?",
        "answer": "Yes, please pass on my email address with my thanks.",
        "translation": "Sim, transmita o meu endereço de email e os meus agradecimentos, por favor.",
        "keywords": [
          "pass",
          "email",
          "thanks"
        ]
      }
    ],
    "words": [
      {
        "en": "follow up",
        "pt": "dar seguimento"
      },
      {
        "en": "put in touch",
        "pt": "pôr em contacto"
      },
      {
        "en": "take away from",
        "pt": "retirar de uma experiência"
      },
      {
        "en": "spoken English",
        "pt": "inglês falado"
      },
      {
        "en": "pass on",
        "pt": "transmitir"
      }
    ]
  }
]) {
  // Acrescenta a lição sem alterar a numeração já publicada.
  window.LESSONS.push({...lesson,id:window.LESSONS.length});
}

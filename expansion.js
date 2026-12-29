/* Biblioteca complementar de cenários originais.
   Cada interação inclui pergunta, modelo, palavras-chave e tradução em português europeu.
   A dificuldade indica a exigência linguística, nunca uma competência ou certificação operacional. */
(function(){
  const extra=[];
  function add(category,level,title,context,role,turns,words){
    extra.push({category,level,title,context,role,turns:turns.map(([prompt,answer,keywords,translation])=>({prompt,answer,keywords:keywords.split('|'),translation})),words:words.map(([en,pt])=>({en,pt}))});
  }
  // Briefings: apresentação de planos, raciocínio verbal, coordenação e análise de desempenho.
  add('briefing','intermediate','Training objectives','Define os objetivos da sessão de formação com o teu instrutor.','Flight instructor',[
  ['What would you say is your main objective for this session?','My main objective is to communicate more clearly under pressure.','objective|communicate|pressure','O meu objetivo principal é comunicar mais claramente sob pressão.'],
  ['Is there a particular area you find challenging?','I sometimes struggle to understand unfamiliar accents when people speak quickly.','accents|quickly|struggle','Por vezes tenho dificuldade em compreender sotaques desconhecidos quando falam depressa.'],
  ['How shall we measure your progress?','We could review my responses at the end and identify areas for improvement.','review|responses|improvement','Podemos rever as minhas respostas no fim e identificar áreas a melhorar.']],[
  ['main objective','objetivo principal'],['under pressure','sob pressão'],['unfamiliar accent','sotaque desconhecido'],['areas for improvement','áreas a melhorar']]);
  add('briefing','advanced','Threats and concerns','Discute fatores de preocupação num briefing de formação, em linguagem geral.','Instructor',[
  ['What factors might make today more demanding than usual?','The unfamiliar surroundings and changing weather may increase the workload.','surroundings|weather|workload','O ambiente desconhecido e as alterações meteorológicas poderão aumentar a carga de trabalho.'],
  ['How would you communicate if you became overloaded?','I would explain that I was becoming overloaded and ask for support.','overloaded|explain|support','Explicaria que estava a ficar sobrecarregado e pediria apoio.'],
  ['Is there anything else worth mentioning now?','I would like to clarify our expectations so that we both have the same understanding.','clarify|expectations|understanding','Gostaria de clarificar as nossas expectativas para termos ambos o mesmo entendimento.']],[
  ['demanding','exigente'],['workload','carga de trabalho'],['overloaded','sobrecarregado'],['expectations','expectativas']]);
  add('briefing','intermediate','Planning the session','Explica a sequência de uma aula sem entrar em procedimentos de voo.','Instructor',[
  ['Could you give me a brief overview of the session?','I suggest we begin with a discussion, followed by practical exercises and a debrief.','discussion|exercises|debrief','Sugiro começarmos com uma conversa, seguida de exercícios práticos e debriefing.'],
  ['How much time have you set aside for the review?','I have allowed about twenty minutes for questions and feedback.','allowed|minutes|feedback','Reservei cerca de vinte minutos para perguntas e feedback.'],
  ['What if we run out of time?','We can prioritise the most useful topics and continue the rest next time.','prioritise|topics|continue','Podemos dar prioridade aos temas mais úteis e continuar os restantes da próxima vez.']],[
  ['set aside','reservar'],['followed by','seguido de'],['run out of time','ficar sem tempo'],['prioritise','dar prioridade']]);
  add('briefing','advanced','Discussing alternatives','Compara alternativas de um plano de formação com o instrutor.','Training partner',[
  ['What is the advantage of the second option?','It gives us greater flexibility if circumstances change unexpectedly.','flexibility|circumstances|unexpectedly','Dá-nos maior flexibilidade se as circunstâncias mudarem inesperadamente.'],
  ['Are there any disadvantages we should consider?','It may take longer and require additional coordination with the team.','longer|additional|coordination','Poderá demorar mais e exigir coordenação adicional com a equipa.'],
  ['Which option would you prefer and why?','I would prefer the more flexible option because our schedule is uncertain.','prefer|flexible|uncertain','Preferiria a opção mais flexível porque o nosso horário é incerto.']],[
  ['advantage','vantagem'],['circumstances','circunstâncias'],['coordination','coordenação'],['uncertain','incerto']]);
  add('briefing','intermediate','Managing a delay','O plano da sessão foi alterado devido a um atraso.','Operations coordinator',[
  ['Unfortunately, the morning session has been delayed. Have you been told?','Yes, I have been informed, but I do not know the revised start time.','informed|revised|time','Sim, fui informado, mas não sei a hora de início revista.'],
  ['Would you be able to start an hour later?','That should be possible. I will check my other commitments first.','possible|check|commitments','Deve ser possível. Vou verificar primeiro os meus outros compromissos.'],
  ['Can you let the rest of the group know?','Of course. I will send them a message confirming the change.','message|confirming|change','Claro. Enviarei uma mensagem a confirmar a alteração.']],[
  ['revised','revisto'],['commitment','compromisso'],['confirming','a confirmar'],['an hour later','uma hora mais tarde']]);
  add('briefing','advanced','Constructive disagreement','Discorda de forma profissional e respeitosa durante uma discussão.','Instructor',[
  ['I believe the first option is the most practical. Do you agree?','I see your point, although I have some reservations about the timing.','point|reservations|timing','Percebo o seu ponto de vista, embora tenha algumas reservas quanto ao horário.'],
  ['Could you explain what concerns you?','My concern is that we may not have enough time to complete the discussion.','concern|enough|discussion','Preocupa-me que não tenhamos tempo suficiente para concluir a discussão.'],
  ['What would you suggest instead?','Perhaps we could agree on the key priorities before deciding.','perhaps|priorities|deciding','Talvez possamos concordar nas prioridades principais antes de decidir.']],[
  ['I see your point','percebo o teu ponto de vista'],['reservations','reservas'],['instead','em alternativa'],['key priorities','prioridades principais']]);
  add('briefing','advanced','Debriefing a misunderstanding','Analisa um mal-entendido ocorrido durante uma simulação de comunicação.','Instructor',[
  ['At what point did the misunderstanding occur?','It occurred when I interpreted the last statement differently from what was intended.','interpreted|differently|intended','Ocorreu quando interpretei a última afirmação de forma diferente da pretendida.'],
  ['What do you think contributed to it?','I was concentrating on the previous question and missed an important detail.','concentrating|previous|detail','Estava concentrado na pergunta anterior e não apanhei um pormenor importante.'],
  ['How could you avoid a similar misunderstanding?','I could summarise what I understood and ask the other person to confirm it.','summarise|understood|confirm','Poderia resumir o que compreendi e pedir à outra pessoa que confirmasse.']],[
  ['misunderstanding','mal-entendido'],['interpret','interpretar'],['contribute to','contribuir para'],['summarise','resumir']]);
  add('briefing','advanced','Giving a concise briefing','Treina respostas organizadas sobre uma sessão fictícia.','Training assessor',[
  ['Could you summarise the situation in a few sentences?','The session was productive, but unexpected interruptions affected our timing.','productive|interruptions|timing','A sessão foi produtiva, mas interrupções inesperadas afetaram o nosso horário.'],
  ['What was the most important outcome?','We identified two areas that require further practice and agreed on a plan.','identified|practice|agreed','Identificámos duas áreas que exigem mais prática e acordámos um plano.'],
  ['What are the next steps?','I will review the feedback and prepare a short summary before the next meeting.','review|summary|meeting','Reverei o feedback e prepararei um breve resumo antes da próxima reunião.']],[
  ['concise','conciso'],['interruption','interrupção'],['outcome','resultado'],['further practice','mais prática']]);

  // Aviação: comunicação contextual, apoio em terra e compreensão de mensagens (não treino de procedimentos).
  add('aviation','basic','Arriving at the flight school','Apresenta-te à receção da escola de voo.','Reception staff',[
  ['Good morning. Are you here for the training course?','Yes, I have a course booked for this week.','course|booked|week','Sim, tenho um curso reservado para esta semana.'],
  ['Could I have your full name, please?','Of course. I can show you my identification.','course|show|identification','Claro. Posso mostrar a minha identificação.'],
  ['Please wait here until your instructor arrives.','Thank you. I will wait in the reception area.','thank|wait|reception','Obrigado. Aguardarei na receção.']],[
  ['training course','curso de formação'],['full name','nome completo'],['reception area','zona da receção'],['until','até que']]);
  add('aviation','intermediate','Ground staff coordination','Conversa com um funcionário de assistência em terra sobre horários.','Ground staff',[
  ['Are you waiting for the aircraft to be made available?','Yes, do you have an estimate of when it will be available?','estimate|available|when','Sim, tem uma estimativa de quando estará disponível?'],
  ['The previous session has taken longer than expected.','I understand. Could you let us know if there is another delay?','understand|let|delay','Compreendo. Pode avisar-nos se houver outro atraso?'],
  ['I should have an update shortly.','Thank you. We will be in the briefing room if you need us.','thank|briefing|room','Obrigado. Estaremos na sala de briefing caso precise de nós.']],[
  ['ground staff','pessoal de terra'],['estimate','estimativa'],['longer than expected','mais demorado do que previsto'],['shortly','daqui a pouco']]);
  add('aviation','intermediate','Aircraft familiarisation','Pede uma explicação geral sobre as diferenças de uma aeronave de treino.','Instructor',[
  ['Are you familiar with this particular aircraft?','I have flown a similar type, but there are some differences I need to understand.','similar|differences|understand','Já voei num tipo semelhante, mas há diferenças que preciso de compreender.'],
  ['Which aspects would you like to go over?','Could we start with the terminology used in the documentation?','terminology|documentation|start','Podemos começar pela terminologia usada na documentação?'],
  ['Would you prefer a demonstration or a verbal explanation?','A demonstration followed by a brief explanation would be helpful.','demonstration|explanation|helpful','Uma demonstração seguida de uma breve explicação seria útil.']],[
  ['familiarisation','familiarização'],['similar type','tipo semelhante'],['documentation','documentação'],['verbal explanation','explicação verbal']]);
  add('aviation','intermediate','Booking simulator time','Marca uma sessão num simulador de voo.','Training scheduler',[
  ['What date would you like to book the simulator for?','Would there be any availability on Thursday afternoon?','availability|Thursday|afternoon','Haverá disponibilidade na quinta-feira à tarde?'],
  ['There is a slot from two until four. Does that suit you?','Yes, that suits me. Could you reserve the slot, please?','suits|reserve|slot','Sim, convém-me. Pode reservar esse horário, por favor?'],
  ['Would you like written confirmation of the booking?','Yes, please send me the confirmation by email.','send|confirmation|email','Sim, envie-me a confirmação por email, por favor.']],[
  ['simulator time','tempo de simulador'],['availability','disponibilidade'],['slot','intervalo disponível'],['suit','convir']]);
  add('aviation','intermediate','Difficult radio reception','Simula uma conversa com um parceiro de treino sobre uma gravação pouco percetível.','Training partner',[
  ['How was the quality of that recording?','The signal was quite weak and some words were difficult to distinguish.','signal|weak|distinguish','O sinal era bastante fraco e algumas palavras eram difíceis de distinguir.'],
  ['Could you make out the final part of the message?','I could only make out a few words because of the background noise.','words|background|noise','Só consegui distinguir algumas palavras por causa do ruído de fundo.'],
  ['Would listening again at a slower speed help?','Yes, it would help me recognise the words more accurately.','recognise|words|accurately','Sim, ajudar-me-ia a reconhecer as palavras com maior precisão.']],[
  ['weak signal','sinal fraco'],['distinguish','distinguir'],['make out','conseguir perceber'],['background noise','ruído de fundo']]);
  add('aviation','advanced','Maintenance discussion','Explica de forma organizada uma observação feita durante uma sessão fictícia.','Engineering staff',[
  ['Could you describe the condition you observed?','I noticed a slight change in the sound, but I cannot identify the cause.','slight|sound|cause','Notei uma pequena alteração no som, mas não consigo identificar a causa.'],
  ['Was there anything else that seemed unusual?','Apart from that change, I did not notice anything out of the ordinary.','apart|notice|ordinary','Além dessa alteração, não notei nada fora do normal.'],
  ['Could you put your observations in writing?','Certainly. I will provide a factual description without making assumptions.','factual|description|assumptions','Certamente. Fornecerei uma descrição factual, sem fazer suposições.']],[
  ['slight change','pequena alteração'],['out of the ordinary','fora do normal'],['observation','observação'],['assumption','suposição']]);
  add('aviation','advanced','Explaining weather changes','Descreve uma mudança meteorológica observada durante uma simulação.','Training assessor',[
  ['How would you describe the change in conditions?','The cloud cover increased gradually and the visibility became less consistent.','cloud|gradually|visibility','A nebulosidade aumentou gradualmente e a visibilidade tornou-se menos consistente.'],
  ['Was the change anticipated in the forecast?','The forecast mentioned the possibility of deterioration, but the timing was uncertain.','forecast|deterioration|uncertain','A previsão referia a possibilidade de agravamento, mas o momento era incerto.'],
  ['Can you summarise the effect on the training session?','The changing conditions affected the schedule, so we discussed the available options.','conditions|schedule|options','As condições em mudança afetaram o horário, pelo que discutimos as opções disponíveis.']],[
  ['cloud cover','nebulosidade'],['gradually','gradualmente'],['anticipated','previsto'],['deterioration','agravamento']]);
  add('aviation','advanced','Describing an event sequence','Organiza a sequência temporal de acontecimentos fictícios numa entrevista linguística.','Language examiner',[
  ['Can you explain what happened before the interruption?','We had already completed the discussion when we received the unexpected message.','completed|received|message','Já tínhamos concluído a conversa quando recebemos a mensagem inesperada.'],
  ['What happened immediately afterwards?','The group paused the exercise and asked for further clarification.','paused|exercise|clarification','O grupo interrompeu o exercício e pediu esclarecimentos adicionais.'],
  ['How did the situation end?','Once the information had been clarified, the session continued as planned.','information|clarified|continued','Depois de a informação ser esclarecida, a sessão prosseguiu conforme previsto.']],[
  ['event sequence','sequência de acontecimentos'],['beforehand','com antecedência'],['immediately afterwards','imediatamente depois'],['as planned','conforme previsto']]);

  // Situações anormais: descrição de sintomas e factos, com foco na língua e sem ações clínicas ou aeronáuticas.
  add('emergency','intermediate','Describing smoke in a simulation','Descreve apenas uma observação fictícia numa sessão de linguagem.','Training partner',[
  ['What did you observe in the simulation?','I noticed a small amount of smoke, but its source was unclear.','smoke|source|unclear','Notei uma pequena quantidade de fumo, mas a origem não era clara.'],
  ['Did the situation appear to change?','The amount seemed to increase gradually during the exercise.','amount|increase|gradually','A quantidade pareceu aumentar gradualmente durante o exercício.'],
  ['What can you say with certainty?','I can confirm that smoke was visible, but I cannot confirm where it originated.','confirm|visible|originated','Posso confirmar que havia fumo visível, mas não posso confirmar de onde vinha.']],[
  ['smoke','fumo'],['source','origem'],['visible','visível'],['certainty','certeza']]);
  add('emergency','intermediate','Communication interruption','Descreve uma falha fictícia de comunicação a um instrutor.','Instructor',[
  ['What was the nature of the communication problem?','The audio stopped unexpectedly and I could no longer hear the speaker.','audio|stopped|hear','O áudio parou inesperadamente e deixei de conseguir ouvir o interlocutor.'],
  ['Did the problem happen more than once?','Yes, the sound cut out several times during the exercise.','sound|several|times','Sim, o som foi interrompido várias vezes durante o exercício.'],
  ['How would you describe the issue in a report?','The audio was intermittent and parts of the conversation were missing.','audio|intermittent|missing','O áudio era intermitente e faltavam partes da conversa.']],[
  ['cut out','falhar / ser interrompido'],['no longer','já não'],['missing','em falta'],['communication interruption','interrupção da comunicação']]);
  add('emergency','intermediate','Explaining a warning light','Treina descrever uma luz de aviso fictícia, sem diagnosticar ou recomendar ações.','Instructor',[
  ['Could you describe what you saw?','A warning light appeared unexpectedly during the simulation.','warning|light|unexpectedly','Uma luz de aviso apareceu inesperadamente durante a simulação.'],
  ['Was the light flashing or steady?','It was flashing at first and then became steady.','flashing|steady|first','Ao início estava a piscar e depois ficou fixa.'],
  ['Are you certain about the cause?','No, I am not certain. I can only describe what I observed.','certain|describe|observed','Não, não tenho a certeza. Só posso descrever o que observei.']],[
  ['warning light','luz de aviso'],['flashing','a piscar'],['steady','fixo / constante'],['cause','causa']]);
  add('emergency','advanced','Describing a loss of information','Explica a ausência de informação num exercício fictício.','Training assessor',[
  ['Which information was no longer available?','Part of the displayed information became unavailable without any prior indication.','information|unavailable|prior','Parte da informação apresentada deixou de estar disponível sem qualquer indicação prévia.'],
  ['How long did that condition last?','It persisted throughout the remainder of the simulated scenario.','persisted|remainder|scenario','Persistiu durante o resto do cenário simulado.'],
  ['Can you distinguish fact from speculation?','The display was unavailable; the underlying cause remains unknown to me.','display|cause|unknown','O ecrã estava indisponível; a causa subjacente continua a ser-me desconhecida.']],[
  ['prior indication','indicação prévia'],['persist','persistir'],['remainder','restante'],['underlying cause','causa subjacente']]);
  add('emergency','advanced','Communicating uncertainty','Treina a clareza quando não sabes a causa de um problema.','Training partner',[
  ['Do you know exactly what caused the problem?','I cannot establish the cause from the information currently available.','establish|cause|available','Não consigo estabelecer a causa com a informação atualmente disponível.'],
  ['What are you able to confirm?','I can confirm that the behaviour was abnormal and occurred more than once.','confirm|abnormal|occurred','Posso confirmar que o comportamento era anormal e ocorreu mais de uma vez.'],
  ['How will you explain that limitation?','I will make it clear which details are confirmed and which remain uncertain.','confirmed|details|uncertain','Deixarei claro quais os pormenores confirmados e quais permanecem incertos.']],[
  ['establish the cause','determinar a causa'],['currently available','atualmente disponível'],['abnormal','anormal'],['remain uncertain','continuar incerto']]);
  add('emergency','basic','Reporting lost property','Perdeste uma mochila num edifício e pedes ajuda.','Security officer',[
  ['What have you lost?','I have lost a small black backpack with my documents inside.','lost|backpack|documents','Perdi uma mochila preta pequena com os meus documentos dentro.'],
  ['When did you last have it?','I last had it this morning in the reception area.','morning|reception|last','Tive-a pela última vez esta manhã na receção.'],
  ['Can we contact you if it is found?','Yes, I can give you my phone number and email address.','phone|number|email','Sim, posso dar-lhe o meu número de telefone e endereço de email.']],[
  ['lost property','objetos perdidos'],['backpack','mochila'],['inside','dentro'],['contact details','dados de contacto']]);
  add('emergency','intermediate','Explaining an injury','Pratica descrever uma lesão fictícia para comunicar com pessoal qualificado.','First aider',[
  ['Can you tell me what happened?','I slipped on a wet surface and hurt my ankle.','slipped|wet|ankle','Escorreguei numa superfície molhada e magoei o tornozelo.'],
  ['Where exactly does it hurt?','The pain is around the outside of my ankle.','pain|outside|ankle','A dor é na zona exterior do tornozelo.'],
  ['Can you describe how you are feeling?','It is quite painful when I move, and I feel a little shaken.','painful|move|shaken','Dói bastante quando me mexo e sinto-me um pouco abalado.']],[
  ['slip','escorregar'],['ankle','tornozelo'],['painful','doloroso'],['shaken','abalado']]);
  add('emergency','advanced','Incident follow-up','Presta informação factual sobre um incidente fictício durante uma sessão de treino.','Safety representative',[
  ['Could you recount the events in your own words?','The exercise was interrupted after a participant reported an unexpected concern.','interrupted|participant|concern','O exercício foi interrompido depois de um participante comunicar uma preocupação inesperada.'],
  ['Were you able to verify the information independently?','No, I only have the information that was reported to me at the time.','information|reported|time','Não, só tenho a informação que me foi comunicada na altura.'],
  ['Is there any additional information you wish to provide?','I would prefer to distinguish my own observations from what others told me.','distinguish|observations|others','Preferiria distinguir as minhas próprias observações do que outros me disseram.']],[
  ['recount','relatar'],['participant','participante'],['independently','independentemente'],['incident follow-up','acompanhamento de incidente']]);

  // Alojamento: reservas, serviços e resolução de problemas típicos de uma estadia.
  add('hotel','basic','Making a hotel booking','Telefona para reservar alojamento perto da escola.','Receptionist',[
  ['How many nights would you like to stay?','I would like to stay for seven nights, please.','seven|nights|stay','Gostaria de ficar sete noites, por favor.'],
  ['Would you prefer a single or a double room?','A single room would be fine, thank you.','single|room|fine','Um quarto individual serve, obrigado.'],
  ['Shall I send the details by email?','Yes, please send me the booking details.','send|booking|details','Sim, por favor envie-me os detalhes da reserva.']],[
  ['single room','quarto individual'],['double room','quarto duplo'],['booking details','dados da reserva'],['prefer','preferir']]);
  add('hotel','basic','Asking about breakfast','Confirma os horários e opções do pequeno-almoço.','Hotel staff',[
  ['Good morning. How can I help you?','Could you tell me where breakfast is served?','breakfast|where|served','Pode dizer-me onde é servido o pequeno-almoço?'],
  ['It is served in the dining room downstairs.','Thank you. Is breakfast included in my booking?','breakfast|included|booking','Obrigado. O pequeno-almoço está incluído na minha reserva?'],
  ['Yes, hot drinks are included as well.','Great. Could I have a cup of coffee, please?','coffee|cup|please','Ótimo. Pode trazer-me uma chávena de café, por favor?']],[
  ['dining room','sala de refeições'],['downstairs','no piso inferior'],['included','incluído'],['hot drinks','bebidas quentes']]);
  add('hotel','intermediate','Wi-Fi and facilities','Precisas de internet para estudar no quarto.','Receptionist',[
  ['Is everything all right with your room?','Yes, but I am having trouble connecting to the Wi-Fi.','trouble|connecting|wifi','Sim, mas estou com dificuldade em ligar-me ao Wi-Fi.'],
  ['Have you entered the password shown on the card?','Yes, but it says the connection is unavailable.','connection|unavailable|yes','Sim, mas indica que a ligação está indisponível.'],
  ['Would you like to use the business lounge meanwhile?','Yes, that would be helpful as I need to study this evening.','helpful|study|evening','Sim, seria útil, pois preciso de estudar esta noite.']],[
  ['have trouble with','ter dificuldade com'],['password','palavra-passe'],['business lounge','sala de trabalho'],['meanwhile','entretanto']]);
  add('hotel','intermediate','Laundry service','Pergunta como lavar a roupa durante uma estadia prolongada.','Hotel staff',[
  ['Can I help you with anything?','Do you offer a laundry service for guests?','laundry|service|guests','Disponibilizam um serviço de lavandaria para hóspedes?'],
  ['Yes, items handed in by ten are returned the following day.','Could you tell me how much it costs per item?','costs|item|much','Pode dizer-me quanto custa por peça?'],
  ['The price list is in your room.','Thank you. I will have a look and let you know.','thank|look|know','Obrigado. Vou consultar e depois aviso.']],[
  ['laundry','lavandaria'],['hand in','entregar'],['following day','dia seguinte'],['price list','tabela de preços']]);
  add('hotel','intermediate','Noise complaint','O ruído no hotel não te deixa descansar antes da formação.','Receptionist',[
  ['What seems to be the matter?','There is quite a lot of noise coming from the room next door.','noise|room|door','Há bastante ruído vindo do quarto ao lado.'],
  ['Has it been going on for long?','It has been going on for about an hour, and I need to get some sleep.','hour|sleep|need','Já dura há cerca de uma hora e preciso de dormir.'],
  ['We can look into it or offer you a different room.','I would appreciate a quieter room if one is available.','appreciate|quieter|available','Agradecia um quarto mais silencioso, se houver algum disponível.']],[
  ['next door','ao lado'],['going on','a decorrer'],['look into','investigar / analisar'],['quieter','mais silencioso']]);
  add('hotel','intermediate','Checking an invoice','Pede esclarecimentos sobre a fatura do alojamento.','Receptionist',[
  ['Here is the final invoice for your stay.','Thank you. Could you explain this additional charge?','explain|additional|charge','Obrigado. Pode explicar esta cobrança adicional?'],
  ['That is a charge for the evening meal on Tuesday.','I see. I thought that meal was included in my booking.','thought|included|booking','Percebo. Pensava que a refeição estava incluída na minha reserva.'],
  ['Let me check the original reservation for you.','Thank you. Could I have an amended invoice if necessary?','amended|invoice|necessary','Obrigado. Pode dar-me uma fatura corrigida, se necessário?']],[
  ['invoice','fatura'],['additional charge','cobrança adicional'],['amended','corrigido / alterado'],['if necessary','se necessário']]);
  add('hotel','advanced','Changing a reservation','As datas da tua formação mudaram e precisas de renegociar a reserva.','Reservations agent',[
  ['Could you provide your existing reservation reference?','Certainly. I have it here along with the original confirmation.','here|original|confirmation','Certamente. Tenho-a aqui, juntamente com a confirmação original.'],
  ['Are you looking to shorten your stay or change the dates?','I need to move the entire booking forward by two days.','move|booking|days','Preciso de adiar toda a reserva dois dias.'],
  ['There may be a difference in the nightly rate.','Could you confirm the revised total before making the change?','confirm|revised|total','Pode confirmar o total revisto antes de efetuar a alteração?']],[
  ['reservation reference','referência da reserva'],['shorten','encurtar'],['nightly rate','preço por noite'],['entire booking','reserva completa']]);
  add('hotel','basic','Requesting a late check-out','Tens algum tempo livre antes de sair para o aeroporto.','Receptionist',[
  ['Will you be checking out at the usual time?','Would it be possible to check out a little later?','possible|check|later','Seria possível fazer o check-out um pouco mais tarde?'],
  ['We can offer a late check-out until one o’clock.','That would be perfect. Is there an extra fee?','perfect|extra|fee','Seria perfeito. Há uma taxa adicional?'],
  ['There is no extra charge today.','Thank you very much. I really appreciate it.','thank|appreciate|much','Muito obrigado. Agradeço imenso.']],[
  ['late check-out','saída tardia'],['usual time','hora habitual'],['extra fee','taxa adicional'],['one o’clock','uma hora']]);

  // Quotidiano no Reino Unido: transportes, compras, alimentação e serviços.
  add('daily','basic','Taking a bus','Pergunta pelo autocarro e pelo bilhete.','Bus driver',[
  ['Morning. Where are you heading?','I am going to the town centre, please.','town|centre|going','Vou para o centro da cidade, por favor.'],
  ['Would you like a single or a return?','A return ticket, please. I will be coming back this afternoon.','return|ticket|afternoon','Um bilhete de ida e volta, por favor. Regresso esta tarde.'],
  ['That will be four pounds.','Can I pay contactless, please?','pay|contactless|please','Posso pagar por aproximação, por favor?']],[
  ['bus fare','tarifa de autocarro'],['town centre','centro da cidade'],['contactless','pagamento por aproximação'],['single ticket','bilhete só de ida']]);
  add('daily','intermediate','Rail replacement bus','O comboio foi cancelado e precisas de informação sobre alternativas.','Station staff',[
  ['I’m afraid the service has been cancelled.','Could you tell me whether there is an alternative service?','alternative|service|whether','Pode dizer-me se existe um serviço alternativo?'],
  ['There is a rail replacement bus outside the station.','Where exactly does the replacement bus leave from?','replacement|bus|leave','De onde parte exatamente o autocarro de substituição?'],
  ['It leaves from the main entrance in fifteen minutes.','Thank you. Will my original ticket still be valid?','original|ticket|valid','Obrigado. O meu bilhete original continua válido?']],[
  ['cancelled','cancelado'],['rail replacement bus','autocarro de substituição ferroviária'],['valid','válido'],['alternative service','serviço alternativo']]);
  add('daily','basic','Ordering in a pub','Pede uma refeição e uma bebida sem complicações.','Pub staff',[
  ['Are you ready to order?','Yes, I would like the fish and chips, please.','fish|chips|please','Sim, gostaria de peixe com batatas fritas, por favor.'],
  ['Would you like any drinks with that?','Could I have a sparkling water, please?','sparkling|water|please','Pode trazer-me água com gás, por favor?'],
  ['Would you like to start a tab or pay now?','I would prefer to pay now, thank you.','prefer|pay|now','Preferia pagar agora, obrigado.']],[
  ['fish and chips','peixe com batatas fritas'],['sparkling water','água com gás'],['start a tab','abrir uma conta'],['ready to order','pronto para pedir']]);
  add('daily','intermediate','Food requirements','Explica uma preferência alimentar num restaurante.','Waiter',[
  ['Do you have any dietary requirements?','I would prefer a meal without dairy products, if possible.','without|dairy|possible','Preferia uma refeição sem produtos lácteos, se possível.'],
  ['The vegetable soup may be suitable. Shall I check?','Yes, could you confirm whether it contains milk?','confirm|contains|milk','Sim, pode confirmar se contém leite?'],
  ['I will ask the kitchen and come back to you.','Thank you. I appreciate you checking for me.','thank|appreciate|checking','Obrigado. Agradeço que confirme.']],[
  ['dietary requirements','requisitos alimentares'],['dairy products','produtos lácteos'],['contain','conter'],['suitable','adequado']]);
  add('daily','basic','Buying a SIM card','Precisas de dados móveis durante os dois meses.','Shop assistant',[
  ['How can I help you today?','I am looking for a SIM card with mobile data.','sim|mobile|data','Procuro um cartão SIM com dados móveis.'],
  ['How long will you be staying in the UK?','I will be here for about two months.','two|months|here','Estarei cá durante cerca de dois meses.'],
  ['Would you prefer a pay-as-you-go plan?','Yes, could you show me the available options?','available|options|show','Sim, pode mostrar-me as opções disponíveis?']],[
  ['SIM card','cartão SIM'],['mobile data','dados móveis'],['pay-as-you-go','pré-pago'],['available options','opções disponíveis']]);
  add('daily','intermediate','At the pharmacy','Pede informação a um farmacêutico sobre produtos gerais, sem recomendações de tratamento.','Pharmacist',[
  ['How can I help you today?','I am looking for a travel-size first-aid kit.','travelsize|firstaid|kit','Procuro um estojo de primeiros socorros de tamanho de viagem.'],
  ['Do you need something for a particular purpose?','I would like to keep the basic supplies in my luggage.','basic|supplies|luggage','Gostaria de ter alguns materiais básicos na minha bagagem.'],
  ['Would you like to compare these two kits?','Yes, could you explain what is included in each one?','explain|included|each','Sim, pode explicar o que está incluído em cada um?']],[
  ['pharmacy','farmácia'],['first-aid kit','estojo de primeiros socorros'],['supplies','materiais'],['luggage','bagagem']]);
  add('daily','intermediate','Returning an item','Compraste um artigo que não corresponde às tuas necessidades.','Shop assistant',[
  ['Do you have the receipt for the item?','Yes, I bought it yesterday and I have the receipt with me.','bought|yesterday|receipt','Sim, comprei-o ontem e tenho o recibo comigo.'],
  ['Would you like a refund or an exchange?','I would prefer an exchange for a different size.','exchange|different|size','Preferia trocar por um tamanho diferente.'],
  ['I can check whether we have that size in stock.','That would be great. Thank you for your help.','great|thank|help','Seria ótimo. Obrigado pela sua ajuda.']],[
  ['refund','reembolso'],['exchange','troca'],['in stock','em stock'],['return an item','devolver um artigo']]);
  add('daily','advanced','Resolving a travel mix-up','Uma alteração de transporte provocou um conflito de horários.','Customer service agent',[
  ['Could you explain the issue with your journey?','My connecting service was cancelled, which means I may miss my appointment.','connecting|cancelled|appointment','O meu transporte de ligação foi cancelado, o que significa que posso falhar o compromisso.'],
  ['When do you need to arrive at your destination?','Ideally, I need to arrive no later than half past three.','arrive|later|three','Idealmente, preciso de chegar o mais tardar às três e meia.'],
  ['I can look into alternative routes for you.','I would appreciate that, especially if there is a quicker connection.','appreciate|quicker|connection','Agradecia, sobretudo se houver uma ligação mais rápida.']],[
  ['connecting service','transporte de ligação'],['appointment','compromisso / marcação'],['no later than','o mais tardar'],['alternative route','percurso alternativo']]);

  // Conversação: expressões britânicas, relações profissionais, opiniões e histórias.
  add('conversation','basic','Introducing yourself','Apresenta-te a alguém que acabaste de conhecer.','New acquaintance',[
  ['Hi! I don’t think we’ve met before.','Hello, nice to meet you. I am a pilot from Portugal.','meet|pilot|Portugal','Olá, prazer em conhecer-te. Sou piloto e venho de Portugal.'],
  ['How long have you been here?','I arrived recently and will be staying for a couple of months.','arrived|recently|months','Cheguei há pouco tempo e vou ficar uns dois meses.'],
  ['Are you enjoying it so far?','Yes, I am enjoying it and learning a lot every day.','enjoying|learning|day','Sim, estou a gostar e a aprender muito todos os dias.']],[
  ['I don’t think we’ve met','acho que ainda não nos conhecemos'],['recently','recentemente'],['couple of months','uns dois meses'],['so far','até agora']]);
  add('conversation','intermediate','British expressions','Aprende a reagir a expressões informais britânicas.','Colleague',[
  ['You all right? How was your morning?','Yes, thanks. My morning went well, although I was quite busy.','thanks|morning|busy','Sim, obrigado. A manhã correu bem, embora tenha estado bastante ocupado.'],
  ['Fancy a cuppa before the next session?','Yes, that would be lovely. I could do with a cup of tea.','lovely|cup|tea','Sim, seria ótimo. Estava mesmo a precisar de um chá.'],
  ['No worries. I’ll put the kettle on.','Cheers, I really appreciate it.','cheers|appreciate|really','Obrigado, agradeço imenso.']],[
  ['you all right?','tudo bem?'],['cuppa','chá / café (informal)'],['could do with','estava a precisar de'],['cheers','obrigado (informal)']]);
  add('conversation','intermediate','Talking about your background','Fala sobre o teu percurso profissional.','Colleague',[
  ['How did you get interested in aviation?','I became interested in aviation when I was young and decided to pursue it professionally.','aviation|young|professionally','Interessei-me pela aviação quando era jovem e decidi segui-la profissionalmente.'],
  ['What do you enjoy most about your work?','I enjoy the combination of technical skills, teamwork and continuous learning.','skills|teamwork|learning','Gosto da combinação de competências técnicas, trabalho em equipa e aprendizagem contínua.'],
  ['What are your plans for the future?','I hope to gain more experience and become more confident communicating in English.','experience|confident|English','Espero ganhar mais experiência e tornar-me mais confiante a comunicar em inglês.']],[
  ['pursue','seguir / dedicar-se a'],['technical skills','competências técnicas'],['teamwork','trabalho em equipa'],['continuous learning','aprendizagem contínua']]);
  add('conversation','intermediate','Weekend plans','Conversa sobre atividades de fim de semana.','Colleague',[
  ['Have you got anything planned for the weekend?','I am thinking of exploring the city if the weather is good.','exploring|city|weather','Estou a pensar explorar a cidade se estiver bom tempo.'],
  ['There’s a lovely market near the station on Saturdays.','That sounds interesting. What time does it usually open?','interesting|time|open','Parece interessante. A que horas costuma abrir?'],
  ['I think it opens at nine. Would you like to join us?','Yes, I would love to. Thanks for inviting me.','love|thanks|inviting','Sim, adoraria. Obrigado pelo convite.']],[
  ['have you got','tens'],['market','mercado'],['join us','juntar-te a nós'],['invite','convidar']]);
  add('conversation','intermediate','Making a phone call','Liga a um colega para confirmar um compromisso.','Colleague on the phone',[
  ['Hello, who’s speaking?','Hi, it is your colleague from the training course.','colleague|training|course','Olá, é o teu colega do curso de formação.'],
  ['Sorry, the line is not very clear. Could you speak up?','Of course. I am calling to confirm our meeting tomorrow.','calling|confirm|meeting','Claro. Estou a ligar para confirmar a nossa reunião de amanhã.'],
  ['Yes, tomorrow at ten. Is that still convenient?','Yes, that is perfect. I will see you then.','perfect|see|then','Sim, é perfeito. Até lá.']],[
  ['who’s speaking?','quem fala?'],['the line','a ligação (telefónica)'],['speak up','falar mais alto'],['see you then','até lá']]);
  add('conversation','advanced','Giving your opinion','Defende uma opinião de forma equilibrada num convívio.','Colleague',[
  ['Do you think studying abroad is worth the challenges?','In my view, it is worthwhile because it exposes you to different perspectives.','worthwhile|different|perspectives','Na minha opinião, vale a pena porque nos expõe a diferentes perspetivas.'],
  ['But isn’t it difficult to adapt at first?','It can be challenging initially, although the experience becomes easier over time.','challenging|initially|time','Pode ser desafiante inicialmente, embora se torne mais fácil com o tempo.'],
  ['What would you tell someone considering it?','I would encourage them to be patient and remain open to unfamiliar experiences.','patient|open|experiences','Encorajaria essa pessoa a ter paciência e a manter-se aberta a experiências desconhecidas.']],[
  ['in my view','na minha opinião'],['worthwhile','que vale a pena'],['perspective','perspetiva'],['over time','com o tempo']]);
  add('conversation','advanced','Telling a story','Conta uma pequena história usando conectores temporais.','Friend',[
  ['Tell me about something memorable that happened recently.','Last week, I got lost on my way to a meeting in an unfamiliar area.','lost|meeting|unfamiliar','Na semana passada, perdi-me a caminho de uma reunião numa zona desconhecida.'],
  ['What happened next?','Fortunately, a local resident offered to help me find the correct street.','fortunately|resident|street','Felizmente, um residente ofereceu-se para me ajudar a encontrar a rua correta.'],
  ['Did you manage to arrive on time?','Eventually, I arrived just in time and learnt an important lesson about planning ahead.','eventually|time|planning','Por fim, cheguei mesmo a tempo e aprendi uma lição importante sobre planear antecipadamente.']],[
  ['memorable','memorável'],['fortunately','felizmente'],['eventually','por fim / finalmente'],['planning ahead','planear com antecedência']]);
  add('conversation','advanced','Handling a misunderstanding politely','Resolve um mal-entendido de forma natural e cordial.','Colleague',[
  ['I thought you said you would be here at two.','I’m sorry for the confusion. I meant to say half past two.','sorry|confusion|meant','Desculpa a confusão. Queria dizer duas e meia.'],
  ['No problem. Shall we rearrange the meeting?','If it is convenient for you, I can be there in twenty minutes.','convenient|twenty|minutes','Se te convier, posso estar lá dentro de vinte minutos.'],
  ['That works for me. Thanks for letting me know.','Thank you for being understanding. I will message you when I arrive.','understanding|message|arrive','Obrigado pela compreensão. Envio-te uma mensagem quando chegar.']],[
  ['sorry for the confusion','desculpa a confusão'],['meant to say','queria dizer'],['rearrange','remarcar'],['understanding','compreensivo']]);

  // Mantém a identidade dos 24 cenários originais para os históricos locais existentes.
  window.LESSONS.forEach(l=>{l.level=['hotel','daily','conversation'].includes(l.category)?'basic':'intermediate'});
  extra.forEach((l,i)=>{l.id=window.LESSONS.length;window.LESSONS.push(l)});
  // Os dias completados na versão anterior conservam a referência original através da migração do app.js.
  window.PREVIOUS_WEEKS=window.WEEKS.map(w=>({...w,lessons:[...w.lessons]}));
  // O novo plano evita repetições, usando um cenário de cada contexto em diferentes níveis.
  const used=new Set();
  window.WEEKS=window.WEEKS.map(w=>({...w,lessons:w.lessons.map(id=>{
    if(!used.has(id)){used.add(id);return id}
    const category=window.LESSONS[id].category;
    const available=window.LESSONS.find(l=>l.category===category&&!used.has(l.id));
    const replacement=available||window.LESSONS.find(l=>!used.has(l.id));
    used.add(replacement.id);return replacement.id;
  })}));
})();

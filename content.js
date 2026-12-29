// Cada cenário contém contexto, três interações, respostas de exemplo e vocabulário contextual.
// As respostas são modelos linguísticos, não instruções de voo nem autorizações ATC.
window.CATEGORIES = [
  {id:'briefing',name:'Briefings',en:'Flight briefings',icon:'▤',colour:'#3769d4',desc:'Preparação, tripulação e debriefing'},
  {id:'aviation',name:'Aviação',en:'Aviation English',icon:'✈',colour:'#087f86',desc:'Comunicação em terra e no ar'},
  {id:'emergency',name:'Emergências',en:'Abnormal situations',icon:'!',colour:'#c05945',desc:'Descrever problemas com clareza'},
  {id:'hotel',name:'Hotel',en:'Hotel & accommodation',icon:'⌂',colour:'#9269bd',desc:'Check-in, pedidos e imprevistos'},
  {id:'daily',name:'Dia a dia',en:'Everyday life',icon:'☕',colour:'#c78020',desc:'Transportes, refeições e compras'},
  {id:'conversation',name:'Conversação',en:'Everyday conversation',icon:'◌',colour:'#287aab',desc:'Naturalidade e confiança'}
];
// O formato compacto permite reutilizar cada fala no listening, simulação e construção de frases.
window.LESSONS = [
['briefing','Pre-flight briefing','Preparação de um voo de treino com um instrutor britânico.','Flight instructor',[
['Good morning. Could you talk me through your plan for today?','Sure. I have reviewed the weather and the training objectives.','reviewed|weather|objectives','Claro. Revisei a meteorologia e os objetivos de treino.'],
['Is there anything that concerns you about the conditions?','I am concerned about the wind and possible reduced visibility.','wind|visibility|concerned','Preocupa-me o vento e a possível visibilidade reduzida.'],
['How will you keep me informed if the situation changes?','I will let you know immediately if I notice any significant changes.','let|changes|immediately','Aviso-te imediatamente se notar alterações significativas.']],[
['training objectives','objetivos de treino'],['weather conditions','condições meteorológicas'],['reduced visibility','visibilidade reduzida'],['concern','preocupação']]],
['briefing','Crew introduction','Conhece uma nova tripulação antes da sessão.','Crew member',[
['Hi, I’m Alex. Is this your first time flying here?','Yes, I have flown in Portugal, but this is my first time here.','first|Portugal|flown','Sim, já voei em Portugal, mas é a minha primeira vez aqui.'],
['What are you hoping to work on this week?','I would like to improve my communication and become familiar with the local environment.','improve|communication|familiar','Gostaria de melhorar a comunicação e familiarizar-me com o ambiente local.'],
['How would you prefer to receive feedback?','Please give me clear feedback and explain anything I could improve.','feedback|explain|improve','Dá-me feedback claro e explica o que posso melhorar.']],[
['crew member','membro da tripulação'],['become familiar with','familiarizar-se com'],['feedback','comentários de avaliação'],['local environment','ambiente local']]],
['briefing','Weather discussion','Discute a previsão meteorológica em inglês simples.','Instructor',[
['Have you had a chance to look at the latest forecast?','Yes, the forecast suggests that the weather may deteriorate later.','forecast|deteriorate|later','Sim, a previsão indica que o tempo poderá piorar mais tarde.'],
['What part of the forecast are you most concerned about?','I am particularly concerned about low cloud and poor visibility.','cloud|visibility|concerned','Preocupa-me sobretudo a nebulosidade baixa e a fraca visibilidade.'],
['What would you like to clarify before we begin?','Could we discuss the weather limitations for this training session?','discuss|weather|limitations','Podemos discutir os limites meteorológicos desta sessão?']],[
['forecast','previsão'],['deteriorate','deteriorar-se / piorar'],['low cloud','nuvens baixas'],['limitations','limitações']]],
['briefing','Post-flight debrief','Conversa com o instrutor sobre o que correu bem e o que podes melhorar.','Instructor',[
['How do you think the session went?','Overall, I think it went well, although I struggled with some instructions.','overall|struggled|instructions','No geral correu bem, embora tenha tido dificuldades com algumas instruções.'],
['What would you do differently next time?','I would ask for clarification earlier and speak more slowly.','clarification|earlier|slowly','Pediria esclarecimentos mais cedo e falaria mais devagar.'],
['What should we focus on in the next session?','I would like to practise listening and responding more confidently.','practise|listening|confidently','Gostaria de praticar a compreensão oral e responder com mais confiança.']],[
['overall','no geral'],['struggle with','ter dificuldade com'],['clarification','esclarecimento'],['next time','da próxima vez']]],
['aviation','At the operations desk','Chegas a uma escola de voo e precisas de localizar a documentação.','Operations staff',[
['Good morning. How can I help you?','I am here for my training session. Could you tell me where to sign in?','training|sign|session','Estou aqui para a sessão de treino. Pode dizer-me onde me registo?'],
['Have you brought your pilot documents with you?','Yes, I have my licence and identification with me.','licence|identification|yes','Sim, tenho a licença e a identificação comigo.'],
['Your instructor is running a little late. Would you like a seat?','Thank you. Could you let me know when they arrive?','thank|let|arrive','Obrigado. Pode avisar-me quando chegar?']],[
['operations desk','balcão de operações'],['licence','licença'],['sign in','registar a chegada'],['running late','estar atrasado']]],
['aviation','Clarifying a message','Pratica inglês simples para explicar que não compreendeste uma mensagem numa simulação.','Training partner',[
['Did you understand the last message?','Not completely. Could you repeat the last part more slowly, please?','repeat|slowly|part','Não totalmente. Podes repetir a última parte mais devagar, por favor?'],
['Which part was unclear?','I understood the first sentence, but I missed the last few words.','understood|missed|words','Percebi a primeira frase, mas não apanhei as últimas palavras.'],
['Would you like to try it again?','Yes, please. I want to make sure I have understood correctly.','understood|correctly|sure','Sim, por favor. Quero garantir que compreendi corretamente.']],[
['unclear','pouco claro'],['repeat','repetir'],['missed','não apanhei / perdi'],['correctly','corretamente']]],
['aviation','Aircraft handover','Recebes informação sobre a aeronave de outro piloto.','Pilot',[
['Have you flown this aircraft before?','Yes, but I would appreciate a brief overview of any differences.','appreciate|overview|differences','Sim, mas agradecia um breve resumo das diferenças.'],
['There was a minor issue reported yesterday. Have you read the report?','Not yet. Could you show me the report and explain the issue?','report|explain|issue','Ainda não. Podes mostrar o relatório e explicar a questão?'],
['Do you have any other questions?','Yes. Is there anything else I should discuss with my instructor?','anything|discuss|instructor','Sim. Há mais alguma coisa que deva discutir com o instrutor?']],[
['handover','passagem de informação'],['overview','visão geral'],['minor issue','problema menor'],['reported','comunicado / reportado']]],
['aviation','Understanding airport information','Pergunta sobre instalações e horários numa visita ao aeródromo.','Airfield staff',[
['Are you looking for the pilot briefing room?','Yes, could you tell me where it is?','tell|where|yes','Sim, pode dizer-me onde fica?'],
['It is just beyond the main reception, on your left.','Thank you. Is the office open throughout the afternoon?','open|office|afternoon','Obrigado. O gabinete está aberto durante a tarde?'],
['It closes at five. Anything else you need?','Could you tell me where I can get a copy of the airfield information?','copy|airfield|information','Pode dizer-me onde consigo obter uma cópia da informação do aeródromo?']],[
['airfield','aeródromo'],['briefing room','sala de briefing'],['beyond','para lá de'],['throughout','durante todo']]],
['emergency','Describing an unusual indication','Treino de descrição verbal de uma anomalia fictícia com o instrutor, sem procedimentos operacionais.','Instructor',[
['What unusual indication did you notice in the simulation?','I noticed an unexpected warning and I am not sure what caused it.','warning|unexpected|caused','Notei um aviso inesperado e não sei bem o que o causou.'],
['Can you describe when it appeared?','It appeared a few moments ago and has been intermittent.','appeared|moments|intermittent','Apareceu há instantes e tem sido intermitente.'],
['What information would help us understand the problem?','I can describe the indication, when it started and whether it has changed.','describe|started|changed','Posso descrever a indicação, quando começou e se mudou.']],[
['warning','aviso'],['unexpected','inesperado'],['intermittent','intermitente'],['indication','indicação']]],
['emergency','Reporting a passenger feeling unwell','Explica a situação de um passageiro fictício indisposto em linguagem clara.','Crew member',[
['Can you tell me what has happened?','A passenger is feeling unwell and says they feel dizzy.','passenger|unwell|dizzy','Um passageiro está indisposto e diz sentir tonturas.'],
['When did the symptoms begin?','They said the symptoms began a few minutes ago.','symptoms|began|minutes','Disse que os sintomas começaram há alguns minutos.'],
['What details do you have at the moment?','The passenger is conscious, but I do not have any further information yet.','conscious|information|yet','O passageiro está consciente, mas ainda não tenho mais informações.']],[
['feeling unwell','sentir-se indisposto'],['dizzy','com tonturas'],['conscious','consciente'],['symptoms','sintomas']]],
['emergency','Explaining a technical problem','Simulação linguística: comunicas um problema técnico a um colega após uma sessão.','Engineering staff',[
['Could you describe the problem you experienced?','There was an unusual noise and a vibration that I had not noticed before.','noise|vibration|unusual','Houve um ruído estranho e uma vibração que não tinha notado antes.'],
['Was it constant or did it come and go?','It came and went, rather than being constant.','came|went|constant','Ia e vinha, em vez de ser constante.'],
['Can you provide any additional details?','I can explain when I first noticed it and what changed afterwards.','noticed|changed|afterwards','Posso explicar quando reparei pela primeira vez e o que mudou depois.']],[
['technical problem','problema técnico'],['vibration','vibração'],['constant','constante'],['additional details','pormenores adicionais']]],
['emergency','Requesting assistance','Pratica pedir ajuda e comunicar urgência num exercício em terra.','Training partner',[
['What is the nature of the problem?','We have encountered an unexpected problem and need assistance.','problem|unexpected|assistance','Deparámo-nos com um problema inesperado e precisamos de assistência.'],
['Can you tell me where you are?','We are near the training building, next to the main entrance.','near|training|entrance','Estamos perto do edifício de treino, junto à entrada principal.'],
['Is there anything else we need to know?','I can provide further details as soon as I have more information.','details|information|soon','Posso dar mais pormenores assim que tiver mais informação.']],[
['assistance','assistência / ajuda'],['nature of the problem','natureza do problema'],['encounter','deparar-se com'],['further details','mais pormenores']]],
['hotel','Checking in','Chegas ao hotel em Inglaterra após a viagem.','Receptionist',[
['Good evening. Welcome to the hotel. Do you have a reservation?','Yes, I have a reservation for two nights under the name Taylor.','reservation|name|nights','Sim, tenho uma reserva para duas noites em nome de Taylor.'],
['May I see your ID and booking confirmation, please?','Of course. Here is my passport and my booking confirmation.','passport|confirmation|here','Claro. Aqui está o meu passaporte e a confirmação da reserva.'],
['Breakfast is served from seven. Is there anything else you need?','Could you tell me what time check-out is, please?','check-out|time|please','Pode dizer-me a que horas é o check-out, por favor?']],[
['reservation','reserva'],['booking confirmation','confirmação da reserva'],['check-out','saída do hotel'],['served','servido']]],
['hotel','A problem with the room','O quarto está frio e precisas de falar com a receção.','Receptionist',[
['Good evening. Reception speaking. How can I help?','The heating in my room does not seem to be working.','heating|room|working','O aquecimento do meu quarto parece não estar a funcionar.'],
['I’m sorry about that. Have you tried adjusting the thermostat?','Yes, but the room is still quite cold.','room|cold|still','Sim, mas o quarto continua bastante frio.'],
['I can send someone to have a look. Is that convenient?','Yes, thank you. Could they come as soon as possible?','thank|soon|possible','Sim, obrigado. Pode vir alguém assim que possível?']],[
['heating','aquecimento'],['thermostat','termóstato'],['convenient','conveniente'],['as soon as possible','assim que possível']]],
['hotel','Extending your stay','O teu treino foi prolongado e precisas de mais uma noite.','Receptionist',[
['When were you originally planning to check out?','I was planning to check out on Friday.','check|Friday|planning','Planeava sair na sexta-feira.'],
['Would you like to extend your booking by one night?','Yes, if a room is available, I would like to stay another night.','available|stay|night','Sim, se houver quarto disponível, gostaria de ficar mais uma noite.'],
['There is an additional charge. Shall I confirm it?','Could you tell me the total cost before confirming?','total|cost|confirming','Pode dizer-me o custo total antes de confirmar?']],[
['extend your stay','prolongar a estadia'],['available','disponível'],['additional charge','custo adicional'],['total cost','custo total']]],
['hotel','Early departure','Organiza a saída do hotel para chegar cedo ao treino.','Receptionist',[
['What time will you be leaving tomorrow morning?','I need to leave around six in the morning.','leave|six|morning','Preciso de sair por volta das seis da manhã.'],
['Would you like us to arrange a taxi?','Yes, please. Could you book it for half past five?','book|five|please','Sim, por favor. Pode marcá-lo para as cinco e meia?'],
['Breakfast will not be available that early. Would you like a packed breakfast?','That would be very helpful, thank you.','helpful|thank|would','Isso seria muito útil, obrigado.']],[
['arrange','organizar'],['half past five','cinco e meia'],['packed breakfast','pequeno-almoço para levar'],['departure','partida']]],
['daily','Ordering at a café','Pede uma refeição num café britânico.','Café staff',[
['Hi there. What can I get you?','Could I have a tea and a cheese sandwich, please?','tea|sandwich|please','Pode dar-me um chá e uma sandes de queijo, por favor?'],
['Would you like to eat in or take away?','I would like to eat in, please.','eat|in|please','Gostaria de comer aqui, por favor.'],
['Anything else for you today?','No, that is everything, thank you. Could I pay by card?','card|pay|thank','Não, é tudo, obrigado. Posso pagar com cartão?']],[
['eat in','consumir no local'],['take away','levar'],['pay by card','pagar com cartão'],['anything else','mais alguma coisa']]],
['daily','Taking the train','Compras um bilhete de comboio para ir para a escola de voo.','Station staff',[
['Where are you travelling to today?','I would like a return ticket to Oxford, please.','return|ticket|Oxford','Queria um bilhete de ida e volta para Oxford, por favor.'],
['Are you travelling during peak hours?','I am travelling now and coming back this evening.','travelling|back|evening','Vou agora e regresso esta noite.'],
['Your train leaves from platform three. Do you need anything else?','Could you tell me how long the journey takes?','long|journey|takes','Pode dizer-me quanto tempo demora a viagem?']],[
['return ticket','bilhete de ida e volta'],['peak hours','horas de ponta'],['platform','plataforma / cais'],['journey','viagem']]],
['daily','Asking for directions','Estás numa cidade inglesa e procuras a estação.','Local resident',[
['Hello. Are you looking for somewhere in particular?','Yes, could you tell me how to get to the railway station?','station|railway|get','Sim, pode dizer-me como chegar à estação ferroviária?'],
['Go straight ahead and turn right after the traffic lights.','Thank you. Is it within walking distance?','walking|distance|thank','Obrigado. Fica a uma distância que se possa fazer a pé?'],
['Yes, it should take about ten minutes.','Brilliant, thanks very much for your help.','thanks|help|brilliant','Ótimo, muito obrigado pela ajuda.']],[
['straight ahead','sempre em frente'],['traffic lights','semáforos'],['walking distance','distância a pé'],['brilliant','ótimo / excelente']]],
['daily','At the supermarket','Procura produtos e paga as compras.','Shop assistant',[
['Can I help you find anything?','Yes, where can I find the toiletries, please?','toiletries|find|where','Sim, onde encontro os artigos de higiene, por favor?'],
['They are in aisle four, next to the medicines.','Thank you. Do you also sell travel adapters?','travel|adapters|sell','Obrigado. Também vendem adaptadores de viagem?'],
['Yes, they are near the checkout.','Great. Could I have a receipt, please?','receipt|please|have','Ótimo. Pode dar-me um recibo, por favor?']],[
['toiletries','artigos de higiene'],['aisle','corredor'],['checkout','caixa de pagamento'],['receipt','recibo']]],
['conversation','Meeting new people','Conheces um colega britânico durante uma pausa.','New colleague',[
['Hi! I’m James. Whereabouts are you from?','Nice to meet you. I am from Portugal.','meet|Portugal|from','Prazer em conhecer-te. Sou de Portugal.'],
['What brings you to England?','I am here for flight training and to improve my English.','flight|training|English','Estou cá para formação de voo e para melhorar o meu inglês.'],
['Have you had a chance to explore the area yet?','Not much yet. Do you have any recommendations?','recommendations|yet|much','Ainda não muito. Tens alguma recomendação?']],[
['whereabouts','de que parte / zona'],['what brings you','o que te traz'],['explore','explorar'],['recommendations','recomendações']]],
['conversation','Small talk about the weather','Mantém uma conversa breve e natural com um colega.','Colleague',[
['Lovely weather today, isn’t it?','Yes, it is much brighter than yesterday.','brighter|yesterday|yes','Sim, está muito mais luminoso do que ontem.'],
['Does it get this cold in Portugal?','It depends on the region, but it is usually a bit warmer where I live.','depends|warmer|region','Depende da região, mas costuma ser um pouco mais quente onde vivo.'],
['Are you getting used to life here?','Yes, I am slowly getting used to the weather and the accent.','used|weather|accent','Sim, estou lentamente a habituar-me ao tempo e ao sotaque.']],[
['lovely','agradável'],['brighter','mais luminoso'],['get used to','habituar-se a'],['accent','sotaque']]],
['conversation','Making plans','Combina sair para jantar com colegas.','Colleague',[
['Fancy grabbing something to eat after training?','That sounds great. What time were you thinking?','great|time|thinking','Parece ótimo. Em que horário estavas a pensar?'],
['How about half past six?','That works for me. Where shall we meet?','works|where|meet','Por mim está bem. Onde nos encontramos?'],
['Let’s meet outside the main entrance.','Perfect. I will see you there at half past six.','see|six|there','Perfeito. Vejo-te lá às seis e meia.']],[
['fancy','apetecer / querer'],['grab something to eat','ir comer qualquer coisa'],['that works for me','por mim está bem'],['shall we','vamos / havemos de']]],
['conversation','Asking for clarification','Treina formas naturais de ultrapassar um mal-entendido.','Colleague',[
['Did you manage to sort out your accommodation?','Sorry, what do you mean by sort out?','sorry|mean|sort','Desculpa, o que queres dizer com sort out?'],
['I mean, have you arranged somewhere to stay?','Oh, I see. Yes, I have booked a hotel near the airport.','booked|hotel|airport','Ah, percebo. Sim, reservei um hotel perto do aeroporto.'],
['Great! Let me know if you need a hand with anything else.','Thanks, I really appreciate your help.','thanks|appreciate|help','Obrigado, agradeço muito a tua ajuda.']],[
['sort out','resolver / tratar de'],['arrange','organizar'],['need a hand','precisar de ajuda'],['appreciate','agradecer / valorizar']]]
];
// Transforma os registos num modelo de dados legível pela aplicação.
window.LESSONS = window.LESSONS.map((l,i)=>({id:i,category:l[0],title:l[1],context:l[2],role:l[3],turns:l[4].map(t=>({prompt:t[0],answer:t[1],keywords:t[2].split('|'),translation:t[3]})),words:l[5].map(w=>({en:w[0],pt:w[1]}))}));
// O plano revê os mesmos contextos em modalidades diferentes para favorecer a repetição espaçada.
window.WEEKS = [
{name:'Começar com confiança',focus:'Bases e chegada ao Reino Unido',lessons:[20,12,16,4,0,21,5]},
{name:'Inglês no dia a dia',focus:'Mobilidade, alojamento e autonomia',lessons:[17,18,19,13,22,14,23]},
{name:'Ambiente aeronáutico',focus:'Compreender e comunicar com a equipa',lessons:[1,6,7,2,0,5,3]},
{name:'Linguagem de anomalias',focus:'Descrever problemas sem ambiguidades',lessons:[8,10,9,11,5,2,3]},
{name:'Ouvir com atenção',focus:'Escuta e compreensão de detalhes',lessons:[15,7,16,0,13,17,8]},
{name:'Falar com naturalidade',focus:'Respostas e conversas espontâneas',lessons:[21,22,23,20,1,6,10]},
{name:'Fluência em contexto',focus:'Frases mais claras e precisas',lessons:[2,3,11,14,19,9,4]},
{name:'Preparação final',focus:'Revisão e simulações integradas',lessons:[0,12,5,8,17,23,3]}
];

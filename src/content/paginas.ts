// Textos das páginas de serviço e de nicho. Mapas de ganchos aprovados em 01/12/2026: conteudo/paginas/<pagina>/ganchos.json
// Regras: sem preço, sem prometer 1º lugar no Google nem resultado numérico, a AW3S configura tudo, a IA não finge ser humana
// e não faz diagnóstico (saúde), Google Agenda no plano Pro. Loja virtual entra como tipo oferecido, sem caso de portfólio.
import { site } from "./site";

const whats = (texto: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;

export const criacaoDeSites = {
  seo: {
    title: "Agência de criação de sites profissionais para empresas",
    description:
      "Agência de criação de sites profissionais para empresas de todos os segmentos: site institucional, landing page, página de vendas e loja virtual. Design exclusivo, rápido no celular e preparado para o Google. A AW3S cuida de tudo.",
  },
  hero: {
    kicker: "Criação de sites",
    titulo: "Agência de criação de sites profissionais para empresas de todos os segmentos",
    texto: "Antes de ligar, o cliente pesquisa. O seu site é a primeira impressão de quem ainda não te conhece, e ela decide se você é a escolha.",
    cta: "Fale com um especialista",
    whats: whats("Olá! Vim pelo site da AW3S e quero saber mais sobre a criação de um site para a minha empresa."),
    whatsTexto: "Chamar no WhatsApp",
  },
  problema: {
    kicker: "O problema",
    titulo: "Site que não passa confiança espanta cliente",
    texto: "Mesmo quando o seu serviço é o melhor da região. Os três cenários mais comuns:",
    itens: [
      { titulo: "Sem site", texto: "O cliente pesquisa e não encontra nada. Para ele, é como se a empresa não existisse." },
      { titulo: "Site velho e lento", texto: "Demora para abrir, quebra no celular e passa a impressão de empresa descuidada." },
      { titulo: "Bonito, mas sem contato", texto: "O visitante olha, gosta e vai embora, porque não há um caminho claro para falar com você." },
    ],
  },
  entrega: {
    kicker: "O que entregamos",
    titulo: "Um site feito para a sua empresa, pensado para virar contato",
    itens: [
      { titulo: "Design exclusivo", texto: "Criado do zero para a sua marca e o seu segmento. Nada de modelo pronto." },
      { titulo: "Rápido no celular", texto: "A maioria dos clientes chega pelo celular. O site abre rápido e funciona bem em qualquer tela." },
      { titulo: "Caminho para o contato", texto: "Botão de WhatsApp, formulário e chamadas claras em cada parte da página." },
      { titulo: "Pronto para o Google", texto: "SEO desde o primeiro dia e dados estruturados para o Google entender o que você faz." },
    ],
  },
  tipos: {
    titulo: "Do comércio do bairro à indústria",
    grupos: [
      { nome: "Tipos de site", itens: ["Site institucional", "Landing page", "Página de vendas", "Loja virtual"] },
      {
        nome: "Segmentos",
        itens: ["Comércio e varejo", "Serviços", "Indústria", "Profissionais liberais", "Restaurantes e eventos", "Construção e reforma", "Saúde e estética"],
      },
    ],
  },
  processo: {
    kicker: "Como trabalhamos",
    titulo: "Você conta como a sua empresa funciona. A AW3S cuida do resto",
    texto: "De ponta a ponta, com um especialista responsável por cada etapa.",
    itens: [
      { titulo: "Diagnóstico", texto: "Entendemos o seu negócio, o seu público e como o mercado enxerga a sua marca hoje." },
      { titulo: "Estratégia", texto: "Definimos as páginas, as mensagens e o caminho que leva o visitante até o contato." },
      { titulo: "Criação", texto: "Design, textos e desenvolvimento, com prévia para você aprovar antes de publicar." },
      { titulo: "Lançamento e acompanhamento", texto: "Colocamos no ar, conectamos ao Google e ajustamos o que for preciso." },
    ],
  },
  atende: {
    titulo: "O site traz o cliente. Quem responde no WhatsApp?",
    texto: "De nada adianta o site trazer o contato se ninguém responde. Com o Atende+, da AW3S, uma IA atende o WhatsApp da sua empresa na hora, 24 horas, e marca na sua agenda.",
    link: "Conheça o Atende+",
  },
  faq: {
    kicker: "Perguntas frequentes",
    titulo: "As dúvidas de quem vai fazer, ou refazer, o site da empresa",
    itens: [
      { p: "Quanto tempo leva para o site ficar pronto?", r: "Depende do tamanho do projeto. O prazo é combinado no diagnóstico, antes de começar, e você acompanha cada etapa." },
      { p: "Eu preciso escrever os textos?", r: "Não. A AW3S escreve os textos com você, a partir do que a sua empresa faz e de como o seu cliente procura." },
      { p: "O site funciona bem no celular?", r: "Sim. Todos os sites são feitos primeiro para o celular, que é por onde a maioria dos clientes chega." },
      { p: "O site aparece no Google?", r: "O site já sai preparado para o Google, com SEO técnico e dados estruturados. Ninguém pode garantir uma posição, mas fazemos o trabalho do jeito que o Google pede." },
      { p: "Vocês fazem loja virtual?", r: "Sim. Além de site institucional, landing page e página de vendas, a AW3S cria lojas virtuais sob medida para o seu negócio." },
      { p: "Quanto custa um site?", r: "Cada projeto é sob medida. O valor é apresentado na conversa com um especialista, depois de entendermos o que a sua empresa precisa." },
    ],
  },
  final: {
    titulo: "O seu site é a primeira impressão de quem ainda não te conhece",
    texto: "Fale com um especialista e veja como o site da sua empresa pode ficar.",
  },
};

export const seo = {
  seo: {
    title: "SEO para aparecer no Google e na resposta da IA",
    description:
      "SEO para empresas aparecerem quando o cliente procura: site técnico, conteúdo, Perfil da Empresa no Google e dados estruturados para o Google e a resposta da IA entenderem o seu negócio. Peça um diagnóstico.",
  },
  hero: {
    kicker: "SEO · Google e IA",
    titulo: "SEO para a sua empresa aparecer no Google e na resposta da IA",
    texto: "O Google mudou: quando alguém pesquisa o que você vende, uma IA escreve a resposta no topo da página. Quase ninguém desce até os links.",
    cta: "Peça um diagnóstico",
    whats: whats("Olá! Vim pelo site da AW3S e quero um diagnóstico de como a minha empresa aparece no Google."),
    whatsTexto: "Chamar no WhatsApp",
    busca: "marmoraria perto de mim",
  },
  problema: {
    kicker: "O problema",
    titulo: "Quem não aparece quando o cliente procura, não existe para ele",
    texto: "Se a resposta que aparece é do seu concorrente, você perdeu o cliente antes de ele saber que você existe.",
    itens: [
      { titulo: "A resposta vem pronta", texto: "A IA do Google resume as opções no topo. Quem não está ali dificilmente é visto." },
      { titulo: "Poucas páginas, poucas chances", texto: "Site com uma página só não disputa as buscas dos seus serviços." },
      { titulo: "O Google não te entende", texto: "Sem dados estruturados e conteúdo claro, o Google não sabe o que você faz nem onde atende." },
    ],
  },
  frentes: {
    kicker: "O que fazemos",
    titulo: "Fazemos o Google e a IA entenderem a sua empresa",
    texto: "O que você faz, onde atende e por que é uma boa escolha.",
    itens: [
      { titulo: "Site rápido e técnico", texto: "Velocidade, celular, endereços e estrutura que o Google consegue ler sem esforço." },
      { titulo: "Conteúdo que responde", texto: "Páginas e artigos que respondem o que o seu cliente pergunta antes de comprar." },
      { titulo: "Perfil da Empresa no Google", texto: "Informações, fotos e categorias certas para aparecer nas buscas da região." },
      { titulo: "Dados estruturados", texto: "A linguagem que o Google e as respostas de IA usam para entender e citar negócios." },
    ],
  },
  diagnostico: {
    kicker: "Diagnóstico",
    titulo: "Começamos pelo que o Google enxerga hoje",
    texto: "Um exemplo real, do nosso próprio site, em dezembro de 2026:",
    itens: [
      { titulo: "Técnica nota 95 a 100", texto: "No PageSpeed do Google, o site já era rápido e bem feito." },
      { titulo: "Só 2 páginas no Google", texto: "Pouco conteúdo para o Google mostrar nas buscas dos serviços." },
      { titulo: "Fora das buscas certas", texto: "Aparecia para o nome da empresa, mas não para os serviços que ela vende." },
    ],
    rodape: "Daí saiu o plano: páginas por serviço, dados estruturados e conteúdo. É o mesmo diagnóstico que fazemos para a sua empresa.",
  },
  honestidade: {
    kicker: "Sem promessa vazia",
    titulo: "O que dá para garantir em SEO",
    ruim: { titulo: "O que ninguém pode prometer", itens: ["1º lugar garantido no Google", "Resultado em poucos dias", "Truques que o Google pune depois"] },
    bom: { titulo: "O que a AW3S garante", itens: ["Diagnóstico claro do que falta", "Trabalho contínuo, do jeito que o Google pede", "Páginas certas para as buscas certas", "Relatório do que foi feito e do que mudou"] },
  },
  faq: {
    kicker: "Perguntas frequentes",
    titulo: "O que perguntam antes de investir em SEO",
    itens: [
      { p: "Quanto tempo leva para ver resultado?", r: "SEO é trabalho de meses, não de dias. O Google precisa encontrar, entender e confiar no conteúdo novo. No diagnóstico mostramos o que dá para esperar no seu caso." },
      { p: "Preciso de um site novo?", r: "Nem sempre. Muitas vezes dá para melhorar o site atual. O diagnóstico mostra se vale ajustar ou refazer." },
      { p: "O que é a resposta da IA do Google?", r: "É a caixa \"Visão geral criada por IA\" que aparece no topo de muitas buscas. Ela resume as opções, e as empresas citadas ali ganham a atenção de quem pesquisa." },
      { p: "Vocês cuidam do Perfil da Empresa no Google?", r: "Sim. Ajustamos informações, categorias e fotos, que pesam muito nas buscas da sua região." },
      { p: "Quanto custa?", r: "Depende do tamanho do trabalho. O valor é apresentado depois do diagnóstico, na conversa com um especialista." },
    ],
  },
  final: {
    titulo: "Quem não aparece quando o cliente procura, não existe para ele",
    texto: "Peça o diagnóstico e veja como a sua empresa aparece no Google hoje.",
  },
};

export const nichos = {
  "clinicas-de-estetica": {
    seo: {
      title: "Atendimento no WhatsApp com IA para clínicas de estética",
      description:
        "Atende+ da AW3S para clínicas de estética: a IA responde as clientes no WhatsApp enquanto você atende na maca, tira dúvidas sobre procedimentos e marca na sua agenda. A AW3S configura tudo.",
    },
    hero: {
      kicker: "Atende+ · Clínicas de estética",
      titulo: "Atendimento no WhatsApp com IA para clínicas de estética",
      texto: "Quantas clientes perguntaram o valor e sumiram porque você estava com alguém na maca? Enquanto você atende, o seu WhatsApp continua atendendo.",
      whats: whats("Oi, Sofia! Tenho uma clínica de estética e quero ver como você atenderia as minhas clientes."),
      whatsTexto: "Converse com a Sofia agora",
      nota: "A Sofia é a assistente de IA da AW3S. Converse com ela e veja o Atende+ funcionando.",
      nomeChat: "Sua clínica de estética",
      conversa: [
        { de: "cliente" as const, hora: "14:12", texto: "Oi! Quanto fica a limpeza de pele? Tem horário sábado?" },
        { de: "ia" as const, hora: "14:12", texto: "Oi! A limpeza de pele leva cerca de 1 hora 😊 No sábado tenho 9h ou 11h. Quer que eu reserve?" },
        { de: "cliente" as const, hora: "14:13", texto: "11h, por favor!" },
        { de: "ia" as const, hora: "14:13", texto: "Reservado para sábado às 11h ✅ Te mandei a confirmação por e-mail." },
      ],
    },
    dor: {
      kicker: "O dia a dia da clínica",
      titulo: "Você não pode largar a cliente na maca para responder o WhatsApp",
      texto: "E a cliente nova não espera. Enquanto você atende na maca, o seu WhatsApp continua atendendo.",
      itens: [
        { titulo: "Entre um procedimento e outro", texto: "O celular vibra no bolso, as mensagens acumulam e a resposta só sai horas depois." },
        { titulo: "Pergunta de valor sem resposta", texto: "Quem pergunta o preço e não recebe resposta logo, pergunta na clínica ao lado." },
        { titulo: "Fora do horário", texto: "Muita cliente chama à noite e no fim de semana, quando a clínica está fechada." },
      ],
    },
    como: {
      kicker: "Como a IA responde",
      titulo: "Sobre os seus procedimentos, com as informações que você passou",
      itens: [
        { titulo: "Procedimentos e valores", texto: "Fala de duração e valores só dos procedimentos que você cadastrou e autorizou." },
        { titulo: "Cuidados antes e depois", texto: "Passa as orientações de preparo e pós que você definiu para cada procedimento." },
        { titulo: "Horários e avaliação", texto: "Oferece os horários livres da sua Google Agenda e marca a avaliação ou o procedimento." },
        { titulo: "Confirmação", texto: "Envia o convite e o e-mail de confirmação para a cliente." },
      ],
      rodape: "O que precisa do seu olhar, a IA passa para você com um resumo: dúvida delicada, reclamação ou pedido fora do padrão.",
    },
    implantacao: {
      kicker: "Implantação",
      titulo: "Você não precisa configurar nada",
      texto: "A AW3S monta tudo com você.",
      itens: [
        { titulo: "Cadastramos seus procedimentos", texto: "Duração, valores, preparo e cuidados, do jeito que você atende." },
        { titulo: "Ligamos a agenda", texto: "O WhatsApp da clínica e a sua Google Agenda conectados ao Atende+." },
        { titulo: "Ajustamos com você", texto: "Nos primeiros dias, refinamos as respostas com base nas conversas reais." },
      ],
    },
    faq: {
      kicker: "Perguntas frequentes",
      titulo: "As dúvidas de quem tem clínica de estética",
      itens: [
        { p: "A IA fala os valores dos procedimentos?", r: "Só os que você cadastrar e autorizar. Se preferir não informar valores pelo WhatsApp, ela convida a cliente para uma avaliação." },
        { p: "E se a cliente perguntar algo técnico de saúde?", r: "A IA não dá orientação de saúde. Ela passa a conversa para você ou para a sua equipe, com um resumo do que a cliente perguntou." },
        { p: "A IA finge ser uma pessoa?", r: "Não. Se perguntarem, ela diz que é a assistente virtual da clínica, e você pode assumir a conversa quando quiser." },
        { p: "Funciona com a minha agenda?", r: "Sim, com a Google Agenda, no plano Pro. A IA oferece os horários livres reais e marca direto." },
        { p: "Quanto custa?", r: "Depende do tamanho da clínica. O valor é apresentado na conversa com um especialista da AW3S." },
      ],
    },
    final: {
      titulo: "Enquanto você atende na maca, o seu WhatsApp continua atendendo",
      texto: "Converse com a Sofia agora e veja como ela atenderia as suas clientes.",
    },
  },
  "clinicas-odontologicas": {
    seo: {
      title: "Atendimento no WhatsApp com IA para clínicas odontológicas",
      description:
        "Atende+ da AW3S para clínicas odontológicas e dentistas: a IA responde os pacientes no WhatsApp na hora, tira dúvidas e marca a avaliação na sua agenda. Diagnóstico é com você. A AW3S configura tudo.",
    },
    hero: {
      kicker: "Atende+ · Clínicas odontológicas",
      titulo: "Atendimento no WhatsApp com IA para clínicas odontológicas",
      texto: "O paciente chama quando sente dor, não quando a recepção está livre. Paciente que não é respondido procura outro dentista.",
      whats: whats("Oi, Sofia! Tenho uma clínica odontológica e quero ver como você atenderia os meus pacientes."),
      whatsTexto: "Converse com a Sofia agora",
      nota: "A Sofia é a assistente de IA da AW3S. Converse com ela e veja o Atende+ funcionando.",
      nomeChat: "Sua clínica odontológica",
      conversa: [
        { de: "cliente" as const, hora: "21:06", texto: "Boa noite, estou com dor de dente. Tem horário amanhã?" },
        { de: "ia" as const, hora: "21:06", texto: "Boa noite! Sinto muito pela dor. Amanhã tenho 8h30 ou 13h para avaliação. Qual prefere?" },
        { de: "cliente" as const, hora: "21:07", texto: "8h30" },
        { de: "ia" as const, hora: "21:07", texto: "Marcado amanhã às 8h30 ✅ Avisei a equipe e te mandei a confirmação por e-mail." },
      ],
    },
    dor: {
      kicker: "O dia a dia da clínica",
      titulo: "Paciente que não é respondido procura outro dentista",
      texto: "E quem marca a avaliação com o concorrente dificilmente volta.",
      itens: [
        { titulo: "Mãos ocupadas", texto: "Durante o atendimento, ninguém consegue parar para responder o WhatsApp." },
        { titulo: "Recepção sobrecarregada", texto: "Telefone, balcão e WhatsApp ao mesmo tempo. Algum deles fica para depois." },
        { titulo: "Dor não tem horário", texto: "Muitos pacientes chamam à noite e no fim de semana, quando a clínica está fechada." },
      ],
    },
    como: {
      kicker: "Como a IA responde",
      titulo: "Ela acolhe o paciente e marca a avaliação na sua agenda",
      itens: [
        { titulo: "Horário de avaliação", texto: "Oferece os horários livres reais da sua Google Agenda e marca na hora." },
        { titulo: "Como é a primeira consulta", texto: "Explica o que acontece na avaliação, com as informações que você passou." },
        { titulo: "Endereço e pagamento", texto: "Informa localização e as formas de pagamento que você cadastrou." },
        { titulo: "Confirmação", texto: "Envia o convite e o e-mail de confirmação para o paciente." },
      ],
      rodape: "Diagnóstico é com você. A IA não faz orientação clínica: dor forte ou dúvida clínica vão para a equipe, com um resumo.",
    },
    implantacao: {
      kicker: "Implantação",
      titulo: "Você não precisa configurar nada",
      texto: "A AW3S monta tudo com você.",
      itens: [
        { titulo: "Cadastramos seus tratamentos", texto: "Avaliação, tratamentos, regras de agenda e o jeito de falar da clínica." },
        { titulo: "Ligamos a agenda", texto: "O WhatsApp da clínica e a sua Google Agenda conectados ao Atende+." },
        { titulo: "Ajustamos com você", texto: "Nos primeiros dias, refinamos as respostas com base nas conversas reais." },
      ],
    },
    faq: {
      kicker: "Perguntas frequentes",
      titulo: "As dúvidas de quem tem clínica odontológica",
      itens: [
        { p: "A IA dá diagnóstico ou orientação clínica?", r: "Não. Ela acolhe o paciente, marca a avaliação e passa para a equipe qualquer dúvida clínica, com um resumo." },
        { p: "E se for uma urgência?", r: "Ela encaminha para a sua equipe na hora, com o resumo do que o paciente relatou, seguindo a regra de urgência que você definir." },
        { p: "A IA finge ser uma pessoa?", r: "Não. Se perguntarem, ela diz que é a assistente virtual da clínica, e a equipe pode assumir a conversa quando quiser." },
        { p: "Funciona com a minha agenda?", r: "Sim, com a Google Agenda, no plano Pro. A IA oferece os horários livres reais e marca direto." },
        { p: "Quanto custa?", r: "Depende do tamanho da clínica. O valor é apresentado na conversa com um especialista da AW3S." },
      ],
    },
    final: {
      titulo: "Paciente que não é respondido procura outro dentista",
      texto: "Converse com a Sofia agora e veja como ela atenderia os seus pacientes.",
    },
  },
};

// /desenvolvimento-de-aplicativos/ — mapa aprovado em 02/12/2026 (conteudo/paginas/aplicativos/ganchos.json).
// Os apps da AW3S instalam direto no celular pelo navegador (PWA): nenhum está nas lojas, não prometer Google Play/App Store.
export const aplicativos = {
  seo: {
    title: "Desenvolvimento de aplicativos sob medida para empresas",
    description:
      "A AW3S cria aplicativos sob medida para empresas: agenda, equipe, clientes, IA e painel do dono, instalados direto no celular, sem loja. Veja apps no ar como Manias de Mulher, QChef, Dieta Fácil e Atende+.",
  },
  hero: {
    kicker: "Aplicativos sob medida",
    titulo: "Desenvolvimento de aplicativos sob medida para a sua empresa",
    texto: "Agenda, equipe, clientes e números do negócio num só lugar, no celular de quem precisa. Se a sua empresa ainda roda no caderno e no WhatsApp, ela cabe num aplicativo.",
    cta: "Fale com um especialista",
    whats: whats("Olá! Vim pelo site da AW3S e tenho uma ideia de aplicativo para a minha empresa."),
    whatsTexto: "Chamar no WhatsApp",
  },
  problema: {
    kicker: "O problema",
    titulo: "Cada informação perdida custa caro",
    texto: "Um cliente esquecido, um horário em dobro ou um valor cobrado errado. Os três sinais mais comuns:",
    itens: [
      { titulo: "Caderno e planilha", texto: "Cada um anota de um jeito, ninguém acha nada e a informação some quando mais precisa." },
      { titulo: "Grupo de WhatsApp", texto: "Avisos, fotos, agenda e cobranças misturados na mesma conversa, perdidos no meio das mensagens." },
      { titulo: "Dono sem visão", texto: "Quanto vendeu, quem atendeu, o que falta fazer: tudo depende de perguntar para alguém." },
    ],
  },
  portfolio: {
    kicker: "Portfólio",
    titulo: "Aplicativos que a AW3S colocou no ar",
    texto: "Cada um resolvendo um problema real, do salão de beleza à cozinha de casa.",
    itens: [
      { img: "manias-gestao", nome: "Manias de Mulher", tipo: "Gestão de centro estético", texto: "Agenda por colaboradora, clientes, tabela de valores com aprovação da dona, mural de avisos, fotos dos atendimentos e desempenho da equipe." },
      { img: "qchef", nome: "QChef", tipo: "Receitas com inteligência artificial", texto: "A pessoa diz o que tem na geladeira e a IA monta a receita, com passo a passo, cronômetro e foto." },
      { img: "dieta-facil", nome: "Dieta Fácil", tipo: "Rotina alimentar no celular", texto: "Cardápio do dia, metas de proteína e água, desafios diários e receitas rápidas, com progresso acompanhado." },
      { img: "atende", nome: "Atende+", tipo: "Atendimento com IA no WhatsApp + CRM", texto: "A IA atende o WhatsApp da empresa 24 horas, marca na agenda e organiza cada contato num CRM automático.", link: "/atendimento-whatsapp-ia/" },
    ],
  },
  entrega: {
    kicker: "O que entregamos",
    titulo: "Seu app no celular da equipe e dos clientes, sem complicação",
    itens: [
      { titulo: "Instala direto no celular", texto: "Pelo navegador, no iPhone e no Android, com ícone na tela inicial. Sem depender de loja de aplicativos." },
      { titulo: "Login e níveis de acesso", texto: "Cada pessoa vê o que precisa: a dona vê tudo, a equipe vê o seu dia." },
      { titulo: "Dados na nuvem", texto: "Tudo salvo e sincronizado, em qualquer aparelho, sem perder nada se o celular quebrar." },
      { titulo: "IA quando faz sentido", texto: "Receitas, respostas, resumos e sugestões automáticas onde elas economizam tempo de verdade." },
    ],
  },
  processo: {
    kicker: "Como trabalhamos",
    titulo: "Você aprova cada tela antes de uma linha de código",
    texto: "Se a sua empresa ainda roda no caderno e no WhatsApp, ela cabe num aplicativo. E você vê como ele fica antes de começar.",
    itens: [
      { titulo: "Diagnóstico", texto: "Entendemos a rotina da empresa, quem vai usar o app e o que precisa resolver primeiro." },
      { titulo: "Protótipo para aprovar", texto: "Desenhamos as telas, como nas pranchas do Manias de Mulher, e ajustamos com você." },
      { titulo: "Desenvolvimento", texto: "Programamos o app com login, banco de dados e as integrações combinadas." },
      { titulo: "Publicação e suporte", texto: "Colocamos no ar, ensinamos a equipe a instalar e acompanhamos o começo." },
    ],
  },
  faq: {
    kicker: "Perguntas frequentes",
    titulo: "O que perguntam antes de criar um aplicativo",
    itens: [
      { p: "Precisa estar na Google Play ou na App Store?", r: "Não. Os aplicativos da AW3S instalam direto no celular, pelo navegador, e ficam com ícone na tela inicial como qualquer app. Sem taxa de loja e sem esperar aprovação." },
      { p: "Funciona no iPhone e no Android?", r: "Sim. O mesmo aplicativo funciona nos dois, e também no computador." },
      { p: "Dá para ter inteligência artificial e WhatsApp no app?", r: "Sim. Já fazemos isso no QChef, que monta receitas com IA, e no Atende+, que atende o WhatsApp. O diagnóstico mostra onde faz sentido no seu caso." },
      { p: "Quanto tempo leva para ficar pronto?", r: "Depende do tamanho do app. O prazo é combinado no diagnóstico, e você acompanha cada etapa, começando pelo protótipo das telas." },
      { p: "Quanto custa um aplicativo?", r: "Cada app é sob medida. O valor é apresentado na conversa com um especialista, depois de entendermos o que a sua empresa precisa." },
    ],
  },
  final: {
    titulo: "Se a sua empresa ainda roda no caderno e no WhatsApp, ela cabe num aplicativo",
    texto: "Conte a sua ideia para um especialista e veja como o seu aplicativo pode ficar.",
  },
};

// Página regional: buscas "agência de marketing digital" e "agência na região". Mapa aprovado em 02/12/2026:
// conteudo/paginas/agencia-de-marketing-digital/ganchos.json. Cidades = área de cobertura do Perfil da Empresa no Google
// (endereço escondido, base em Francisco Morato). Não citar o endereço da base.
export const cidadesAtendidas = [
  "Francisco Morato", "Franco da Rocha", "Caieiras", "Cajamar", "Mairiporã",
  "Jundiaí", "Campo Limpo Paulista", "Várzea Paulista", "Itupeva", "Louveira", "Cabreúva", "Jarinu", "Atibaia",
  "São Paulo", "Guarulhos", "Osasco", "Barueri", "Santana de Parnaíba", "Pirapora do Bom Jesus",
];

export const agenciaMarketing = {
  seo: {
    title: "Agência de marketing digital na Grande SP e região de Jundiaí",
    description:
      "Agência de marketing digital para empresas da Grande São Paulo e da região de Jundiaí: criação de sites, SEO e Google, redes sociais, atendimento no WhatsApp com IA e aplicativos. Atendimento online e presencial. Fale com um especialista.",
  },
  hero: {
    kicker: "Agência de marketing digital",
    titulo: "Agência de marketing digital para empresas da Grande São Paulo e da região de Jundiaí",
    texto: "O cliente pesquisa, compara e chama no WhatsApp. A AW3S cuida de cada passo desse caminho, do Google até a resposta.",
    cta: "Fale com um especialista",
    whats: whats("Olá! Vim pelo site da AW3S e quero conversar sobre o marketing digital da minha empresa."),
    whatsTexto: "Chamar no WhatsApp",
    caminho: [
      { titulo: "Pesquisa no Google", texto: "agência de marketing perto de mim" },
      { titulo: "Encontra o seu site", texto: "rápido, claro e confiável" },
      { titulo: "Chama no WhatsApp", texto: "e é respondido na hora" },
      { titulo: "Vira cliente", texto: "horário marcado na agenda" },
    ],
  },
  problema: {
    kicker: "O problema",
    titulo: "Marketing que não vira cliente é só enfeite",
    texto: "O que importa é o cliente encontrar a sua empresa, confiar e chamar. Onde o caminho costuma quebrar:",
    itens: [
      { titulo: "Post bonito, nenhum cliente novo", texto: "A página fica bonita, mas ninguém pergunta preço nem pede orçamento." },
      { titulo: "Site que ninguém encontra", texto: "O cliente pesquisa o que você vende e quem aparece é o concorrente." },
      { titulo: "Contato sem resposta", texto: "A mensagem chega fora de hora, demora para ser respondida e o cliente fecha com outro." },
    ],
  },
  frentes: {
    kicker: "O que fazemos",
    titulo: "Uma agência só para o caminho inteiro",
    texto: "Ser encontrado, passar confiança e responder na hora. Cada frente conversa com as outras.",
    itens: [
      { titulo: "Criação de sites", texto: "Site institucional, landing page e loja virtual, com design exclusivo e feito para virar contato.", href: "/criacao-de-sites/" },
      { titulo: "SEO e Google", texto: "Site técnico, conteúdo e Perfil da Empresa no Google para aparecer nas buscas da região.", href: "/seo/" },
      { titulo: "Redes sociais e conteúdo", texto: "Posts, Reels e campanhas no Instagram e no Facebook, pensados para levar ao contato.", href: null },
      { titulo: "Atendimento no WhatsApp com IA", texto: "Com o Atende+, a IA responde o cliente na hora, 24 horas, e marca na sua agenda.", href: "/atendimento-whatsapp-ia/" },
      { titulo: "Aplicativos sob medida", texto: "Aplicativos para celular e sistemas web quando o negócio pede mais que um site.", href: "/desenvolvimento-de-aplicativos/" },
    ],
  },
  regiao: {
    kicker: "Onde atendemos",
    titulo: "Somos da região e atendemos de perto",
    texto: "Atendimento online e presencial nas cidades da Grande São Paulo e da região de Jundiaí. Para o restante do Brasil, por videochamada e WhatsApp.",
    nota: "Não encontrou a sua cidade? Atendemos online em todo o Brasil.",
  },
  processo: {
    kicker: "Como trabalhamos",
    titulo: "Você conta como a sua empresa funciona. A AW3S cuida do resto",
    texto: "Com prévia para você aprovar antes de qualquer coisa ir ao ar.",
    itens: [
      { titulo: "Diagnóstico", texto: "Vemos como a sua empresa aparece hoje: Google, site, redes e atendimento." },
      { titulo: "Plano", texto: "Definimos o que fazer primeiro, onde está a maior perda de clientes." },
      { titulo: "Execução", texto: "Site, conteúdo, Google e atendimento feitos pela equipe da AW3S." },
      { titulo: "Acompanhamento", texto: "Medimos, ajustamos e mostramos o que foi feito e o que mudou." },
    ],
  },
  faq: {
    kicker: "Perguntas frequentes",
    titulo: "O que perguntam antes de contratar uma agência",
    itens: [
      { p: "Vocês atendem a minha cidade?", r: "Atendemos online e presencialmente na Grande São Paulo e na região de Jundiaí, de Francisco Morato a Atibaia, de Osasco a Guarulhos. Para outras cidades, o atendimento é por videochamada e WhatsApp, em todo o Brasil." },
      { p: "Preciso ir até a agência?", r: "Não. As reuniões podem ser online ou presenciais, como for melhor para você." },
      { p: "Vocês fazem redes sociais?", r: "Sim. Cuidamos de conteúdo e redes sociais, como posts, Reels e campanhas, ligados ao site e ao atendimento, para que o interesse vire contato." },
      { p: "Quanto custa?", r: "Cada empresa precisa de uma combinação diferente. O valor é apresentado depois do diagnóstico, na conversa com um especialista." },
      { p: "Em quanto tempo vejo resultado?", r: "Depende da frente. Um site novo ou o atendimento com IA mudam o dia a dia logo; Google e redes sociais são trabalho de meses. No diagnóstico mostramos o que dá para esperar no seu caso, sem promessa vazia." },
    ],
  },
  final: {
    titulo: "Marketing que não vira cliente é só enfeite",
    texto: "Peça um diagnóstico e veja onde a sua empresa está perdendo cliente hoje.",
  },
};

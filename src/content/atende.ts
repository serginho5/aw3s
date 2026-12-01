// Página /atendimento-whatsapp-ia/ — Atende+Empresas, produto da AW3S.
// Mapa de ganchos aprovado em 01/12/2026: conteudo/paginas/atendimento-whatsapp-ia/ganchos.json
// Frase-mãe: "Quem responde primeiro fica com o cliente."
// Regras da marca: sem preço, sem teste grátis, a AW3S configura tudo, sem resultado numérico prometido,
// a IA não finge ser humana. Integração com a Google Agenda: plano Pro.
import { site } from "./site";

export const atendeWhatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Oi, Sofia! Vim pelo site da AW3S e quero ver como você atenderia os meus clientes.",
)}`;

export const atende = {
  seo: {
    title: "Atendimento no WhatsApp com IA 24 horas",
    description:
      "Atende+ da AW3S: inteligência artificial que atende o WhatsApp da sua empresa 24 horas, tira dúvidas e marca na sua agenda, com o jeito da sua empresa. A AW3S configura tudo.",
  },
  hero: {
    kicker: "Atende+ · Atendimento no WhatsApp com IA",
    title: "Atendimento no WhatsApp com inteligência artificial que conversa como gente",
    text: "Seu cliente chama às 23h e fica sem resposta? O Atende+ responde na hora, tira dúvidas e marca na sua agenda, 24 horas, com o jeito da sua empresa.",
    ctaWhats: "Converse com a Sofia agora",
    ctaContato: "Fale com um especialista",
    nota: "A Sofia é a assistente de IA da AW3S. Converse com ela e veja o Atende+ funcionando.",
  },
  chat: [
    { de: "cliente", hora: "23:47", texto: "Oi! Vocês têm horário pra limpeza de pele amanhã?" },
    { de: "ia", hora: "23:47", texto: "Oi! Temos sim 😊 Amanhã tenho 10h ou 15h30. Qual fica melhor pra você?" },
    { de: "cliente", hora: "23:48", texto: "15h30!" },
    { de: "ia", hora: "23:48", texto: "Prontinho, marcado para amanhã às 15h30 ✅ Te mandei a confirmação por e-mail." },
  ],
  problema: {
    kicker: "O problema",
    title: "Quem responde primeiro fica com o cliente",
    text: "Quem demora, ou manda um menu de opções, perde para o concorrente. E isso acontece todos os dias, em três momentos:",
    itens: [
      { titulo: "Fora do horário", texto: "O cliente chama à noite ou no fim de semana e só recebe resposta no dia seguinte. Até lá, já marcou em outro lugar." },
      { titulo: "Equipe ocupada", texto: "Quem atende o WhatsApp também atende o balcão, o telefone e o cliente na cadeira. A mensagem fica para depois." },
      { titulo: "Robô de “digite 1”", texto: "O menu de opções não entende o que o cliente escreveu. Ele cansa, desiste e procura quem responda de verdade." },
    ],
  },
  comparativo: {
    kicker: "A diferença",
    title: "Não é robô de “digite 1”",
    text: "É uma inteligência artificial que entende o que o cliente escreve e responde do jeito da sua empresa.",
    linhas: [
      { item: "Como conversa", robo: "Menu de opções numeradas", atende: "Conversa natural, entende o que foi escrito" },
      { item: "Horário", robo: "Mensagem automática fora do expediente", atende: "Atende 24 horas, inclusive à noite e no feriado" },
      { item: "Agenda", robo: "Não marca horário", atende: "Oferece horários livres reais e marca na Google Agenda" },
      { item: "Confirmação", robo: "Nenhuma", atende: "Convite do Google e e-mail de confirmação para o cliente" },
      { item: "Quando precisa de gente", robo: "O cliente fica preso no menu", atende: "Passa para a equipe com um resumo da conversa" },
      { item: "Histórico", robo: "Perdido", atende: "Organizado no CRM, do primeiro contato ao fechamento" },
    ],
  },
  comoFunciona: {
    kicker: "Como funciona",
    title: "Do “oi” ao horário marcado",
    text: "Sem ninguém da equipe precisar parar o que está fazendo.",
    passos: [
      { titulo: "O cliente chama", texto: "No WhatsApp da sua empresa, a qualquer hora do dia ou da noite." },
      { titulo: "A IA entende e responde", texto: "Tira dúvidas sobre serviços, valores e funcionamento, com as informações que você passou." },
      { titulo: "Oferece os horários livres", texto: "Consulta a sua Google Agenda e sugere só os horários que estão realmente disponíveis." },
      { titulo: "Marca e confirma", texto: "Agenda o horário e envia o convite e o e-mail de confirmação para o cliente." },
    ],
    nota: "Sua equipe pode assumir qualquer conversa quando quiser, e a IA passa para vocês com um resumo do que foi falado.",
  },
  implantacao: {
    kicker: "Implantação",
    title: "Você não precisa configurar nada",
    text: "A equipe da AW3S faz a implantação junto com você.",
    itens: [
      { titulo: "Aprendemos o seu negócio", texto: "Serviços, valores, regras de agenda e o jeito de falar com o cliente." },
      { titulo: "Conectamos tudo", texto: "O WhatsApp da sua empresa e a sua Google Agenda ligados ao Atende+." },
      { titulo: "Acompanhamos o começo", texto: "Ajustamos as respostas nos primeiros dias, com base nas conversas reais." },
    ],
  },
  recursos: {
    kicker: "Recursos",
    title: "A IA cuida do primeiro atendimento. Sua equipe fica com o que só gente faz.",
    itens: [
      { titulo: "CRM automático", texto: "Cada conversa vira um card: conversando, negociando, ganho ou perdido." },
      { titulo: "Caixa de entrada da equipe", texto: "Vários atendentes no mesmo WhatsApp, cada um vendo o que precisa." },
      { titulo: "Assumir a conversa", texto: "Um comando pausa a IA e você continua de onde ela parou." },
      { titulo: "Relatórios", texto: "Quantos chamaram, quantos marcaram e onde o atendimento pode melhorar." },
    ],
    paraQuem: {
      title: "Para negócios que vivem de agenda",
      itens: ["Clínicas de estética", "Clínicas odontológicas", "Salões e espaços de beleza", "Consultórios e outros serviços com horário marcado"],
    },
  },
  faq: {
    kicker: "Perguntas frequentes",
    title: "O que todo dono de clínica pergunta antes de colocar IA no WhatsApp",
    itens: [
      {
        p: "A IA finge ser uma pessoa?",
        r: "Não. Ela conversa de forma natural, mas se o cliente perguntar, ela diz que é a assistente virtual da sua empresa. E sempre pode passar a conversa para alguém da equipe.",
      },
      {
        p: "E se ela não souber responder?",
        r: "Ela passa a conversa para a sua equipe, com um resumo do que o cliente quer. Assim ninguém precisa perguntar tudo de novo.",
      },
      {
        p: "Funciona no WhatsApp que a minha empresa já usa?",
        r: "Na implantação, conectamos o WhatsApp da sua empresa ao Atende+, e a nossa equipe define com você o melhor número para isso.",
      },
      {
        p: "Integra com a Google Agenda?",
        r: "Sim, no plano Pro. A IA consulta os horários livres reais, marca o atendimento e envia o convite e o e-mail de confirmação para o cliente.",
      },
      {
        p: "Quanto custa?",
        r: "Depende do tamanho da sua operação. O valor é apresentado na conversa com um especialista da AW3S, depois de entendermos como a sua empresa atende hoje.",
      },
    ],
  },
  final: {
    title: "Quem responde primeiro fica com o cliente",
    text: "Converse com a Sofia agora e veja como ela atenderia os seus clientes.",
  },
};

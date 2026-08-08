/**
 * CONFIGURAÇÃO DO CLIENTE
 * ------------------------------------------------------------------
 * Este é o ÚNICO arquivo que precisa ser editado para adaptar o site
 * a um profissional novo (além do conteúdo em `src/content/`:
 * galeria, especialidades e depoimentos). Nenhum componente precisa mudar.
 *
 * O conteúdo de exemplo é de um estúdio de fotografia, mas o template
 * serve para qualquer profissional que viva do próprio trabalho
 * (fotógrafos, designers, arquitetos, maquiadores, chefs, marcenarias...).
 */

export const site = {
  /** Nome do profissional/estúdio (menu, rodapé, metadados) */
  name: "Estúdio Template",

  /** Frase principal do site: use as palavras que o cliente pesquisa no Google */
  tagline: "Fotografia que conta histórias",

  /** Descrição curta: meta tag de SEO e topo da página */
  description:
    "Casamentos, ensaios e retratos com direção de arte. Cada imagem é pensada para durar a vida inteira e ser vista.",

  /** URL final do site (canonical, sitemap e dados estruturados) */
  /** IMPORTANTE: links de exemplo. example.com é domínio reservado (IANA) e não
      pertence a ninguém. Troque tudo antes de publicar para um cliente. */
  url: "https://estudio.cluyverth.com",

  /** Tipo do negócio no Google (schema.org). Para fotógrafo, "ProfessionalService"
      cobre bem; troque se o cliente for de outra área. */
  businessType: "ProfessionalService",

  /** WhatsApp com DDI + DDD, somente números */
  phone: "5511999999999",

  /** Telefone formatado para exibição no site */
  phoneDisplay: "(11) 99999-9999",

  /** Mensagem pré-preenchida dos botões do WhatsApp */
  whatsappMessage: "Olá! Vi o site do Estúdio e gostaria de mais informações.",

  email: "contato@example.com",

  /** Endereço de exemplo (Marco Zero do Recife, ponto público). Troque pelo
      endereço real do cliente quando vender. */
  address: {
    street: "Praça Rio Branco, s/n",
    city: "Recife",
    state: "PE",
    zip: "50030-230",
  },

  hours: "Seg a Sex, 9h às 18h · Sáb, 9h às 13h",

  instagram: "https://example.com/instagram",

  /** Link do perfil no Google (avaliações): substitua pelo do cliente */
  googleUrl: "https://example.com/avaliacoes",

  /** Cores da identidade visual do cliente (hex) */
  colors: {
    accent: "#C6A664", // dourado champanhe: destaques, ícones, títulos
    accentHover: "#D9BC85", // versão mais clara para hover (fundo escuro)
    deep: "#0B0B0C", // fundo escuro do site (hero, rodapé, CTA)
  },

  /** Números de destaque da seção "Sobre" (animam ao aparecerem) */
  stats: [
    { value: 12, suffix: "+", label: "anos de estúdio" },
    { value: 300, suffix: "+", label: "ensaios realizados" },
    { value: 150, suffix: "+", label: "casamentos registrados" },
  ],

  /** Parágrafos da seção "Sobre" */
  about: [
    "Há mais de uma década transformando momentos em imagens que as famílias guardam para sempre. Cada sessão começa com uma conversa: entender a história, o lugar e a luz, e termina com fotos que parecem a memória que você já tinha.",
    "Trabalho com direção de arte em cada ensaio: cenário, figurino, luz natural e pós-produção cuidadosa. O resultado é um registro autoral, com prazo combinado e entrega em galeria online privada.",
  ],

  /** Citação da seção "Sobre" */
  quote:
    "Uma boa fotografia não mostra o momento: ela devolve o sentimento dele, anos depois.",

  /** Perguntas frequentes (viram dados estruturados para o Google) */
  faq: [
    {
      q: "Como agendo uma sessão?",
      a: "Mande uma mensagem no WhatsApp contando a sua ideia (data, local, ocasião). Em até 1 dia útil você recebe a proposta com valores e disponibilidade. A data é reservada com um sinal.",
    },
    {
      q: "Quanto custa um ensaio?",
      a: "Cada projeto é único: o valor depende da duração, do local e da entrega. Você recebe um orçamento sem compromisso antes de decidir, sem surpresas.",
    },
    {
      q: "Quando recebo as fotos?",
      a: "A pré-seleção sai em até 7 dias e a entrega final, em até 30 dias, em uma galeria online privada com as imagens em alta resolução e autorização de uso.",
    },
    {
      q: "Onde acontecem as sessões?",
      a: "Onde a sua história pedir: no estúdio, em casa, em um parque ou em uma locação especial. Para casamentos, acompanho todo o dia, do preparo à festa.",
    },
    {
      q: "Posso publicar as fotos nas redes sociais?",
      a: "Sim. As fotos são suas, com autorização para uso pessoal e publicações. Em troca, peço apenas a permissão de divulgar algumas imagens no portfólio do estúdio.",
    },
  ],
} as const;

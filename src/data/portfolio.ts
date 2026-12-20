export type ProjectCategory = 'todos' | 'javascript' | 'html-css';

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  category: Exclude<ProjectCategory, 'todos'>;
  year: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface ExtraRepo {
  name: string;
  label: string;
  language: string;
  year: string;
  description: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights?: string[];
}

export const PORTFOLIO = {
  name: 'Vinícius Costa Lopes',
  monogram: 'VCL',
  role: 'Estudante de Sistemas de Informação',
  institution: 'Unilasalle-RJ',
  goal: 'Em busca de estágio em Tecnologia',
  location: 'Niterói, RJ',
  email: 'vini7aranha@gmail.com',
  phoneDisplay: '(21) 98909-5244',
  phoneHref: 'tel:+5521989095244',
  whatsappUrl: 'https://wa.me/5521989095244',
  linkedinUrl: 'https://www.linkedin.com/in/vini-costa1012/',
  linkedinLabel: 'linkedin.com/in/vini-costa1012',
  githubUrl: 'https://github.com/ViniCL123',
  githubLabel: 'github.com/ViniCL123',
  previousPortfolioUrl: 'https://vinicl123.github.io/portfolio-viniciuscl/',
  heroImage: '/src/assets/images/hero_developer_workspace_1797726131830.jpg',
  heroImageAlt: 'Mesa de trabalho minimalista com notebook exibindo código e caderno de anotações',
  portraitImage: '/src/assets/images/vinicius_portrait.jpg',
  portraitAlt: 'Foto de Vinícius Costa Lopes',
  heroHeadline: 'Construindo páginas e aplicações web com foco em clareza e prática.',
  heroSubheadline:
    'Estudante de Sistemas de Informação na Unilasalle-RJ, em Niterói. Desenvolvo projetos com HTML, CSS, JavaScript, SQL e Java enquanto busco minha primeira oportunidade de estágio em desenvolvimento.',
  aboutTitle: 'Curiosidade por tecnologia, base acadêmica e evolução constante.',
  aboutParagraphs: [
    'Sou Vinícius Costa Lopes, estudante de Sistemas de Informação na Unilasalle-RJ, em Niterói (RJ). Venho construindo minha base prática com projetos em HTML, CSS e JavaScript, além de estudos em linguagem C, SQL e Programação Orientada a Objetos em Java.',
    'Procuro uma oportunidade de estágio em desenvolvimento web ou tecnologia onde eu possa aprender com uma equipe experiente, contribuir com dedicação e evoluir em projetos reais. Fora do código, gosto de filmes, jogos, futebol e estar com os amigos.',
  ],
  aboutFacts: [
    { label: 'Formação em andamento', value: 'Sistemas de Informação · Unilasalle-RJ' },
    { label: 'Localização', value: 'Niterói, Rio de Janeiro' },
    { label: 'Foco atual', value: 'Desenvolvimento Web e SQL' },
    { label: 'Interesse', value: 'Estágio ou Vaga júnior' },
  ],
  resumeSummary:
    'Estudante de Sistemas de Informação na Unilasalle-RJ em busca de estágio em Desenvolvimento Web e Tecnologia. Conhecimentos práticos em HTML, CSS, JavaScript, SQL, linguagem C, Java (POO) e versionamento com Git/GitHub. Projetos publicados no GitHub Pages com foco em interfaces responsivas e aprendizado contínuo.',
  projects: [
    {
      id: 'jogo-da-velha',
      title: 'Jogo da Velha',
      summary:
        'Jogo interativo no navegador com alternância automática de turno, detecção de vencedor e opção de reiniciar a partida.',
      details:
        'Implementação em JavaScript puro manipulando o DOM para controlar cada jogada, destacar o jogador da vez, verificar combinações vencedoras e resetar o tabuleiro de forma imediata.',
      category: 'javascript',
      year: '2024',
      image: '/src/assets/images/project_jogo_velha_real_1797726681287.jpg',
      imageAlt: 'Tablet exibindo interface escura minimalista do projeto Jogo da Velha',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
      highlights: [
        'Controle dinâmico de turnos entre jogador X e O',
        'Verificação automática de todas as combinações de vitória',
        'Reinício rápido do tabuleiro sem recarregar a página',
      ],
      githubUrl: 'https://github.com/ViniCL123/jogo-da-velha',
      demoUrl: 'https://vinicl123.github.io/jogo-da-velha/',
    },
    {
      id: 'super-foods',
      title: 'Super Foods — Site de Restaurante',
      summary:
        'Site institucional responsivo com seções de início, sobre e cardápio, navegação adaptativa e menu mobile.',
      details:
        'Projeto final da disciplina de Web com estrutura de navegação completa, seção hero com chamada para ação, apresentação institucional, cardápio e menu hambúrguer adaptado para telas menores com jQuery.',
      category: 'javascript',
      year: '2024',
      image: '/src/assets/images/project_superfoods_real_1797726681737.jpg',
      imageAlt: 'Monitor exibindo landing page moderna de restaurante inspirada no projeto Super Foods',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
      highlights: [
        'Menu responsivo para celular com alternância via botão hambúrguer',
        'Seções organizadas de apresentação, sobre e cardápio',
        'Layout construído com media queries dedicadas',
      ],
      githubUrl: 'https://github.com/ViniCL123/site-web2',
      demoUrl: 'https://vinicl123.github.io/site-web2/',
    },
    {
      id: 'calculadora-web',
      title: 'Calculadora Web',
      summary:
        'Calculadora funcional para operações aritméticas básicas com limpeza completa, exclusão de dígito e porcentagem.',
      details:
        'Aplicação front-end leve desenvolvida para praticar eventos de clique, atualização dinâmica de visor e organização de teclado numérico em grade HTML e CSS.',
      category: 'javascript',
      year: '2023',
      image: '/src/assets/images/project_calculadora_real_1797726680518.jpg',
      imageAlt: 'Notebook exibindo interface minimalista escura de uma calculadora web',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Phosphor Icons'],
      highlights: [
        'Operações de soma, subtração, multiplicação, divisão e porcentagem',
        'Botões dedicados para limpar (C) e apagar último caractere',
        'Interface publicada online via GitHub Pages',
      ],
      githubUrl: 'https://github.com/ViniCL123/minha-calculadora',
      demoUrl: 'https://vinicl123.github.io/minha-calculadora/',
    },
    {
      id: 'trilha-css-ifood',
      title: 'Landing Page — Trilha CSS',
      summary:
        'Primeiro desafio prático da Trilha de CSS (DIO / iFood), focado em estrutura semântica, tipografia e estilização.',
      details:
        'Landing page construída exclusivamente com HTML e CSS puro durante a formação da Digital Innovation One em parceria com o iFood, praticando posicionamento, contraste e organização de blocos visuais.',
      category: 'html-css',
      year: '2023',
      image: '/src/assets/images/project_trilha_css_real_1797726682267.jpg',
      imageAlt: 'Notebook exibindo landing page moderna de curso de desenvolvimento front-end',
      technologies: ['HTML5', 'CSS3'],
      highlights: [
        'Construção de página completa sem uso de frameworks',
        'Prática de semântica HTML, espaçamento e hierarquia visual',
        'Organização limpa de ativos e folhas de estilo',
      ],
      githubUrl: 'https://github.com/ViniCL123/trilha-css-desafio-01-jogos-ifood',
    },
  ] as ProjectItem[],
  extraRepos: [
    {
      name: 'Polimorfismo2',
      label: 'TDE de Programação III · Java',
      language: 'Java',
      year: '2026',
      description: 'Exercício acadêmico de Programação Orientada a Objetos aplicando herança e polimorfismo.',
      url: 'https://github.com/ViniCL123/Polimorfismo2',
    },
    {
      name: 'portfolio-viniciuscl',
      label: 'Portfólio anterior · GitHub Pages',
      language: 'HTML · CSS · JS',
      year: '2024',
      description: 'Primeira versão do meu portfólio pessoal usada como base de referência para esta nova edição.',
      url: 'https://vinicl123.github.io/portfolio-viniciuscl/',
    },
    {
      name: 'dio.me-desafio',
      label: 'Lab Open Source · DIO',
      language: 'Git · GitHub',
      year: '2023',
      description: 'Contribuição prática em repositório colaborativo como parte da trilha da Digital Innovation One.',
      url: 'https://github.com/ViniCL123/dio.me-desafio',
    },
  ] as ExtraRepo[],
  skills: [
    {
      category: 'Front-end',
      description: 'Construção de páginas e interfaces responsivas para web.',
      items: ['HTML5 semântico', 'CSS3 / Media Queries', 'JavaScript', 'jQuery', 'Design responsivo'],
    },
    {
      category: 'Linguagens & POO',
      description: 'Base sólida de lógica e programação acadêmica.',
      items: ['Java', 'Programação Orientada a Objetos', 'Polimorfismo e herança', 'Linguagem C', 'Lógica de programação'],
    },
    {
      category: 'Banco de dados',
      description: 'Armazenamento e consulta de dados estruturados.',
      items: ['SQL', 'Modelagem relacional', 'Consultas e filtros', 'Fundamentos de bancos'],
    },
    {
      category: 'Ferramentas & prática',
      description: 'Versionamento e publicação de projetos reais.',
      items: ['Git', 'GitHub', 'GitHub Pages', 'VS Code', 'Colaboração open source'],
    },
  ] as SkillGroup[],
  experience: [
    {
      period: '2023 – Atual',
      title: 'Projetos Web & Publicação no GitHub Pages',
      organization: 'Desenvolvimento Independente',
      location: 'Niterói, RJ',
      description:
        'Criação e publicação de projetos práticos com HTML, CSS e JavaScript — incluindo calculadora, jogo da velha, landing pages e site institucional responsivo.',
      highlights: [
        '12 repositórios públicos com foco em desenvolvimento web e exercícios acadêmicos.',
        'Publicação contínua de demos funcionais utilizando GitHub Pages.',
      ],
    },
    {
      period: '2023 – 2026',
      title: 'Trabalhos Práticos e Desafios Técnicos',
      organization: 'Unilasalle-RJ · DIO',
      location: 'Acadêmico & Online',
      description:
        'Desenvolvimento de trabalhos em disciplinas de Web e Programação III (Java / POO), além de desafios práticos de CSS e colaboração Open Source na Digital Innovation One.',
      highlights: [
        'Aplicação de herança e polimorfismo em Java no TDE de Programação III.',
        'Conclusão do desafio da Trilha de CSS (DIO / iFood) e lab de contribuição no GitHub.',
      ],
    },
  ] as TimelineEntry[],
  education: [
    {
      period: 'Em andamento',
      title: 'Bacharelado em Sistemas de Informação',
      organization: 'Unilasalle-RJ',
      location: 'Niterói, RJ',
      description:
        'Formação focada em desenvolvimento de software, lógica e linguagem C, Programação Orientada a Objetos em Java, desenvolvimento web e bancos de dados SQL.',
    },
    {
      period: '2023',
      title: 'Desafios e Trilhas Práticas em Web & Git',
      organization: 'Digital Innovation One (DIO)',
      location: 'Online',
      description:
        'Prática guiada em HTML, CSS, fluxo de trabalho com Git/GitHub e contribuição em projetos open source.',
    },
  ] as TimelineEntry[],
};

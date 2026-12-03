import { base, cursos } from "./legado";
export { cursos };

export type Soft = { nome: string; situacao: string };
export type Projeto = {
  id: number; titulo: string; descricao: string; img?: string; link: string; empresa: string;
  problema: string; solucao: string; tecnologias: string[]; contribuicoes: string; soft?: Soft[];
};

export type Curso = { id: number; titulo: string; link: string };

const koitechLog: Projeto = {
  id: 5,
  img: "imagens/API-3.png",
  titulo: "KoiTech-Log – Gestão e Gamificação de Motoristas (3º Semestre – 2026-2)",
  descricao: "Sistema que reúne viagens, custos e rentabilidade dos motoristas agregados e gera o ranking mensal da frota.",
  link: "https://github.com/Koitech-Log/Documentos",
  empresa: "NeweLog",
  problema: "A transportadora tinha dificuldade para acompanhar a disponibilidade e o desempenho dos motoristas agregados. Sem uma visão centralizada de viagens, custos, fretes e rentabilidade, era difícil saber quem estava livre e quais operações davam mais resultado.",
  solucao: "Um sistema que centraliza os dados dos motoristas e mostra viagens, disponibilidade, custos e rentabilidade. Ele importa manifestos e veículos por CSV, tem dashboard financeiro para o gestor, controle de acesso por perfil (gestor e operador) e ranking mensal de motoristas e veículos, com regras de valorização de rotas.",
  tecnologias: [
    "React - telas de upload do manifesto e de veículos, modal de importação e alteração de perfil de usuário",
    "TypeScript - tipagem dos dados, das chamadas à API e do hook de importação no front-end",
    "Vite - ambiente de desenvolvimento e build do front-end",
    "CSS - estilização das telas e dos componentes de alerta e de erros",
    "Java - regras de negócio, validação e extração dos CSVs e testes unitários no back-end",
    "Spring Boot - endpoints da API, como o de alteração de perfil de usuário",
    "PostgreSQL - base de dados dos serviços, usada, por exemplo, no cruzamento de CPF/CNPJ e placa",
    "JWT - autenticação e envio do token nas requisições, como no upload dos arquivos",
    "Microsserviços - sistema dividido em serviços de autenticação, motoristas, manifesto e ranking",
  ], contribuicoes: "Atuei no front-end e no back-end. No front, fiz a tela de upload do manifesto e a importação de veículos, com alerta de motoristas não cadastrados e exibição dos erros por linha, campo e motivo, além da alteração de perfil de usuário. No back, implementei a validação e a extração dos CSVs, o endpoint de alteração de perfil (bloqueando a autoalteração e a remoção do último gestor) e a regra de limite de viagens por mês no ranking, sempre com testes unitários.",
};

const softPorProjeto: Record<number, Soft[]> = {
  5: [
    { nome: "Proatividade", situacao: "Procurei iniciar minhas atividades o quanto antes e identificar outras necessidades do projeto em que poderia contribuir. Além das funcionalidades, implementei testes unitários para validar as regras desenvolvidas no back-end, como a validação dos CSVs, as alterações de perfil e o limite de viagens do ranking." },
    { nome: "Autonomia", situacao: "Desenvolvi funcionalidades tanto no front-end quanto no back-end, buscando entender os requisitos e definir soluções para os problemas encontrados. Um exemplo foi implementar o limite mensal de viagens do ranking como uma configuração, permitindo ajustes futuros sem precisar alterar o código." },
    { nome: "Trabalho em equipe", situacao: "Atuei em um projeto dividido em cinco repositórios e organizado em três sprints. Procurei manter minhas entregas integradas aos serviços dos demais integrantes e ajudar a equipe quando identificava algo em que poderia contribuir." },
  ],
  4: [
    { nome: "Liderança", situacao: "Atuei como Scrum Master da equipe, acompanhando as atividades, distribuindo tarefas e organizando o fluxo de trabalho para que o time cumprisse os objetivos definidos em cada sprint." },
    { nome: "Comunicação", situacao: "Durante as sprints, fiz alinhamentos com os integrantes para entender o andamento das entregas e manter todos informados sobre o que estava sendo feito." },
    { nome: "Adaptabilidade", situacao: "Conciliei o papel de Scrum Master com o desenvolvimento do back-end, onde implementei endpoints da API e colaborei na lógica da aplicação, dividindo meu tempo entre as responsabilidades de organização e de código." },
  ],
  3: [
    { nome: "Trabalho em equipe", situacao: "Trabalhei em conjunto com a equipe no desenvolvimento das páginas e na integração das visualizações com os dados tratados, mantendo minhas entregas alinhadas com o restante do sistema." },
    { nome: "Comunicação", situacao: "Como os resultados seriam apresentados à Secretaria de Planejamento Urbano, me preocupei em organizar as informações de forma clara para facilitar a compreensão de quem iria analisá-las." },
    { nome: "Adaptabilidade", situacao: "Atuei em diferentes etapas do projeto, do tratamento dos dados no Google Colab ao desenvolvimento das páginas e visualizações, alternando entre tarefas de dados e de desenvolvimento conforme a necessidade." },
  ],
  2: [
    { nome: "Autonomia", situacao: "Fui responsável por todas as etapas do projeto, da estrutura das páginas em HTML à estilização com CSS e Bootstrap, tomando as decisões de como o site seria construído." },
    { nome: "Organização", situacao: "Organizei as informações sobre cada praia para facilitar a comparação entre os destinos e usei Git e GitHub para versionar e gerenciar o código-fonte." },
    { nome: "Responsabilidade", situacao: "Fiz testes de navegação e responsividade para garantir que o site funcionasse bem em diferentes telas." },
  ],
  1: [
    { nome: "Autonomia", situacao: "Fui responsável por todo o projeto, desenvolvendo a estrutura das páginas em HTML e a estilização com CSS." },
    { nome: "Organização", situacao: "Organizei o conteúdo sobre os países recomendados para reunir as informações em um único lugar, facilitando a consulta de quem quer comparar destinos." },
    { nome: "Responsabilidade", situacao: "Realizei testes e correções por conta própria e usei Git e GitHub para versionar o código." },
  ],
};

export const projetos: Projeto[] = [koitechLog, ...[...base].reverse()].map((p) => ({ ...p, soft: softPorProjeto[p.id] ?? [] }));
export const links = {
  email: "nevesmariana2717@gmail.com",
  linkedin: "https://www.linkedin.com/in/mariana-neves-33a4b1350/",
  github: "https://github.com/nevesmariana",
  curriculo: "docs/Curriculo_Mariana.pdf",
};

export const trajetoria = [
  { quando: "Jun/2025 até hoje", titulo: "Assistente administrativo", onde: "MSC Castro Engenharia", texto: "Apoio nas rotinas administrativas, organização de documentos e atendimento interno." },
  { quando: "2025 até jun/2028", titulo: "Tecnólogo em Desenvolvimento de Software Multiplataforma", onde: "Fatec São José dos Campos", texto: "Projetos em equipe com clientes reais, metodologia Scrum e desenvolvimento web de ponta a ponta." },
  { quando: "Concluído em 2024", titulo: "Ensino médio", onde: "Escola Nilce Conceição de Lima", texto: "" },
];

export const idiomas = ["Espanhol intermediário", "Francês intermediário", "Inglês intermediário"];

export const skills = [
  { grupo: "Linguagens", itens: ["Java", "TypeScript", "JavaScript", "Python", "HTML5", "CSS3", "SQL"] },
  { grupo: "Front-end", itens: ["React", "Vite"] },
  { grupo: "Back-end e dados", itens: ["Spring Boot", "Node.js", "Fastify", "Prisma", "Zod", "Flask", "PostgreSQL", "MySQL", "JWT", "APIs REST", "Mongo DB", "Redis", "Cassandra", "Neo4j"] },
  { grupo: "Ferramentas e processos", itens: ["Git e GitHub", "Docker", "AWS", "Figma", "Jira", "Scrum"] },
];

export const soft = [
  { nome: "Liderança", desc: "Tenho facilidade para assumir responsabilidades, organizar atividades e apoiar o time na busca pelos objetivos do projeto." },
  { nome: "Trabalho em equipe", desc: "Valorizo a colaboração e a troca de ideias, contribuindo para um ambiente em que todos possam participar e agregar ao projeto." },
  { nome: "Adaptabilidade", desc: "Tenho facilidade para lidar com mudanças e novos desafios, aprendendo rapidamente e me ajustando às necessidades do projeto." },
  { nome: "Comunicação", desc: "Busco transmitir minhas ideias de forma clara e objetiva, além de ouvir diferentes perspectivas para compreender melhor cada situação." },
  { nome: "Proatividade", desc: "Gosto de tomar iniciativa, buscar soluções e entender o que precisa ser feito, sem depender sempre de orientações." },
  { nome: "Criatividade", desc: "Gosto de explorar diferentes possibilidades e encontrar soluções práticas, buscando tornar os projetos mais funcionais e intuitivos." },
];
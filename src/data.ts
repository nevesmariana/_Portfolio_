import { base, cursos } from "./legado";
export { cursos };

export type Projeto = {
  id: number; titulo: string; descricao: string; img?: string; link: string; empresa: string;
  problema: string; solucao: string; tecnologias: string[]; contribuicoes: string;
};

export type Curso = { id: number; titulo: string; descricao: string; link: string };

const koitechLog: Projeto = {
  id: 5,
  img: "imagens/API-3.png",
  titulo: "KoiTech-Log – Gestão e Gamificação de Motoristas (3º Semestre – 2026-2)",
  descricao: "Sistema que reúne viagens, custos e rentabilidade dos motoristas agregados e gera o ranking mensal da frota.",
  link: "https://github.com/Koitech-Log/Documentos",
  empresa: "NeweLog",
  problema: "A transportadora tinha dificuldade para acompanhar a disponibilidade e o desempenho dos motoristas agregados. Sem uma visão centralizada de viagens, custos, fretes e rentabilidade, era difícil saber quem estava livre e quais operações davam mais resultado.",
  solucao: "Um sistema que centraliza os dados dos motoristas e mostra viagens, disponibilidade, custos e rentabilidade. Ele importa manifestos e veículos por CSV, tem dashboard financeiro para o gestor, controle de acesso por perfil (gestor e operador) e ranking mensal de motoristas e veículos, com regras de valorização de rotas.",
  tecnologias: ["React", "TypeScript", "Vite", "CSS", "Java", "Spring Boot", "PostgreSQL", "JWT", "Microsserviços"],
  contribuicoes: "Atuei no front-end e no back-end. No front, fiz a tela de upload do manifesto e a importação de veículos, com alerta de motoristas não cadastrados e exibição dos erros por linha, campo e motivo, além da alteração de perfil de usuário. No back, implementei a validação e a extração dos CSVs, o endpoint de alteração de perfil (bloqueando a autoalteração e a remoção do último gestor) e a regra de limite de viagens por mês no ranking, sempre com testes unitários.",
};

export const projetos: Projeto[] = [koitechLog, ...[...base].reverse()];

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
  { grupo: "Back-end e dados", itens: ["Spring Boot", "Node.js", "Fastify", "Prisma", "Zod", "Flask", "PostgreSQL", "MySQL", "JWT", "APIs REST"] },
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
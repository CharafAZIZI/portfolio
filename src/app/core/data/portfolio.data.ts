import { Education, Experience, LocalizedText, Project, SkillCategory } from '../models/portfolio.models';

const pending: LocalizedText = {
  en: 'Verified details will be added from the CV and project artifacts. No additional claims are made yet.',
  fr: 'Les détails vérifiés seront ajoutés à partir du CV et des artefacts du projet. Aucune affirmation supplémentaire n’est faite pour le moment.',
};

export const aboutParagraphs: readonly LocalizedText[] = [
  {
    en: 'I am a fifth-year Computer Engineering student at EHEIM Oujda, focused on software engineering, full-stack development, and practical AI integration.',
    fr: 'Je suis étudiant en cinquième année de génie informatique à l’EHEIM Oujda, spécialisé en ingénierie logicielle, développement full stack et intégration pratique de l’IA.',
  },
  {
    en: 'My experience spans web applications, REST APIs, microservices-oriented architecture, relational databases, and containerized development environments.',
    fr: 'Mon expérience couvre les applications web, les API REST, les architectures orientées microservices, les bases de données relationnelles et les environnements de développement conteneurisés.',
  },
  {
    en: 'I am seeking a six-month final-year internship starting February 2027, where I can contribute to rigorous engineering work and continue growing within a professional software team.',
    fr: 'Je recherche un stage de fin d’études de six mois à partir de février 2027, afin de contribuer à des travaux d’ingénierie rigoureux et de progresser au sein d’une équipe logicielle professionnelle.',
  },
];

export const experiences: readonly Experience[] = [
  {
    id: 'dsit',
    organization: 'DSIT — Province of Berkane',
    location: 'Berkane, Morocco',
    role: { en: 'Software Engineering Intern', fr: 'Stagiaire en ingénierie logicielle' },
    period: { en: 'August 2026 – September 2026', fr: 'Août 2026 – septembre 2026' },
    context: {
      en: 'Migration of an application from Laravel to Spring Boot.',
      fr: 'Migration d’une application de Laravel vers Spring Boot.',
    },
    contributions: [
      {
        en: 'Contributed to the Laravel-to-Spring Boot migration using Java, Thymeleaf, and SQL.',
        fr: 'Contribution à la migration de Laravel vers Spring Boot avec Java, Thymeleaf et SQL.',
      },
    ],
    technologies: ['Java', 'Spring Boot', 'Thymeleaf', 'SQL'],
  },
  {
    id: 'dekra',
    organization: 'DEKRA Maroc',
    location: 'Oujda, Morocco',
    role: { en: 'Full Stack & AI Development Intern', fr: 'Stagiaire développement Full Stack & IA' },
    period: { en: 'July 2026 – August 2026', fr: 'Juillet 2026 – août 2026' },
    context: {
      en: 'Development work on CVT Knowledge AI.',
      fr: 'Travail de développement sur CVT Knowledge AI.',
    },
    contributions: [
      {
        en: 'Worked across an Angular frontend, .NET 9 and FastAPI services, and a RAG-based AI stack.',
        fr: 'Intervention sur un frontend Angular, des services .NET 9 et FastAPI, ainsi qu’une stack IA basée sur RAG.',
      },
      {
        en: 'Used Docker, MinIO, ChromaDB, Ollama, and SQL Server within the project environment.',
        fr: 'Utilisation de Docker, MinIO, ChromaDB, Ollama et SQL Server dans l’environnement du projet.',
      },
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      '.NET 9',
      'FastAPI',
      'RAG',
      'ChromaDB',
      'Ollama',
      'Docker',
      'MinIO',
      'SQL Server',
    ],
  },
  {
    id: 'dgnti',
    organization: 'DGNTI — Province of Berkane',
    location: 'Berkane, Morocco',
    role: { en: 'Frontend Development Intern', fr: 'Stagiaire développement frontend' },
    period: { en: 'May 2024 – June 2024', fr: 'Mai 2024 – juin 2024' },
    context: {
      en: 'Interactive dashboards and analytics.',
      fr: 'Tableaux de bord interactifs et analyse de données.',
    },
    contributions: [
      {
        en: 'Developed dashboard interfaces with Angular, TypeScript, SCSS, and REST APIs.',
        fr: 'Développement d’interfaces de tableaux de bord avec Angular, TypeScript, SCSS et des API REST.',
      },
    ],
    technologies: ['Angular', 'TypeScript', 'SCSS', 'REST APIs'],
  },
  {
    id: 'pachalik',
    organization: "Pachalik d'Ahfir",
    location: 'Ahfir, Morocco',
    role: { en: 'Web Development Intern', fr: 'Stagiaire développement web' },
    period: { en: 'July 2023 – August 2023', fr: 'Juillet 2023 – août 2023' },
    context: {
      en: 'Administrative management application.',
      fr: 'Application de gestion administrative.',
    },
    contributions: [
      {
        en: 'Contributed to an administrative management application using PHP, JavaScript, MySQL, and Tailwind CSS.',
        fr: 'Contribution à une application de gestion administrative avec PHP, JavaScript, MySQL et Tailwind CSS.',
      },
    ],
    technologies: ['PHP', 'JavaScript', 'MySQL', 'Tailwind CSS'],
  },
];

export const projects: readonly Project[] = [
  {
    slug: 'cvt-knowledge-ai',
    name: 'CVT Knowledge AI',
    kind: 'professional',
    summary: {
      en: 'A professional full-stack and AI project using Angular, .NET 9, FastAPI, and a RAG-based knowledge stack.',
      fr: 'Un projet professionnel full stack et IA utilisant Angular, .NET 9, FastAPI et une stack de connaissances basée sur RAG.',
    },
    introduction: pending,
    problem: pending,
    solution: pending,
    architecture: pending,
    functionalities: [],
    challenges: [],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', '.NET 9', 'FastAPI', 'RAG', 'ChromaDB', 'Ollama', 'Docker', 'MinIO', 'SQL Server'],
    screenshots: [],
    verificationPending: true,
  },
  {
    slug: '9raiti-ma',
    name: '9raiti.ma',
    kind: 'unverified',
    summary: pending,
    introduction: pending,
    problem: pending,
    solution: pending,
    architecture: pending,
    functionalities: [],
    challenges: [],
    technologies: [],
    screenshots: [],
    verificationPending: true,
  },
  {
    slug: 'event-management',
    name: 'Event Management Application',
    kind: 'unverified',
    summary: pending,
    introduction: pending,
    problem: pending,
    solution: pending,
    architecture: pending,
    functionalities: [],
    challenges: [],
    technologies: [],
    screenshots: [],
    verificationPending: true,
  },
  {
    slug: 'tripplan',
    name: 'TripPlan',
    kind: 'unverified',
    summary: pending,
    introduction: pending,
    problem: pending,
    solution: pending,
    architecture: pending,
    functionalities: [],
    challenges: [],
    technologies: [],
    screenshots: [],
    verificationPending: true,
  },
  {
    slug: 'tempsense-mqtt',
    name: 'TempSense / MQTT',
    kind: 'unverified',
    summary: pending,
    introduction: pending,
    problem: pending,
    solution: pending,
    architecture: pending,
    functionalities: [],
    challenges: [],
    technologies: ['MQTT'],
    screenshots: [],
    verificationPending: true,
  },
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', fr: 'Frontend' },
    skills: ['Angular', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: { en: 'Backend', fr: 'Backend' },
    skills: ['Java', 'Spring Boot', 'PHP', 'Symfony', 'Python', 'ASP.NET Core'],
  },
  {
    id: 'ai-data',
    label: { en: 'AI & data', fr: 'IA & données' },
    skills: ['RAG', 'ChromaDB', 'Ollama'],
  },
  {
    id: 'architecture',
    label: { en: 'Architecture', fr: 'Architecture' },
    skills: ['Microservices', 'REST APIs', 'FastAPI', 'API Gateway', 'UML', 'MERISE'],
  },
  {
    id: 'databases',
    label: { en: 'Databases', fr: 'Bases de données' },
    skills: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB'],
  },
  {
    id: 'devops',
    label: { en: 'DevOps & tools', fr: 'DevOps & outils' },
    skills: ['Docker', 'MinIO', 'Git', 'GitHub', 'GitLab', 'Postman', 'Vercel'],
  },
];

export const education: readonly Education[] = [
  {
    school: 'EHEIM Oujda',
    degree: {
      en: 'Engineering Degree in Computer Engineering',
      fr: 'Diplôme d’ingénieur en génie informatique',
    },
    period: '2024–2027',
  },
  {
    school: 'Lycée Maghreb Arabe',
    degree: {
      en: 'BTS in Information Systems Development',
      fr: 'BTS en développement des systèmes d’information',
    },
    period: '2022–2024',
  },
  {
    school: 'Lycée Ennahda',
    degree: {
      en: 'Baccalaureate, Physical Sciences',
      fr: 'Baccalauréat, sciences physiques',
    },
    period: '2021–2022',
  },
];

export const githubProfileUrl = 'https://github.com/CharafAZIZI';
export const linkedInProfileUrl = 'https://www.linkedin.com/in/charaf-azizi-4ba398351/';
export const portraitImageUrl = 'images/charaf-azizi-portrait.jpg';
export const cvDocumentUrl = '/documents/CV_Azizi_Charaf.pdf';

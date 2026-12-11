import { LocalizedText, Project, ProjectKind } from '../models/portfolio.models';

/**
 * Curated case-study text (problem / solution / architecture), condensed from
 * each repository's own README — no invented facts. Matched to the synced
 * projects by slug in portfolio.data.ts; repositories without an entry keep
 * their GitHub description and their "case study coming soon" marker.
 * Add screenshots later: drop them in public/images/projects/<slug>/ and list
 * them in the repository's `<!-- portfolio ... -->` README block.
 */
export interface ProjectEditorial {
  readonly name?: string;
  readonly summary?: LocalizedText;
  readonly problem: LocalizedText;
  readonly solution: LocalizedText;
  readonly architecture: LocalizedText;
  readonly technologies?: readonly string[];
  /** Gallery images under public/images/projects/<slug>/… */
  readonly screenshots?: readonly string[];
  /** Supporting documents (report covers, internship certificates…). */
  readonly documents?: readonly string[];
}

/**
 * Status badge per project. Internship projects are badged "Stage", the 9raiti
 * platform (a final-year project, PFA) is badged "PFA", and every other
 * repository keeps the default academic badge.
 */
const projectKinds: Readonly<Record<string, ProjectKind>> = {
  'cvt-knowledge-ai': 'stage',
  'conventions-management-spring-boot': 'stage',
  '9raiti-elearning-platform': 'pfa',
  // Same PFA, but this repository only covers the AWS hosting part.
  '9raiti-aws-deployment': 'pfa',
};

const DEFAULT_KIND: ProjectKind = 'academic';

export const projectEditorial: Readonly<Record<string, ProjectEditorial>> = {
  portfolio: {
    name: 'Developer Portfolio (this website)',
    summary: {
      en: 'The bilingual, prerendered portfolio you are browsing: Angular 21, SSR, dark/light themes and an automatic GitHub project import.',
      fr: 'Le portfolio bilingue et prerendue que vous parcourez : Angular 21, SSR, thèmes sombre/clair et import automatique des projets GitHub.',
    },
    problem: {
      en: 'A future intern needed a bilingual, fast and credible presence for recruiters — a static template could not handle English/French content, theming, SEO and a project section that stays in sync with GitHub.',
      fr: 'Un futur stagiaire avait besoin d’une présence bilingue, rapide et crédible pour les recruteurs — un template statique ne permettait ni le contenu anglais/français, ni les thèmes, ni le SEO, ni une section projets synchronisée avec GitHub.',
    },
    solution: {
      en: 'A single-page portfolio with a story, an experience timeline, five-plus project case studies, a technical toolkit and a working contact form — dark/light themes, honest "case study coming soon" markers instead of invented content, and projects imported from GitHub at build time.',
      fr: 'Un portfolio one-page avec récit, frise d’expériences, études de cas de projets, boîte à outils technique et formulaire de contact fonctionnel — thèmes sombre/clair, marqueurs « étude de cas bientôt disponible » honnêtes à la place de contenu inventé, et projets importés depuis GitHub au moment du build.',
    },
    architecture: {
      en: 'Angular 21 (standalone components, signals, OnPush) with SSR and prerendered project pages; Tailwind CSS 4 on top of SCSS design tokens; build-time sync scripts for environment values and GitHub projects; EmailJS browser SDK for the contact form with a mail-client fallback; Playwright and Vitest suites wired into GitHub Actions.',
      fr: 'Angular 21 (composants standalone, signaux, OnPush) avec SSR et pages projet prerendues ; Tailwind CSS 4 au-dessus de tokens SCSS ; scripts de synchronisation au build pour les variables d’environnement et les projets GitHub ; SDK EmailJS pour le formulaire de contact avec repli sur le client mail ; suites Playwright et Vitest intégrées à GitHub Actions.',
    },
    
  },

  'cvt-knowledge-ai': {
    summary: {
      en: 'Intelligent document platform in microservices: natural-language Q&A over stored documents with a local LLM, no cloud dependency.',
      fr: 'Plateforme documentaire intelligente en microservices : questions-réponses en langage naturel sur les documents stockés, avec un LLM local et sans dépendance cloud.',
    },
    problem: {
      en: 'Stored documents were hard to query: employees needed answers in plain language while keeping every document and every answer inside the infrastructure, with no external cloud AI service.',
      fr: 'Les documents stockés étaient difficiles à exploiter : il fallait obtenir des réponses en langage naturel tout en gardant chaque document et chaque réponse à l’intérieur de l’infrastructure, sans service d’IA cloud externe.',
    },
    solution: {
      en: 'A microservices platform that stores documents in S3-compatible object storage, indexes their content in a vector database and answers questions with a RAG pipeline driven by a local LLM (Ollama). JWT authentication, a single API Gateway entry point, conversation history and one-command Docker Compose deployment.',
      fr: 'Une plateforme microservices qui stocke les documents dans un stockage objet compatible S3, indexe leur contenu dans une base vectorielle et répond aux questions via un pipeline RAG propulsé par un LLM local (Ollama). Authentification JWT, point d’entrée unique par API Gateway, historique des conversations et déploiement en une commande avec Docker Compose.',
    },
    architecture: {
      en: 'Frontend → API Gateway (.NET) → Auth Service (.NET/JWT), Document Service (.NET, SQL Server + MinIO) and AI Service (Python, ChromaDB, Ollama). The Document Service indexes content in ChromaDB; each question retrieves the most relevant passages and feeds them to the local llama3.2:3b model. All services are orchestrated with Docker Compose.',
      fr: 'Frontend → API Gateway (.NET) → Auth Service (.NET/JWT), Document Service (.NET, SQL Server + MinIO) et AI Service (Python, ChromaDB, Ollama). Le Document Service indexe le contenu dans ChromaDB ; à chaque question, les passages les plus pertinents sont récupérés puis fournis au modèle local llama3.2:3b. Tous les services sont orchestrés par Docker Compose.',
    },
    
    technologies: ['Angular', '.NET', 'Python', 'FastAPI', 'RAG', 'ChromaDB', 'Ollama', 'MinIO', 'SQL Server', 'Docker'],
    screenshots: [
      'images/projects/cvt-knowledge-ai/screenshot-1.webp',
      'images/projects/cvt-knowledge-ai/screenshot-2.webp',
      'images/projects/cvt-knowledge-ai/screenshot-3.webp',
      'images/projects/cvt-knowledge-ai/screenshot-4.webp',
      'images/projects/cvt-knowledge-ai/architecture.webp',
    ],
    documents: [
      'images/projects/cvt-knowledge-ai/report-cover.webp',
      'images/projects/cvt-knowledge-ai/attestation-stage.webp',
    ],
  },

  '9raiti-elearning-platform': {
    summary: {
      en: 'E-learning platform in microservices: courses, AI-generated quizzes, recommendations and real-time notifications.',
      fr: 'Plateforme e-learning en microservices : cours, quiz générés par IA, recommandations et notifications temps réel.',
    },
    problem: {
      en: 'A final-year team project had to serve teachers publishing courses and quizzes — including quizzes generated automatically from a PDF — and learners following courses, taking quizzes, receiving recommendations and real-time notifications, all behind a single entry point.',
      fr: 'Un projet de fin d’année en équipe devait permettre aux enseignants de publier cours et quiz — y compris des quiz générés automatiquement depuis un PDF — et aux apprenants de suivre des cours, passer des quiz, recevoir des recommandations et des notifications temps réel, le tout derrière un point d’entrée unique.',
    },
    solution: {
      en: 'A microservices platform: an Angular 17 frontend; a .NET 9 users service (JWT, Google login, email confirmation); a Spring Boot courses/quizzes service with PDF quiz generation via a language model API; a Spring Boot notifications service using Server-Sent Events; and a FastAPI recommendation service. An Ocelot API Gateway exposes every route.',
      fr: 'Une plateforme microservices : frontend Angular 17 ; service utilisateurs .NET 9 (JWT, connexion Google, confirmation par e-mail) ; service cours/quiz Spring Boot avec génération de quiz depuis un PDF via une API de modèle de langage ; service de notifications Spring Boot en Server-Sent Events ; service de recommandation FastAPI. Une API Gateway Ocelot expose toutes les routes.',
    },
    architecture: {
      en: 'Angular 17 → Ocelot API Gateway (.NET 9) → Users (.NET 9, EF Core, SQL Server), Courses/Quiz (Java 17, Spring Boot 3.2, PostgreSQL, MinIO, Kafka, PDFBox), Notifications (Spring Boot, Kafka consumer, SSE) and AI (FastAPI, scikit-learn). Events flow through Apache Kafka to feed notifications; JWT tokens issued by the users service are verified by the others. Docker Compose runs the whole stack.',
      fr: 'Angular 17 → API Gateway Ocelot (.NET 9) → Utilisateurs (.NET 9, EF Core, SQL Server), Cours/Quiz (Java 17, Spring Boot 3.2, PostgreSQL, MinIO, Kafka, PDFBox), Notifications (Spring Boot, consommateur Kafka, SSE) et IA (FastAPI, scikit-learn). Les événements transitent par Apache Kafka pour alimenter les notifications ; les JWT émis par le service utilisateurs sont vérifiés par les autres services. Docker Compose fait tourner toute la stack.',
    },
    
    technologies: ['Angular', '.NET', 'Spring Boot', 'FastAPI', 'Kafka', 'PostgreSQL', 'SQL Server', 'MinIO', 'Docker'],
    screenshots: [
      'images/projects/9raiti-elearning-platform/screenshot-1.webp',
      'images/projects/9raiti-elearning-platform/screenshot-2.webp',
      'images/projects/9raiti-elearning-platform/screenshot-3.webp',
      'images/projects/9raiti-elearning-platform/screenshot-4.webp',
      'images/projects/9raiti-elearning-platform/screenshot-5.webp',
      'images/projects/9raiti-elearning-platform/screenshot-6.webp',
      'images/projects/9raiti-elearning-platform/screenshot-7.webp',
      'images/projects/9raiti-elearning-platform/architecture.webp',
    ],
    documents: ['images/projects/9raiti-elearning-platform/report-cover.webp'],
  },

  'conventions-management-spring-boot': {
    summary: {
      en: 'Web application for managing partnership and funding conventions, migrated from Laravel to Spring Boot.',
      fr: 'Application web de gestion des conventions de partenariat et de financement, migrée de Laravel vers Spring Boot.',
    },
    problem: {
      en: 'Conventions (dates, sectors, municipalities, project owners and partners) with their PDF attachments had to be tracked, archived and audited. The original Laravel application needed to be migrated to Java while preserving its light/dark interface.',
      fr: 'Les conventions (dates, secteurs, communes, maîtres d’ouvrage et partenaires) et leurs pièces jointes PDF devaient être suivies, archivées et tracées. L’application Laravel d’origine devait être migrée en Java tout en conservant son interface claire/sombre.',
    },
    solution: {
      en: 'A Spring Boot application covering convention creation, consultation and update, partner selection, PDF attachments, archives, an action history and reference data, with form authentication and role-based authorisation (ADMIN, SUPER_ADMIN) and a responsive light/dark interface.',
      fr: 'Une application Spring Boot couvrant la création, la consultation et la modification des conventions, la sélection des partenaires, les pièces jointes PDF, les archives, l’historique des actions et les référentiels, avec authentification par formulaire, autorisation par rôle (ADMIN, SUPER_ADMIN) et interface responsive claire/sombre.',
    },
    architecture: {
      en: 'Java 17 with Spring Boot 3.5 (Spring MVC), server-side Thymeleaf views, Spring Security for role-based access, Spring Data JPA with Bean Validation on Microsoft SQL Server, built with the Maven wrapper.',
      fr: 'Java 17 avec Spring Boot 3.5 (Spring MVC), vues Thymeleaf côté serveur, Spring Security pour les accès par rôle, Spring Data JPA avec Bean Validation sur Microsoft SQL Server, build via le wrapper Maven.',
    },
    
    technologies: ['Java', 'Spring Boot', 'Thymeleaf', 'Spring Security', 'SQL Server', 'Maven'],
    documents: [
      'images/projects/conventions-management-spring-boot/report-cover.webp',
      'images/projects/conventions-management-spring-boot/attestation-stage.webp',
    ],
  },

  'symfony-order-form': {
    name: 'Symfony Order Form',
    problem: {
      en: 'A pedagogical exercise required a product order form with quantity and colour choices, validated strictly on the server, inside a responsive Symfony application.',
      fr: 'Un exercice pédagogique demandait un formulaire de commande produit avec choix de la quantité et de la couleur, validé strictement côté serveur, dans une application Symfony responsive.',
    },
    solution: {
      en: 'A Symfony 7.3 order page for a premium headset: a custom Form Type (quantity, colour), server-side validation, flash confirmation and a Post/Redirect/Get redirect, styled with Bootstrap 5.3.',
      fr: 'Une page de commande Symfony 7.3 pour un casque premium : Form Type personnalisé (quantité, couleur), validation côté serveur, message flash de confirmation et redirection Post/Redirect/Get, mise en forme avec Bootstrap 5.3.',
    },
    architecture: {
      en: 'Symfony 7.3 MVC with Twig templates, Doctrine ORM 3 and migrations, PHPUnit 12 tests, and a Docker Compose environment (Nginx, PHP-FPM, MySQL, phpMyAdmin) driven by a Makefile.',
      fr: 'Symfony 7.3 en MVC avec templates Twig, Doctrine ORM 3 et migrations, tests PHPUnit 12, et environnement Docker Compose (Nginx, PHP-FPM, MySQL, phpMyAdmin) piloté par un Makefile.',
    },
    
  },

  'shop-management-symfony': {
    summary: {
      en: 'Online shop built with Symfony: category navigation, session cart, secure authentication and personal space.',
      fr: 'Boutique en ligne développée avec Symfony : navigation par catégories, panier en session, authentification sécurisée et espace personnel.',
    },
    problem: {
      en: 'The project had to apply Symfony fundamentals to a real e-commerce flow: product catalogue by category, cart, user accounts and a protected personal area, with a clean maintainable architecture.',
      fr: 'Le projet devait appliquer les fondamentaux de Symfony à un véritable flux e-commerce : catalogue par catégories, panier, comptes utilisateurs et espace personnel protégé, avec une architecture propre et maintenable.',
    },
    solution: {
      en: 'A Symfony shop with home, categories, products and product details pages, a session-based cart decoupled behind an interface, registration and login, and a protected user profile.',
      fr: 'Une boutique Symfony avec pages d’accueil, catégories, produits et détails produit, un panier en session découplé derrière une interface, inscription et connexion, et un profil utilisateur protégé.',
    },
    architecture: {
      en: 'Symfony with Doctrine ORM and MySQL, Twig views, Bootstrap and Font Awesome for the interface, session storage for the cart, and services organised behind interfaces for maintainability.',
      fr: 'Symfony avec Doctrine ORM et MySQL, vues Twig, Bootstrap et Font Awesome pour l’interface, stockage en session pour le panier, et services organisés derrière des interfaces pour la maintenabilité.',
    },
    
  },

  'tempsense-iot': {
    summary: {
      en: 'IoT monitoring of temperature and humidity: an ESP8266 and a DHT11 sensor stream measurements to a Django API, with a web dashboard.',
      fr: 'Surveillance IoT de la température et de l’humidité : un ESP8266 et un capteur DHT11 transmettent les mesures à une API Django, avec tableau de bord web.',
    },
    problem: {
      en: 'Environmental conditions had to be measured and consulted remotely, with access to the history of the readings, using low-cost hardware.',
      fr: 'Les conditions environnementales devaient être mesurées et consultées à distance, avec accès à l’historique des relevés, à l’aide d’un matériel à faible coût.',
    },
    solution: {
      en: 'A DHT11 sensor read by an ESP8266 NodeMCU sends measurements over Wi-Fi to a Django REST API; the data is stored in SQLite and displayed on a web dashboard showing the latest readings and their history.',
      fr: 'Un capteur DHT11 lu par un ESP8266 NodeMCU envoie les mesures par Wi-Fi à une API REST Django ; les données sont stockées en SQLite et affichées dans un tableau de bord web présentant les derniers relevés et leur historique.',
    },
    architecture: {
      en: 'Three layers: hardware (DHT11 + ESP8266 with C/C++ firmware), backend (Django REST Framework with SQLite storage) and presentation (web dashboard with HTML/CSS/JavaScript and Tailwind CSS). Two endpoints, POST /api/post/ and GET /api/get/, exchange JSON measurements.',
      fr: 'Trois couches : matérielle (DHT11 + ESP8266 avec firmware C/C++), backend (Django REST Framework avec stockage SQLite) et présentation (tableau de bord web en HTML/CSS/JavaScript et Tailwind CSS). Deux endpoints, POST /api/post/ et GET /api/get/, échangent les mesures en JSON.',
    },
    
    technologies: ['Arduino', 'C++', 'Python', 'Django', 'SQLite', 'Tailwind CSS'],
  },

  'taskflow-angular': {
    summary: {
      en: 'Task manager built with Angular 21 and TypeScript, generated with the Angular CLI.',
      fr: 'Gestionnaire de tâches développé avec Angular 21 et TypeScript, généré avec Angular CLI.',
    },
    problem: {
      en: 'A learning project needed a practical Angular 21 application to exercise the framework toolchain: development server, scaffolding, build and test pipelines.',
      fr: 'Un projet d’apprentissage avait besoin d’une application Angular 21 concrète pour exercer la chaîne d’outils du framework : serveur de développement, scaffolding, build et pipelines de tests.',
    },
    solution: {
      en: 'A task-management application (Taskflow) written in Angular 21 and TypeScript, scaffolded and built with the Angular CLI, with unit tests on Vitest and an end-to-end test command.',
      fr: 'Une application de gestion de tâches (Taskflow) écrite en Angular 21 et TypeScript, générée et construite avec Angular CLI, avec tests unitaires sous Vitest et commande de tests de bout en bout.',
    },
    architecture: {
      en: 'Angular CLI 21.0.4 project with the standard workspaces: ng serve for development, ng generate for scaffolding, ng build for production and ng test with Vitest for unit tests.',
      fr: 'Projet Angular CLI 21.0.4 avec les espaces de travail standard : ng serve pour le développement, ng generate pour le scaffolding, ng build pour la production et ng test avec Vitest pour les tests unitaires.',
    },
    
    technologies: ['Angular', 'TypeScript', 'Vitest'],
  },

  'aspnet-todo-app': {
    summary: {
      en: 'Task manager in ASP.NET Core MVC (.NET 9): accounts, CRUD tasks, statuses and action logging.',
      fr: 'Gestionnaire de tâches en ASP.NET Core MVC (.NET 9) : comptes, CRUD des tâches, statuts et journalisation des actions.',
    },
    problem: {
      en: 'A computer-engineering assignment had to demonstrate the MVC pattern with ViewModels, action filters and session management in a concrete task application.',
      fr: 'Un TP de génie informatique devait mettre en pratique le pattern MVC avec ViewModels, filtres d’action et gestion de session dans une application concrète de gestion de tâches.',
    },
    solution: {
      en: 'An ASP.NET Core MVC application where users register, log in and manage tasks (label, description, deadline, status TODO/DOING/DONE) with client and server validation; task pages are protected by an authentication filter and every action is logged.',
      fr: 'Une application ASP.NET Core MVC où les utilisateurs s’inscrivent, se connectent et gèrent des tâches (libellé, description, date limite, statut TODO/DOING/DONE) avec validation client et serveur ; les pages de tâches sont protégées par un filtre d’authentification et chaque action est journalisée.',
    },
    architecture: {
      en: 'ASP.NET Core MVC (.NET 9) with Razor views, Models/ViewModels/Mappers separation, a session manager service injected by DI, AuthFilter and LogActionFilter action filters, Bootstrap 5 and jQuery Validation on the client, and session storage.',
      fr: 'ASP.NET Core MVC (.NET 9) avec vues Razor, séparation Models/ViewModels/Mappers, service de gestion de session injecté par DI, filtres d’action AuthFilter et LogActionFilter, Bootstrap 5 et jQuery Validation côté client, et stockage en session.',
    },
    
    technologies: ['.NET', 'C#', 'Bootstrap', 'MVC'],
  },

  'typescript-hogwarts-academy': {
    summary: {
      en: 'Terminal mini-project to practise advanced TypeScript: generics, conditional types, type guards and decorators.',
      fr: 'Mini-projet en terminal pour pratiquer TypeScript avancé : génériques, types conditionnels, type guards et décorateurs.',
    },
    problem: {
      en: 'The type system needed to be practised beyond the basics, on a concrete project rather than isolated snippets.',
      fr: 'Le système de types devait être pratiqué au-delà des bases, sur un projet concret plutôt que sur des snippets isolés.',
    },
    solution: {
      en: 'A small terminal project exercising generics and constraints, utility types (Pick, Omit, Partial, Record, Parameters, ReturnType, Extract, Exclude), conditional types and infer, index signatures, type guards, discriminated unions and legacy method decorators.',
      fr: 'Un petit projet en terminal exerçant génériques et contraintes, utility types (Pick, Omit, Partial, Record, Parameters, ReturnType, Extract, Exclude), types conditionnels et infer, signatures d’index, type guards, unions discriminées et décorateurs de méthode historiques.',
    },
    architecture: {
      en: 'Node.js 18+ project with TypeScript strict configuration, legacy decorators enabled (experimentalDecorators) and npm scripts to run and type-check the project.',
      fr: 'Projet Node.js 18+ avec configuration TypeScript stricte, décorateurs historiques activés (experimentalDecorators) et scripts npm pour exécuter et type-checker le projet.',
    },
    
    technologies: ['TypeScript'],
  },

  '9raiti-aws-deployment': {
    summary: {
      en: 'Deployment configuration and architecture report of the 9raiti e-learning platform hosted on AWS EC2 with Docker Compose.',
      fr: 'Configuration de déploiement et rapport d’architecture de la plateforme e-learning 9raiti hébergée sur AWS EC2 avec Docker Compose.',
    },
    problem: {
      en: 'The 9raiti microservices platform had to be deployed on a single cloud instance while keeping the database and the internal microservice unreachable from the internet.',
      fr: 'La plateforme microservices 9raiti devait être déployée sur une seule instance cloud tout en gardant la base et le microservice interne inaccessibles depuis Internet.',
    },
    solution: {
      en: 'An AWS EC2 instance runs Docker Compose with an API Gateway as the only published entry point (:9000); a .NET users microservice communicates over a private Docker network with a SQL Server database managed on Amazon RDS, and sends emails through SMTP.',
      fr: 'Une instance AWS EC2 fait tourner Docker Compose avec une API Gateway comme seul point d’entrée publié (:9000) ; un microservice utilisateurs .NET communique via un réseau Docker privé avec une base SQL Server managée sur Amazon RDS et envoie les e-mails via SMTP.',
    },
    architecture: {
      en: 'Client → API Gateway (:9000, public) → .NET microservice (internal, elearning-net network) → Amazon RDS SQL Server and SMTP. Containers use restart: always; secrets are provided through environment variables rather than versioned files.',
      fr: 'Client → API Gateway (:9000, public) → microservice .NET (interne, réseau elearning-net) → Amazon RDS SQL Server et SMTP. Les conteneurs utilisent restart: always ; les secrets sont fournis par variables d’environnement plutôt que par des fichiers versionnés.',
    },
    
    technologies: ['AWS', 'Docker', '.NET', 'SQL Server', 'JWT'],
    screenshots: [
      'images/projects/9raiti-aws-deployment/architecture-global.webp',
      'images/projects/9raiti-aws-deployment/architecture-finale.webp',
      'images/projects/9raiti-aws-deployment/slide-functional-tests.webp',
      'images/projects/9raiti-aws-deployment/slide-profile.webp',
    ],
  },
};

/** Fallback for repositories without curated case-study text (honest, never invented). */
export const pendingCaseStudy: LocalizedText = {
  en: 'Case study coming soon.',
  fr: 'Étude de cas bientôt disponible.',
};

/** Merges curated editorial content into a synced GitHub project. */
export function withEditorial(project: Project): Project {
  const editorial = projectEditorial[project.slug];
  // Status badge: internship projects, the PFA, academic default for the rest.
  const kind = projectKinds[project.slug] ?? DEFAULT_KIND;
  if (!editorial) return { ...project, kind };
  return {
    ...project,
    ...editorial,
    kind,
    screenshots: editorial.screenshots ?? project.screenshots,
    verificationPending: false,
  };
}
/**
 * Imports every public GitHub repository into the portfolio's project section.
 *
 *   GitHub API + README block  ──▶  src/app/core/data/projects.generated.ts
 *
 * Per repo, the source of truth is:
 *   1. an optional `<!-- portfolio ... -->` block in the repo README (title,
 *      kind, EN/FR summary, technologies, screenshots, demo, order);
 *   2. otherwise the GitHub metadata (description, topics → technologies).
 *
 * Nothing is ever invented: repos without a README block keep their GitHub
 * description and are marked "case study coming soon".
 *
 * Fail-safe by design: on any API/network error the previously generated file
 * is kept untouched so builds never break. Runs via `npm run projects` and the
 * prebuild hook; the GitHub Actions workflow commits the result back.
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pickFromEnv, readDotEnv } from './env.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputPath = path.join(projectRoot, 'src/app/core/data/projects.generated.ts');

// Real environment variables (CI, hosting) win over the git-ignored .env file.
const fileValues = await readDotEnv();
const USER = pickFromEnv(fileValues, 'GITHUB_USER') || 'CharafAZIZI';
const TOKEN = pickFromEnv(fileValues, 'GITHUB_TOKEN');
// Nothing is excluded by default: the portfolio repository itself is a project.
const EXCLUDE = new Set(
  pickFromEnv(fileValues, 'GITHUB_EXCLUDE')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean),
);
const MAX_TECHNOLOGIES = 8;

const SECTION_PENDING = {
  en: 'Detailed case study coming soon.',
  fr: 'Étude de cas détaillée bientôt disponible.',
};

/** GitHub topics → readable technology names (unmapped topics are skipped). */
const TOPIC_TECHNOLOGIES = {
  'ai': 'AI',
  'api-gateway': 'API Gateway',
  'angular': 'Angular',
  'arduino': 'Arduino',
  'aspnet-core': 'ASP.NET Core',
  'bootstrap': 'Bootstrap',
  'chromadb': 'ChromaDB',
  'dht11': 'DHT11',
  'django': 'Django',
  'django-rest-framework': 'Django REST',
  'docker': 'Docker',
  'dotnet': '.NET',
  'esp8266': 'ESP8266',
  'fastapi': 'FastAPI',
  'intellij-idea': 'IntelliJ IDEA',
  'iot': 'IoT',
  'java': 'Java',
  'javascript': 'JavaScript',
  'jwt-authentication': 'JWT',
  'kafka': 'Kafka',
  'llm': 'LLM',
  'microservices': 'Microservices',
  'minio': 'MinIO',
  'mvc': 'MVC',
  'mysql': 'MySQL',
  'nodemcu': 'NodeMCU',
  'ollama': 'Ollama',
  'php': 'PHP',
  'python': 'Python',
  'rag': 'RAG',
  'spring-boot': 'Spring Boot',
  'spring-data-jpa': 'Spring Data JPA',
  'spring-security': 'Spring Security',
  'sql-server': 'SQL Server',
  'sqlite': 'SQLite',
  'symfony': 'Symfony',
  'thymeleaf': 'Thymeleaf',
  'twig': 'Twig',
  'typescript': 'TypeScript',
};

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Technical acronyms keep their conventional casing in repo-derived titles. */
const TITLE_ACRONYMS = new Set(['ai', 'api', 'aws', 'cvt', 'iot', 'llm', 'mqtt', 'rag', 'net', 'js', 'ts']);

function prettify(name) {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => (TITLE_ACRONYMS.has(word.toLowerCase()) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio-project-sync',
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`GitHub API ${response.status} for ${url}`);
  return response.json();
}

/** `key: value` lines, with [a, b] lists and dotted keys (summary.en). */
function parseBlock(raw) {
  const values = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z][\w.-]*)\s*:\s*(.+)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    let value = rawValue.trim();
    const list = value.match(/^\[(.*)\]$/);
    if (list) {
      value = list[1]
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      value = value.replace(/^['"]|['"]$/g, '');
    }
    values[key] = value;
  }
  return values;
}

async function readPortfolioBlock(repo) {
  const branch = repo.default_branch || 'main';
  const url = `https://raw.githubusercontent.com/${USER}/${repo.name}/${branch}/README.md`;
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'portfolio-project-sync' },
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) return null;
    const readme = await response.text();
    // Fenced code blocks are ignored: a README documenting the block format with
    // an example must not be mistaken for real project data.
    const withoutFences = readme.replace(/^.*```[\s\S]*?```.*$/gm, '');
    const match = withoutFences.match(/<!--\s*portfolio([\s\S]*?)-->/i);
    return match ? parseBlock(match[1]) : null;
  } catch {
    return null;
  }
}

function technologiesFromTopics(topics, language) {
  const mapped = topics
    .map((topic) => TOPIC_TECHNOLOGIES[topic.toLowerCase()])
    .filter(Boolean);
  const unique = [...new Set(mapped)];
  if (unique.length > 0) return unique.slice(0, MAX_TECHNOLOGIES);
  return language ? [language] : [];
}

async function buildProject(repo) {
  const block = (await readPortfolioBlock(repo)) ?? {};
  const slug = typeof block.slug === 'string' && block.slug ? block.slug : slugify(repo.name);
  const title = typeof block.title === 'string' && block.title ? block.title : prettify(repo.name);
  const summary = {
    en: typeof block['summary.en'] === 'string' && block['summary.en'] ? block['summary.en'] : repo.description ?? '',
    fr: typeof block['summary.fr'] === 'string' && block['summary.fr'] ? block['summary.fr'] : repo.description ?? '',
  };
  const technologies = Array.isArray(block.technologies)
    ? block.technologies
    : technologiesFromTopics(repo.topics ?? [], repo.language);
  const screenshots = Array.isArray(block.screenshots) ? block.screenshots : [];
  const githubUrl = typeof block.githubUrl === 'string' && block.githubUrl ? block.githubUrl : repo.html_url;
  const demoUrl = typeof block.demo === 'string' && block.demo ? block.demo : repo.homepage || '';
  const kind = ['professional', 'academic', 'personal', 'unverified'].includes(block.kind) ? block.kind : 'unverified';
  const order = Number(block.order) || 0;

  const project = {
    slug,
    name: title,
    kind,
    summary,
    introduction: typeof block['introduction.en'] === 'string' && block['introduction.en'] ? { en: block['introduction.en'], fr: block['introduction.fr'] || block['introduction.en'] } : summary,
    problem: typeof block['problem.en'] === 'string' && block['problem.en'] ? { en: block['problem.en'], fr: block['problem.fr'] || block['problem.en'] } : SECTION_PENDING,
    solution: typeof block['solution.en'] === 'string' && block['solution.en'] ? { en: block['solution.en'], fr: block['solution.fr'] || block['solution.en'] } : SECTION_PENDING,
    architecture: typeof block['architecture.en'] === 'string' && block['architecture.en'] ? { en: block['architecture.en'], fr: block['architecture.fr'] || block['architecture.en'] } : SECTION_PENDING,
    functionalities: [],
    challenges: [],
    technologies,
    screenshots,
    ...(demoUrl ? { demoUrl } : {}),
    ...(githubUrl ? { githubUrl } : {}),
    // Without a README block the case study stays honestly marked as pending.
    verificationPending: !block.title,
  };
  return { project, order, pushedAt: repo.pushed_at ?? '' };
}

async function loadRepos() {
  const repos = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await fetchJson(
      `https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&sort=pushed`,
    );
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos.filter(
    (repo) => !repo.fork && !repo.archived && !EXCLUDE.has(repo.name.toLowerCase()),
  );
}

function serialize(projects) {
  const entries = projects.map((project) => `  {\n${Object.entries(project)
    .map(([key, value]) => `    ${key}: ${JSON.stringify(value)},`)
    .join('\n')}\n  },`);
  return `import type { Project } from '../models/portfolio.models';

/**
 * AUTO-GENERATED by scripts/sync-github-projects.mjs from the public GitHub
 * repositories of ${USER} (GitHub metadata + optional README "portfolio"
 * blocks). Do not edit by hand: run \`npm run projects\` instead. Committed by
 * the sync GitHub Actions workflow so builds stay deterministic.
 */
export const generatedProjects: readonly Project[] = [
${entries.join('\n')}
];
`;
}

async function main() {
  let repos;
  try {
    repos = await loadRepos();
  } catch (error) {
    console.warn(`[sync-github-projects] GitHub API unavailable (${error.message}) — keeping the existing generated file.`);
    if (!existsSync(outputPath)) {
      console.warn('[sync-github-projects] No existing file; writing an empty project list.');
      await writeFile(outputPath, serialize([]), 'utf8');
    }
    return;
  }

  if (repos.length === 0) {
    console.warn('[sync-github-projects] No repository matched the filters — keeping the existing file.');
    return;
  }

  const built = [];
  for (const repo of repos) {
    try {
      built.push(await buildProject(repo));
    } catch (error) {
      console.warn(`[sync-github-projects] Skipping ${repo.name}: ${error.message}`);
    }
  }

  built.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt) || a.order - b.order);
  const projects = built.map((entry) => entry.project);
  await writeFile(outputPath, serialize(projects), 'utf8');
  console.log(`[sync-github-projects] ${projects.length} projects imported from github.com/${USER}:`);
  for (const project of projects) {
    console.log(`  - ${project.name} (${project.slug}) · ${project.technologies.length} technologies`);
  }
}

await main();
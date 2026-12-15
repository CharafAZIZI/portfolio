/**
 * Shared environment helpers for the build scripts.
 *
 *   .env  ──▶  parsed values (never committed)
 *
 * The public deployment URL is resolved once, here, so the generated config and
 * the sitemap always agree: PORTFOLIO_URL first, then the URL the hosting
 * provider injects at build time (Netlify, Vercel), then empty — the scripts
 * never invent a domain.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Minimal .env parser: KEY=VALUE lines, # comments, optional quotes. */
export function parseEnv(content) {
  const values = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const separator = line.indexOf('=');
    if (separator < 0) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }
  return values;
}

/** Values from the git-ignored .env file, or {} when it does not exist. */
export async function readDotEnv() {
  const envPath = path.join(projectRoot, '.env');
  if (!existsSync(envPath)) return {};
  return parseEnv(await readFile(envPath, 'utf8'));
}

/** Reads KEY from the real environment first, then from .env. */
export function pickFromEnv(values, key) {
  return process.env[key] ?? values[key] ?? '';
}

const withProtocol = (value) => (/^https?:\/\//.test(value) ? value : `https://${value}`);
const trimTrailingSlashes = (value) => value.replace(/\/+$/, '');

/** Explicit variable → hosting-provided URL → empty. */
export function resolvePortfolioUrl(values = {}) {
  const explicit = pickFromEnv(values, 'PORTFOLIO_URL');
  if (explicit) return trimTrailingSlashes(explicit);

  // Netlify: URL is the production domain; DEPLOY_PRIME_URL covers previews.
  const netlify = process.env.NETLIFY === 'true' ? process.env.URL || process.env.DEPLOY_PRIME_URL || '' : '';
  // Vercel exposes the production domain without a protocol.
  const vercel = process.env.VERCEL
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || ''
    : '';

  const hostedUrl = netlify || vercel;
  return hostedUrl ? trimTrailingSlashes(withProtocol(hostedUrl)) : '';
}

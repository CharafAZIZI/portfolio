import { RenderMode, ServerRoute } from '@angular/ssr';
import { projects } from './core/data/portfolio.data';

/** Slugs come from the single source of truth in portfolio.data.ts. */
const projectSlugs: readonly string[] = projects.map((project) => project.slug);

export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return projectSlugs.map((slug) => ({ slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
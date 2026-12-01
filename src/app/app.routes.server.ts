import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { PORTFOLIO_ITEMS } from './data/portfolio-items';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'portfolio',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'portfolio/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    async getPrerenderParams() {
      return PORTFOLIO_ITEMS.map(({ slug }) => ({ slug }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  },
];

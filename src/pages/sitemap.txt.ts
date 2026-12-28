import type { APIRoute } from 'astro';
import { getSiteRoutes } from '../lib/routes';
import { absolute } from '../lib/site';

export const GET: APIRoute = async () => {
  const routes = await getSiteRoutes();
  return new Response(routes.map(route => absolute(route.path)).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

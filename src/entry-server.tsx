import { renderToString } from 'react-dom/server';
import App from './App';
import { allRoutePaths, resolveRoute } from './router';
import { getSeo } from './seo';

export { allRoutePaths, resolveRoute, getSeo };

export function renderRoute(path: string) {
  const route = resolveRoute(path);
  const html = renderToString(<App path={route.canonicalPath} />);

  return {
    html,
    route,
    seo: getSeo(route)
  };
}
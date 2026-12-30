import { renderToString } from 'react-dom/server';
import App from './App';
import {
  buildHeadHtml,
  buildRobotsTxt,
  buildSitemapXml,
  getRouteSeo,
  resolveRedirect,
  resolveRoute,
} from './utils/siteLogic';

export interface SsrRenderResult {
  html: string;
  headTags: string;
  statusCode: number;
  redirectTo?: string;
}

export function render(rawUrl: string): SsrRenderResult {
  const [pathname = '/', rawQuery = ''] = rawUrl.split('?');
  const search = rawQuery ? `?${rawQuery}` : '';

  const redirectTo = resolveRedirect(pathname);
  if (redirectTo) {
    return {
      html: '',
      headTags: '',
      statusCode: 301,
      redirectTo,
    };
  }

  const resolved = resolveRoute(pathname);
  const seo = getRouteSeo(pathname);
  const headTags = buildHeadHtml(seo);

  const html = renderToString(<App initialPath={pathname} initialSearch={search} />);

  return {
    html,
    headTags,
    statusCode: resolved.statusCode,
  };
}

export function renderSitemap(): string {
  return buildSitemapXml();
}

export function renderRobots(): string {
  return buildRobotsTxt();
}

export { createApiRouter } from './server/apiRouter';


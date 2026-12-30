import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import compression from 'compression';
import express from 'express';
import type { Request, Response } from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

function resolvePort(): number {
  for (let i = 0; i < process.argv.length; i += 1) {
    const arg = process.argv[i];
    if (arg === '--port' && process.argv[i + 1]) {
      const cliPort = Number(process.argv[i + 1]);
      if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
    } else if (arg.startsWith('--port=')) {
      const cliPort = Number(arg.slice('--port='.length));
      if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
    }
  }
  return Number(process.env.PORT) || 3000;
}

const PORT = resolvePort();

/** Bảng chuyển hướng 301 từ URL cũ sang URL chính thức */
function getPermanentRedirectTarget(rawPath: string): string | null {
  const normalized = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (normalized === '/san-pham/gat-mua-o-to') return '/san-pham/gat-mua';
  if (normalized === '/san-pham/loc-gio-dieu-hoa-o-to') return '/san-pham/loc-gio-dieu-hoa';
  if (normalized === '/san-pham/tay-o-kinh-o-to') return '/san-pham/tay-o-kinh';
  if (normalized === '/san-pham/vien-sui') return '/san-pham/vien-sui-rua-kinh';
  if (normalized === '/tra-theo-xe' || normalized.startsWith('/tra-theo-xe/')) return '/tra-cuu-xe';
  if (normalized === '/bao-hanh') return '/chinh-sach/bao-hanh';
  if (normalized === '/bao-mat') return '/chinh-sach/bao-mat';
  return null;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  // Nén HTML, CSS, JS, JSON trước khi gửi: gói mã chính từ 747 kB còn khoảng 224 kB
  app.use(compression());
  app.use(express.json({ limit: '256kb' }));

  const clientDist = path.resolve(__dirname, 'dist/client');

  // Chuyển hướng 301 trước mọi middleware SSR / tĩnh
  app.use((req: Request, res: Response, next) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      const target = getPermanentRedirectTarget(req.path);
      if (target) {
        res.redirect(301, target);
        return;
      }
    }
    next();
  });

  // iPhone chạy iOS 13 trở xuống không đọc được ảnh .webp: gửi bản .png/.jpg trong thư mục images-cu
  const publicDir = path.resolve(__dirname, 'public');
  app.use('/images', (req: Request, res: Response, next) => {
    if (req.method !== 'GET' || !req.path.endsWith('.webp')) return next();
    res.vary('Accept');
    const accept = req.headers.accept || '';
    if (accept.includes('image/webp') || !accept.includes('image/png')) return next();
    const name = req.path.replace(/(-(480|960)w)?\.webp$/, '');
    const oldDirs = [path.join(clientDist, 'images-cu'), path.join(publicDir, 'images-cu')];
    for (const dir of oldDirs) {
      for (const ext of ['.png', '.jpg']) {
        const file = path.join(dir, name + ext);
        if (file.startsWith(dir + path.sep) && fs.existsSync(file)) {
          res.sendFile(file, { maxAge: '7d' });
          return;
        }
      }
    }
    next();
  });

  // Health check endpoint for Cloud Run readiness
  app.get('/healthz', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  let viteServer: { close: () => Promise<void> } | null = null;
  const serverEntryPath = path.resolve(__dirname, 'dist/server/entry-server.js');
  const useProductionBuild =
    isProduction &&
    fs.existsSync(path.resolve(clientDist, 'index.html')) &&
    fs.existsSync(serverEntryPath);

  if (!useProductionBuild) {
    const { createServer: createViteServer } = await import('vite');
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: !disableHmr,
        ws: disableHmr ? false : undefined,
        watch: disableHmr ? null : {},
      },
      appType: 'custom',
    });
    viteServer = vite;

    // Mount REST API via Vite SSR loader in dev mode
    const initialEntry = await vite.ssrLoadModule('/src/entry-server.tsx');
    app.use('/api', initialEntry.createApiRouter());

    app.get('/sitemap.xml', async (_req: Request, res: Response, next) => {
      try {
        const entryServer = await vite.ssrLoadModule('/src/entry-server.tsx');
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8' })
          .end(entryServer.renderSitemap());
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.get('/robots.txt', async (_req: Request, res: Response, next) => {
      try {
        const entryServer = await vite.ssrLoadModule('/src/entry-server.tsx');
        res
          .status(200)
          .set({ 'Content-Type': 'text/plain; charset=utf-8' })
          .end(entryServer.renderRobots());
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const entryServer = await vite.ssrLoadModule('/src/entry-server.tsx');
        const { html, headTags, statusCode, redirectTo } = entryServer.render(url);

        if (redirectTo) {
          res.redirect(301, redirectTo);
          return;
        }

        const renderedHtml = template
          .replace('<!--ssr-head-->', headTags)
          .replace('<!--ssr-outlet-->', html);

        res
          .status(statusCode)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .end(renderedHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const templateHtml = fs.readFileSync(path.resolve(clientDist, 'index.html'), 'utf-8');
    const { render, renderSitemap, renderRobots, createApiRouter } = await import(
      pathToFileURL(serverEntryPath).href
    );

    // Mount compiled REST API router in production (zero TS extension issues in native Node)
    app.use('/api', createApiRouter());

    app.get('/sitemap.xml', (_req: Request, res: Response) => {
      res.status(200).set({ 'Content-Type': 'application/xml; charset=utf-8' }).end(renderSitemap());
    });

    app.get('/robots.txt', (_req: Request, res: Response) => {
      res.status(200).set({ 'Content-Type': 'text/plain; charset=utf-8' }).end(renderRobots());
    });

    app.use(
      express.static(clientDist, {
        index: false,
        maxAge: '7d',
      })
    );

    app.use('*', (req: Request, res: Response) => {
      const url = req.originalUrl;
      const { html, headTags, statusCode, redirectTo } = render(url);

      if (redirectTo) {
        res.redirect(301, redirectTo);
        return;
      }

      const renderedHtml = templateHtml
        .replace('<!--ssr-head-->', headTags)
        .replace('<!--ssr-outlet-->', html);

      res
        .status(statusCode)
        .set({ 'Content-Type': 'text/html; charset=utf-8' })
        .end(renderedHtml);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`VINAL AUTO SSR server listening on http://0.0.0.0:${PORT}`);
  });

  server.on('error', (err) => {
    console.error('Server listen error:', err);
    process.exit(1);
  });

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;
    server.close();
    if (viteServer) {
      await viteServer.close().catch(() => undefined);
    }
    process.exit(0);
  };
  process.on('SIGTERM', () => {
    void shutdown();
  });
  process.on('SIGINT', () => {
    void shutdown();
  });
}

createApp().catch((err) => {
  console.error('Failed to start VINAL AUTO server:', err);
  process.exit(1);
});

import express, { type Express, type Request, type Response } from 'express';
import type * as http from 'http';
import type { BotWebsiteConfig, BotWebsiteStats } from './types';
import { renderPage } from './template';

export class BotWebsite {
  /** The underlying Express app — add your own routes here */
  readonly app: Express;

  private _config: BotWebsiteConfig;
  private _stats: BotWebsiteStats;
  private _server: http.Server | null = null;
  private _cachedHtml: string;

  constructor(config: BotWebsiteConfig) {
    this._config = config;
    this._stats = {
      serverCount: config.serverCount,
      userCount:   config.userCount,
    };

    this.app = express();
    this.app.disable('x-powered-by');

    // Build first render
    this._cachedHtml = renderPage(this._config);

    this._setupRoutes();
  }

  private _setupRoutes(): void {
    // Live stats endpoint — polled by the frontend JS
    this.app.get('/devcodes-website/stats', (_req: Request, res: Response) => {
      res.json({
        serverCount: this._stats.serverCount ?? null,
        userCount:   this._stats.userCount   ?? null,
      });
    });

    // Health check
    this.app.get('/health', (_req: Request, res: Response) => {
      res.json({ status: 'ok', name: this._config.name });
    });

    // Serve the bot website at '/'
    this.app.get('/', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(this._cachedHtml);
    });
  }

  /**
   * Update live stats. The frontend polls `/devcodes-website/stats` and
   * will reflect the new numbers automatically.
   *
   * @example
   * const counts = await client.guilds.fetch();
   * site.setStats({ serverCount: counts.size });
   */
  setStats(stats: BotWebsiteStats): this {
    this._stats = { ...this._stats, ...stats };
    // Rebuild the HTML so initial render also has updated values
    this._cachedHtml = renderPage({
      ...this._config,
      serverCount: this._stats.serverCount,
      userCount:   this._stats.userCount,
    });
    return this;
  }

  /**
   * Update any part of the bot config and re-render the page.
   */
  updateConfig(patch: Partial<BotWebsiteConfig>): this {
    this._config = { ...this._config, ...patch };
    this._cachedHtml = renderPage(this._config);
    return this;
  }

  /**
   * Start the web server.
   *
   * @example
   * site.listen(() => console.log('Website live!'));
   * site.listen(4000, () => console.log('Live on :4000'));
   */
  listen(portOrCallback?: number | (() => void), callback?: () => void): http.Server {
    let port: number;
    let cb: (() => void) | undefined;

    if (typeof portOrCallback === 'function') {
      port = this._config.port ?? 3000;
      cb   = portOrCallback;
    } else {
      port = portOrCallback ?? this._config.port ?? 3000;
      cb   = callback;
    }

    this._server = this.app.listen(port, () => {
      if (cb) cb();
    });

    return this._server;
  }

  /** Stop the web server. */
  close(callback?: (err?: Error) => void): void {
    if (this._server) {
      this._server.close(callback);
      this._server = null;
    } else if (callback) {
      callback();
    }
  }
}

export { BotWebsiteConfig, BotWebsiteStats, BotWebsiteFeature, BotWebsiteCommand, BotWebsiteTheme } from './types';

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotWebsite = void 0;
const express_1 = __importDefault(require("express"));
const template_1 = require("./template");
class BotWebsite {
    constructor(config) {
        this._server = null;
        this._config = config;
        this._stats = {
            serverCount: config.serverCount,
            userCount: config.userCount,
        };
        this.app = (0, express_1.default)();
        this.app.disable('x-powered-by');
        // Build first render
        this._cachedHtml = (0, template_1.renderPage)(this._config);
        this._setupRoutes();
    }
    _setupRoutes() {
        // Live stats endpoint — polled by the frontend JS
        this.app.get('/devcodes-website/stats', (_req, res) => {
            res.json({
                serverCount: this._stats.serverCount ?? null,
                userCount: this._stats.userCount ?? null,
            });
        });
        // Health check
        this.app.get('/health', (_req, res) => {
            res.json({ status: 'ok', name: this._config.name });
        });
        // Serve the bot website at '/'
        this.app.get('/', (_req, res) => {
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
    setStats(stats) {
        this._stats = { ...this._stats, ...stats };
        // Rebuild the HTML so initial render also has updated values
        this._cachedHtml = (0, template_1.renderPage)({
            ...this._config,
            serverCount: this._stats.serverCount,
            userCount: this._stats.userCount,
        });
        return this;
    }
    /**
     * Update any part of the bot config and re-render the page.
     */
    updateConfig(patch) {
        this._config = { ...this._config, ...patch };
        this._cachedHtml = (0, template_1.renderPage)(this._config);
        return this;
    }
    /**
     * Start the web server.
     *
     * @example
     * site.listen(() => console.log('Website live!'));
     * site.listen(4000, () => console.log('Live on :4000'));
     */
    listen(portOrCallback, callback) {
        let port;
        let cb;
        if (typeof portOrCallback === 'function') {
            port = this._config.port ?? 3000;
            cb = portOrCallback;
        }
        else {
            port = portOrCallback ?? this._config.port ?? 3000;
            cb = callback;
        }
        this._server = this.app.listen(port, () => {
            if (cb)
                cb();
        });
        return this._server;
    }
    /** Stop the web server. */
    close(callback) {
        if (this._server) {
            this._server.close(callback);
            this._server = null;
        }
        else if (callback) {
            callback();
        }
    }
}
exports.BotWebsite = BotWebsite;
//# sourceMappingURL=index.js.map
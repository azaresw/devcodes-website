"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderPage = renderPage;
/** Escape a string for safe insertion into HTML text / attribute values */
function esc(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
/** Convert a 6-digit hex color to rgba() */
function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '').padEnd(6, '0');
    try {
        const n = parseInt(h, 16);
        return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
    }
    catch {
        return `rgba(88,101,242,${alpha})`;
    }
}
function generateCSS(accent, accentSec, bg, bgCard, accentGlow) {
    return `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --accent:${accent};
  --accent-2:${accentSec};
  --accent-glow:${accentGlow};
  --bg:${bg};
  --bg-2:${bg === '#0a0a0f' ? '#0f0f1a' : bg};
  --bg-card:${bgCard};
  --bg-card-2:${bgCard === '#12121e' ? '#1a1a2e' : bgCard};
  --border:rgba(255,255,255,0.07);
  --border-2:rgba(255,255,255,0.12);
  --green:#23d160;--yellow:#f0b429;--grey:#747f8d;
  --text:#e8eaf6;--text-2:#a0a8c0;--text-3:#5a6386;
  --font:'Inter',system-ui,sans-serif;
  --mono:'JetBrains Mono','Fira Code',monospace;
  --radius:12px;--radius-lg:20px;
  --shadow:0 4px 24px rgba(0,0,0,.5);
  --shadow-lg:0 8px 48px rgba(0,0,0,.7);
  --nav-h:64px;
}
html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.6;overflow-x:hidden}
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--bg-card-2);border-radius:3px}
h1,h2,h3,h4{font-weight:700;line-height:1.2}
.gradient-text{
  background:linear-gradient(135deg,var(--accent) 0%,#a78bfa 50%,#06b6d4 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text
}
code{font-family:var(--mono);background:rgba(88,101,242,.12);color:var(--accent-2);padding:2px 6px;border-radius:4px;font-size:.85em}
.container{width:100%;max-width:1100px;margin:0 auto;padding:0 24px}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:var(--radius);font-family:var(--font);font-size:.9rem;font-weight:600;text-decoration:none;border:none;cursor:pointer;transition:all .2s ease;white-space:nowrap}
.btn--primary{background:var(--accent);color:#fff;box-shadow:0 0 20px var(--accent-glow)}
.btn--primary:hover{background:var(--accent-2);transform:translateY(-1px);box-shadow:0 0 32px var(--accent-glow)}
.btn--ghost{background:transparent;color:var(--text-2);border:1px solid var(--border-2)}
.btn--ghost:hover{background:var(--bg-card);color:var(--text)}
.btn--lg{padding:14px 28px;font-size:1rem}

/* Nav */
.nav{position:fixed;top:0;left:0;right:0;height:var(--nav-h);z-index:100;background:rgba(10,10,15,.7);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid var(--border);transition:background .3s}
.nav--scrolled{background:rgba(10,10,15,.92);border-bottom-color:var(--border-2)}
.nav__inner{display:flex;align-items:center;gap:40px;height:100%;max-width:1100px;margin:0 auto;padding:0 24px}
.nav__brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font-size:1.05rem;font-weight:700}
.nav__links{display:flex;gap:28px;list-style:none;margin-left:auto}
.nav__links a{text-decoration:none;color:var(--text-2);font-size:.88rem;font-weight:500;transition:color .15s}
.nav__links a:hover{color:var(--text)}
.nav__cta{margin-left:8px}

/* Hero */
.hero{position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;padding:calc(var(--nav-h) + 60px) 24px 80px}
.hero__bg{position:absolute;inset:0;pointer-events:none}
.hero__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(88,101,242,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(88,101,242,.04) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse 80% 60% at 50% 40%,black 30%,transparent 70%)}
.hero__glow{position:absolute;border-radius:50%;filter:blur(80px);opacity:.25}
.hero__glow--1{width:600px;height:600px;background:var(--accent);top:-100px;left:50%;transform:translateX(-60%);animation:gpulse 6s ease-in-out infinite}
.hero__glow--2{width:400px;height:400px;background:#a78bfa;bottom:0;right:0;animation:gpulse 8s ease-in-out infinite reverse}
@keyframes gpulse{0%,100%{opacity:.2;transform:translateX(-60%) scale(1)}50%{opacity:.35;transform:translateX(-60%) scale(1.1)}}
.hero__content{position:relative;max-width:700px;z-index:1}
.hero__avatar{width:96px;height:96px;border-radius:50%;overflow:hidden;margin:0 auto 28px;border:2px solid var(--accent);box-shadow:0 0 24px var(--accent-glow),0 0 60px var(--accent-glow);transition:box-shadow .3s;flex-shrink:0}
.hero__avatar img{width:100%;height:100%;object-fit:cover}
.avatar__fallback{width:100%;height:100%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:2.2rem;font-weight:900;color:#fff}
.hero__badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;background:rgba(88,101,242,.12);border:1px solid rgba(88,101,242,.3);border-radius:100px;font-size:.78rem;font-weight:600;color:var(--accent-2);letter-spacing:.06em;text-transform:uppercase;margin-bottom:24px}
.badge__dot{width:6px;height:6px;background:var(--green);border-radius:50%;animation:blink 2s ease-in-out infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
.hero__title{font-size:clamp(2.2rem,6vw,3.8rem);font-weight:900;letter-spacing:-.02em;margin-bottom:18px}
.hero__sub{font-size:clamp(.95rem,2vw,1.1rem);color:var(--text-2);max-width:540px;margin:0 auto 32px}
.hero__actions{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:40px}
.hero__pills{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
.stat-pill{display:flex;align-items:center;gap:7px;padding:8px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:100px;font-size:.83rem}
.stat-pill__icon{}
.stat-pill__value{font-weight:700;color:var(--text)}
.stat-pill__label{color:var(--text-3)}
.hero__scroll{position:absolute;bottom:32px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--text-3);font-size:.72rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;animation:sbounce 2.5s ease-in-out infinite}
@keyframes sbounce{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(6px)}}

/* Sections */
.section{padding:96px 0}
.section--dark{background:var(--bg-2)}
.section__label{font-size:.72rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--accent-2);margin-bottom:12px}
.section__title{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;letter-spacing:-.02em;margin-bottom:14px}
.section__sub{color:var(--text-2);font-size:1rem;max-width:540px;margin-bottom:52px}

/* Features */
.features{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.feature{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:26px 22px;transition:border-color .2s,transform .2s}
.feature:hover{border-color:${accentGlow.replace(/,[^,]+\)$/, ',0.4)')};transform:translateY(-4px)}
.feature__icon{font-size:1.9rem;margin-bottom:14px}
.feature h3{font-size:1rem;margin-bottom:8px}
.feature p{color:var(--text-2);font-size:.88rem;line-height:1.65}

/* Big stats */
.big-stats{display:flex;justify-content:center;gap:80px;flex-wrap:wrap;margin-top:16px}
.big-stat{text-align:center}
.big-stat__value{font-size:clamp(3rem,8vw,5rem);font-weight:900;letter-spacing:-.03em;background:linear-gradient(135deg,var(--accent) 0%,#a78bfa 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;margin-bottom:10px}
.big-stat__label{font-size:.9rem;font-weight:600;color:var(--text-2);text-transform:uppercase;letter-spacing:.1em}

/* Commands */
.cmd-group{margin-bottom:40px}
.cmd-group__label{font-size:.72rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--accent-2);margin-bottom:14px}
.cmd-group__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.cmd-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:14px 18px;transition:border-color .2s,transform .2s}
.cmd-card:hover{border-color:${accentGlow.replace(/,[^,]+\)$/, ',0.4)')};transform:translateY(-2px)}
.cmd-card__name{margin-bottom:6px}
.cmd-card__desc{font-size:.83rem;color:var(--text-2);line-height:1.55}

/* Footer */
.footer{background:var(--bg-2);border-top:1px solid var(--border);padding:40px 0}
.footer__inner{max-width:1100px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.footer__brand{display:flex;align-items:center;gap:10px;font-weight:600;font-size:1rem}
.footer__links{display:flex;gap:24px;flex-wrap:wrap}
.footer__links a{color:var(--text-2);text-decoration:none;font-size:.88rem;transition:color .15s}
.footer__links a:hover{color:var(--text)}
.footer__copy{font-size:.78rem;color:var(--text-3)}
.footer__copy a{color:var(--accent-2);text-decoration:none}
.footer__copy a:hover{text-decoration:underline}

/* Responsive */
@media(max-width:768px){
  .nav__links{display:none}
  .hero__glow--1{width:300px;height:300px}
  .hero__glow--2{width:200px;height:200px}
  .big-stats{gap:40px}
  .footer__inner{flex-direction:column;text-align:center}
  .footer__links{justify-content:center}
}
`;
}
function generateJS(serverCount, userCount) {
    return `
(function(){
  // Nav scroll
  window.addEventListener('scroll',function(){
    var n=document.getElementById('nav');
    if(n) n.classList.toggle('nav--scrolled',window.scrollY>20);
  },{passive:true});

  // Number formatter
  function fmt(n){ return n.toLocaleString(); }

  // Count-up animation
  function countUp(el,target,duration){
    duration=duration||1600;
    var start=0,step=target/(duration/16);
    var id=setInterval(function(){
      start=Math.min(start+step,target);
      el.textContent=fmt(Math.floor(start));
      if(start>=target) clearInterval(id);
    },16);
  }

  // Trigger count-up when big stat enters viewport
  var observed=false;
  var bigEls=document.querySelectorAll('.big-stat__value[data-target]');
  if(bigEls.length&&'IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(entries){
      if(observed) return;
      entries.forEach(function(e){
        if(e.isIntersecting){
          observed=true;
          bigEls.forEach(function(el){
            var t=parseInt(el.getAttribute('data-target'),10);
            if(!isNaN(t)) countUp(el,t);
          });
        }
      });
    },{threshold:0.3});
    bigEls.forEach(function(el){ obs.observe(el); });
  }

  // Poll live stats from this server
  fetch('/devcodes-website/stats')
    .then(function(r){ return r.json(); })
    .then(function(d){
      if(d.serverCount!=null){
        var v=document.getElementById('valServers');
        if(v) v.textContent=fmt(d.serverCount);
        var b=document.getElementById('bigServers');
        if(b){ b.setAttribute('data-target',d.serverCount); b.textContent=fmt(d.serverCount); }
      }
      if(d.userCount!=null){
        var v2=document.getElementById('valUsers');
        if(v2) v2.textContent=fmt(d.userCount);
        var b2=document.getElementById('bigUsers');
        if(b2){ b2.setAttribute('data-target',d.userCount); b2.textContent=fmt(d.userCount); }
      }
    })
    .catch(function(){});
})();
`;
}
const DISCORD_ICON = `<svg width="18" height="14" viewBox="0 0 24 18" fill="currentColor"><path d="M20.317 1.492a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 6.168-.32 10.703.099 15.18a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .078-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.098.245.198.372.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>`;
const GITHUB_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;
function renderPage(cfg) {
    const accent = cfg.theme?.accent ?? '#5865f2';
    const accentSec = cfg.theme?.accentSecondary ?? '#7289da';
    const bg = cfg.theme?.background ?? '#0a0a0f';
    const bgCard = cfg.theme?.backgroundCard ?? '#12121e';
    const accentGlow = hexToRgba(accent, 0.35);
    const name = esc(cfg.name);
    const tagline = esc(cfg.tagline ?? 'The bot your server deserves');
    const description = esc(cfg.description);
    const avatarUrl = cfg.avatar ? esc(cfg.avatar) : null;
    const prefix = cfg.prefix ? esc(cfg.prefix) : null;
    const inviteUrl = cfg.inviteUrl ? esc(cfg.inviteUrl) : null;
    const supportUrl = cfg.supportUrl ? esc(cfg.supportUrl) : null;
    const githubUrl = cfg.githubUrl ? esc(cfg.githubUrl) : null;
    const serverCount = cfg.serverCount ?? null;
    const userCount = cfg.userCount ?? null;
    const features = (cfg.features && cfg.features.length > 0) ? cfg.features : [
        { icon: '⚡', title: 'Lightning Fast', description: 'Responds to every command in milliseconds, even under heavy load.' },
        { icon: '🛡️', title: 'Reliable & Stable', description: '99.9% uptime with automatic reconnection and fault tolerance built in.' },
        { icon: '⚙️', title: 'Highly Configurable', description: 'Customise every aspect of the bot to fit your server\'s exact needs.' },
        { icon: '📖', title: 'Easy to Use', description: 'Simple, intuitive commands with helpful docs and clear error messages.' },
    ];
    const commands = cfg.commands ?? [];
    // ── Small pieces ──────────────────────────────────────────────────────────
    const navAvatarHtml = avatarUrl
        ? `<img src="${avatarUrl}" alt="${name}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:1.5px solid ${accent};box-shadow:0 0 10px ${accentGlow}" />`
        : `<div style="width:32px;height:32px;border-radius:50%;background:${accent};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;color:#fff">${name.charAt(0)}</div>`;
    const heroAvatarHtml = avatarUrl
        ? `<img src="${avatarUrl}" alt="${name} avatar" />`
        : `<div class="avatar__fallback">${name.charAt(0)}</div>`;
    const primaryCta = inviteUrl
        ? `<a class="btn btn--primary btn--lg" href="${inviteUrl}" target="_blank" rel="noopener noreferrer">${DISCORD_ICON} Add to Discord</a>`
        : '';
    const supportCta = supportUrl
        ? `<a class="btn btn--ghost btn--lg" href="${supportUrl}" target="_blank" rel="noopener noreferrer">${DISCORD_ICON} Support Server</a>`
        : '';
    const serversPill = `
  <div class="stat-pill">
    <span class="stat-pill__icon">🖥️</span>
    <span class="stat-pill__value" id="valServers">${serverCount !== null ? serverCount.toLocaleString() : '—'}</span>
    <span class="stat-pill__label">servers</span>
  </div>`;
    const usersPill = `
  <div class="stat-pill">
    <span class="stat-pill__icon">👥</span>
    <span class="stat-pill__value" id="valUsers">${userCount !== null ? userCount.toLocaleString() : '—'}</span>
    <span class="stat-pill__label">users</span>
  </div>`;
    const prefixPill = prefix ? `
  <div class="stat-pill">
    <span class="stat-pill__icon">💬</span>
    <span class="stat-pill__value">${prefix}</span>
    <span class="stat-pill__label">prefix</span>
  </div>` : '';
    // ── Features ───────────────────────────────────────────────────────────────
    const featureCards = features.map(f => `
  <div class="feature">
    <div class="feature__icon">${esc(f.icon)}</div>
    <h3>${esc(f.title)}</h3>
    <p>${esc(f.description)}</p>
  </div>`).join('');
    // ── Stats section ──────────────────────────────────────────────────────────
    const statsSection = (serverCount !== null || userCount !== null) ? `
  <section class="section section--dark" id="stats">
    <div class="container">
      <div class="section__label">By the numbers</div>
      <h2 class="section__title">Trusted by communities worldwide</h2>
      <div class="big-stats">
        ${serverCount !== null ? `<div class="big-stat">
          <div class="big-stat__value" id="bigServers" data-target="${serverCount}">${serverCount.toLocaleString()}</div>
          <div class="big-stat__label">Servers</div>
        </div>` : ''}
        ${userCount !== null ? `<div class="big-stat">
          <div class="big-stat__value" id="bigUsers" data-target="${userCount}">${userCount.toLocaleString()}</div>
          <div class="big-stat__label">Users</div>
        </div>` : ''}
      </div>
    </div>
  </section>` : '';
    // ── Commands section ───────────────────────────────────────────────────────
    let commandsSection = '';
    if (commands.length > 0) {
        const categories = [...new Set(commands.map(c => c.category ?? 'General'))];
        const grouped = categories.map(cat => {
            const catCmds = commands.filter(c => (c.category ?? 'General') === cat);
            return `
      <div class="cmd-group">
        <div class="cmd-group__label">${esc(cat)}</div>
        <div class="cmd-group__grid">
          ${catCmds.map(c => `<div class="cmd-card">
            <div class="cmd-card__name"><code>${prefix ? esc(prefix) : ''}${esc(c.name)}</code></div>
            <div class="cmd-card__desc">${esc(c.description)}</div>
          </div>`).join('')}
        </div>
      </div>`;
        }).join('');
        commandsSection = `
  <section class="section${(serverCount !== null || userCount !== null) ? '' : ' section--dark'}" id="commands">
    <div class="container">
      <div class="section__label">Commands</div>
      <h2 class="section__title">What can ${name} do?</h2>
      <p class="section__sub">Browse all available commands below.</p>
      ${grouped}
    </div>
  </section>`;
    }
    // ── Nav extra links ────────────────────────────────────────────────────────
    const navSupport = supportUrl ? `<li><a href="${supportUrl}" target="_blank" rel="noopener noreferrer">Support</a></li>` : '';
    const navCommands = commands.length > 0 ? `<li><a href="#commands">Commands</a></li>` : '';
    // ── Footer links ───────────────────────────────────────────────────────────
    const footerLinks = [
        inviteUrl ? `<a href="${inviteUrl}" target="_blank" rel="noopener noreferrer">Add to Discord</a>` : '',
        supportUrl ? `<a href="${supportUrl}" target="_blank" rel="noopener noreferrer">Support</a>` : '',
        githubUrl ? `<a href="${githubUrl}"  target="_blank" rel="noopener noreferrer">${GITHUB_ICON} GitHub</a>` : '',
    ].filter(Boolean).join('');
    // ── CSS & JS ───────────────────────────────────────────────────────────────
    const css = generateCSS(accent, accentSec, bg, bgCard, accentGlow);
    const js = generateJS(serverCount, userCount);
    // ── Full HTML ──────────────────────────────────────────────────────────────
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
  <meta name="description" content="${description}" />
  <meta name="theme-color" content="${accent}" />
  <meta property="og:title" content="${name}" />
  <meta property="og:description" content="${description}" />
  ${avatarUrl ? `<meta property="og:image" content="${avatarUrl}" />` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body>

  <!-- Nav -->
  <nav class="nav" id="nav">
    <div class="nav__inner">
      <a class="nav__brand" href="#">
        ${navAvatarHtml}
        <span>${name}</span>
      </a>
      <ul class="nav__links">
        <li><a href="#about">About</a></li>
        <li><a href="#features">Features</a></li>
        ${navCommands}
        ${navSupport}
      </ul>
      ${inviteUrl ? `<a class="btn btn--primary nav__cta" href="${inviteUrl}" target="_blank" rel="noopener noreferrer">Add to Discord</a>` : ''}
    </div>
  </nav>

  <!-- Hero -->
  <header class="hero">
    <div class="hero__bg">
      <div class="hero__glow hero__glow--1"></div>
      <div class="hero__glow hero__glow--2"></div>
      <div class="hero__grid"></div>
    </div>
    <div class="hero__content">
      <div class="hero__avatar">${heroAvatarHtml}</div>
      <div class="hero__badge">
        <span class="badge__dot"></span>
        Discord Bot
      </div>
      <h1 class="hero__title">
        ${name}<br />
        <span class="gradient-text">${tagline}</span>
      </h1>
      <p class="hero__sub">${description}</p>
      <div class="hero__actions">
        ${primaryCta}
        ${supportCta}
      </div>
      <div class="hero__pills">
        ${serversPill}
        ${usersPill}
        ${prefixPill}
      </div>
    </div>
    <div class="hero__scroll">
      <span>Scroll</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
    </div>
  </header>

  <!-- Features -->
  <section class="section" id="about">
    <div class="container">
      <div class="section__label" id="features">Features</div>
      <h2 class="section__title">Why choose ${name}?</h2>
      <p class="section__sub">Everything you need, nothing you don't.</p>
      <div class="features">
        ${featureCards}
      </div>
    </div>
  </section>

  ${statsSection}
  ${commandsSection}

  <!-- Footer -->
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        ${navAvatarHtml}
        <span>${name}</span>
      </div>
      <div class="footer__links">
        ${footerLinks}
      </div>
      <p class="footer__copy">
        Powered by <a href="https://www.npmjs.com/package/devcodes-website" target="_blank" rel="noopener noreferrer">devcodes-website</a>
      </p>
    </div>
  </footer>

  <script>${js}</script>
</body>
</html>`;
}
//# sourceMappingURL=template.js.map
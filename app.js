/* =============================================================
   app.js — Replaces all PHP rendering. Reads from data.js
   ============================================================= */

// ── Helpers ──────────────────────────────────────────────────
function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function set(id, val) {
  const node = document.getElementById(id);
  if (node) node.textContent = val;
}
function setHTML(id, val) {
  const node = document.getElementById(id);
  if (node) node.innerHTML = val;
}
function mount(id, node) {
  const target = document.getElementById(id);
  if (target) target.appendChild(node);
}
function mountHTML(id, html) {
  const target = document.getElementById(id);
  if (target) target.innerHTML = html;
}

// ── Header ────────────────────────────────────────────────────
function renderHeader() {
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  const nav = [
    { label: 'About',          href: 'index.html#about'  },
    { label: 'Portfolio',      href: 'portfolio.html#skills' },
    { label: 'Hire & Contact', href: 'hire-contact.html' }
  ];
  const navLinks = nav.map(n => {
    const active = currentFile === n.href.split('#')[0] || 
                   (currentFile === '' && n.href.startsWith('index')) ? 'active' : '';
    return `<li><a class="${active}" href="${n.href}">${n.label}</a></li>`;
  }).join('');

  const html = `
  <header class="site-header" id="site-header" role="banner">
    <div class="container header-inner">
      <a class="brand" href="index.html">Eshika<span class="accent"> Biswas</span></a>
      <nav id="desktop-nav" class="nav" aria-label="Primary navigation">
        <ul class="nav-list">${navLinks}</ul>
      </nav>
      <div class="header-actions">
        <a class="btn btn-primary" href="${esc(DATA.cvPath)}" download>Download CV</a>
      </div>
      <button id="hamburger" class="hamburger" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false">
        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
      </button>
    </div>
    <nav id="mobile-menu" class="mobile-menu" aria-hidden="true">
      <ul>
        ${nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
        <li class="divider"></li>
        <li class="menu-actions">
          <a class="btn btn-primary" href="${esc(DATA.cvPath)}" download>Download CV</a>
        </li>
      </ul>
    </nav>
  </header>`;
  mountHTML('header-mount', html);
  initMobileMenu();
}

// ── Footer ────────────────────────────────────────────────────
function renderFooter() {
  const year = new Date().getFullYear();
  mountHTML('footer-mount', `
  <footer class="site-footer">
    <div class="container footer-inner">
      <nav aria-label="Footer navigation">
        <ul class="footer-links">
          <li><a href="index.html#about">About</a></li>
          <li><a href="portfolio.html#skills">Portfolio</a></li>
          <li><a href="hire-contact.html">Hire &amp; Contact</a></li>
        </ul>
      </nav>
      <div class="copyright">© ${year} Eshika Biswas. All rights reserved.</div>
    </div>
  </footer>`);
}

// ── Socials ───────────────────────────────────────────────────
function renderSocials(mountId) {
  const html = DATA.socials.map(s =>
    `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">
      <i class="bi ${esc(s.icon)}"></i>
    </a>`
  ).join('');
  mountHTML(mountId, html);
}

// ── About / Hero page ─────────────────────────────────────────
function renderAbout() {
  if (!document.getElementById('hero-name')) return;
  set('hero-eyebrow',    DATA.hero.eyebrow);
  set('hero-name',       DATA.name);
  set('hero-tagline',    DATA.hero.tagline);
  set('hero-desc',       DATA.hero.desc);
  set('about-p1',        DATA.about.p1);
  set('about-p2',        DATA.about.p2);
  set('about-p3',        DATA.about.p3);
  set('about-interests', DATA.about.interests);
  set('about-teamwork',  DATA.about.teamwork);

  const profileImg = document.getElementById('profile-img');
  if (profileImg) profileImg.src = DATA.profileImg;

  const cvBtn = document.getElementById('cv-btn');
  if (cvBtn) cvBtn.href = DATA.cvPath;

  renderSocials('socials-mount');
  initTyping(DATA.hero.typedLines);
}

// ── Portfolio page ────────────────────────────────────────────
function renderSkills() {
  if (!document.getElementById('skills-mount')) return;
  const html = DATA.skills.map(sk => `
    <article class="skill-card">
      <h3 class="h3-link"><a href="#" onclick="return false;">${esc(sk.title)}</a></h3>
      <ul class="list">
        ${sk.bullets.map(b => `<li>${esc(b)}</li>`).join('')}
      </ul>
      <p class="muted small" style="margin-top:.5rem;">Tools: ${esc(sk.tools)}</p>
    </article>`).join('');
  mountHTML('skills-mount', html);
}

function renderExperience() {
  if (!document.getElementById('experience-mount')) return;
  const html = DATA.experiences.map(ex => `
    <article class="exp-card" style="padding:1.1rem;">
      <h3 class="h3-link">
        ${ex.link
          ? `<a href="${esc(ex.link)}" target="_blank" rel="noopener">${esc(ex.org)}</a>`
          : `<a href="#" onclick="return false;">${esc(ex.org)}</a>`}
      </h3>
      <ul class="list">
        <li><strong>${esc(ex.role)}</strong>${ex.years ? ' — ' + esc(ex.years) : ''}</li>
        ${ex.bullets.map(b => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </article>`).join('');
  mountHTML('experience-mount', html);
}

function renderProjects() {
  if (!document.getElementById('projects-mount')) return;
  const html = DATA.projects.map(p => `
    <article class="project-card">
      <div class="project-body">
        <h3 class="h3-link"><a href="#" onclick="return false;">${esc(p.title)}</a></h3>
        ${p.subtitle ? `<p><b>${esc(p.subtitle)}</b></p>` : ''}
        <div class="tags">
          ${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <p class="project-desc">${esc(p.description)}</p>
        <div class="card-actions">
          ${p.citeUrl ? `<a class="btn btn-outline small" href="${esc(p.citeUrl)}" target="_blank" rel="noopener">Cite</a>` : ''}
          ${p.codeUrl ? `<a class="btn btn-outline small" href="${esc(p.codeUrl)}" target="_blank" rel="noopener">View Code</a>` : ''}
          ${p.paperUrl ? `<a class="btn small" href="${esc(p.paperUrl)}" target="_blank" rel="noopener">Paper / PDF</a>` : ''}
        </div>
      </div>
    </article>`).join('');
  mountHTML('projects-mount', html);
}

// ── Hire & Contact page ───────────────────────────────────────
function renderHire() {
  if (!document.getElementById('hire-intro')) return;
  set('hire-intro', DATA.hire.intro);

  mountHTML('hire-bullets', DATA.hire.bullets.map(b => `<li>${esc(b)}</li>`).join(''));

  mountHTML('quick-links-mount', DATA.quickLinks.map(ql =>
    `<li><a href="${esc(ql.url)}" target="_blank" rel="noopener">${esc(ql.label)}</a></li>`
  ).join(''));

  const emailBtn = document.getElementById('hire-email-btn');
  if (emailBtn) emailBtn.href = `mailto:${DATA.email}`;
}

function renderContact() {
  if (!document.getElementById('contact-email')) return;
  const emailEl = document.getElementById('contact-email');
  if (emailEl) { emailEl.href = `mailto:${DATA.email}`; emailEl.textContent = DATA.email; }
  set('contact-phone',    DATA.phone);
  set('contact-location', DATA.location);
  renderSocials('contact-socials');

  // Contact form → opens mailto
  const submitBtn = document.getElementById('cf-submit');
  const note = document.getElementById('cf-note');
  if (note) note.textContent = 'This will open your email client to send the message.';
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const name    = document.getElementById('cf-name').value.trim();
      const email   = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-msg').value.trim();
      if (!name || !message) { alert('Please fill in your name and message.'); return; }
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
    });
  }
}

// ── Typing effect ─────────────────────────────────────────────
function initTyping(lines) {
  const el = document.getElementById('typed-text');
  if (!el || !lines || !lines.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = lines[0]; return;
  }
  let lineIdx = 0, charIdx = 0;
  function type() {
    if (charIdx < lines[lineIdx].length) {
      el.textContent += lines[lineIdx][charIdx++];
      setTimeout(type, 85);
    } else { setTimeout(erase, 1400); }
  }
  function erase() {
    if (charIdx > 0) {
      el.textContent = lines[lineIdx].substring(0, --charIdx);
      setTimeout(erase, 40);
    } else {
      lineIdx = (lineIdx + 1) % lines.length;
      setTimeout(type, 280);
    }
  }
  setTimeout(type, 500);
}

// ── Mobile menu ───────────────────────────────────────────────
function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const header     = document.getElementById('site-header');
  if (!hamburger || !mobileMenu) return;

  const syncTop = () => { if (header) mobileMenu.style.top = header.offsetHeight + 'px'; };
  const open  = () => { hamburger.setAttribute('aria-expanded','true');  mobileMenu.setAttribute('aria-hidden','false'); mobileMenu.classList.add('open');    document.body.classList.add('no-scroll');    syncTop(); };
  const close = () => { hamburger.setAttribute('aria-expanded','false'); mobileMenu.setAttribute('aria-hidden','true');  mobileMenu.classList.remove('open'); document.body.classList.remove('no-scroll'); };

  hamburger.addEventListener('click', () => hamburger.getAttribute('aria-expanded')==='true' ? close() : open());
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('click', e => { if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key==='Escape') close(); });
  window.addEventListener('resize', () => { syncTop(); if (window.innerWidth > 992) close(); });
  window.addEventListener('load', syncTop);
}

// ── Reveal on scroll ──────────────────────────────────────────
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { reveals.forEach(r => r.classList.add('active')); return; }
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); }),
    { threshold: 0.12 }
  );
  reveals.forEach(r => obs.observe(r));
}

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderHire();
  renderContact();
  initReveal();
});

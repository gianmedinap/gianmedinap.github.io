/* ==========================================================================
   Portfolio Renderer & Interactive Controls — Zero-dependency Vanilla JS
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "gmp_portfolio_lang";
  const page = document.body.dataset.page || "home";

  const ICONS = {
    linkedin: `<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    github: `<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
    return "es";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    renderAll(lang);
  }

  function renderHeader(lang) {
    const t = DATA.ui[lang].nav;
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const links = [
      { id: "home", href: "index.html", label: t.home },
      { id: "research", href: "research.html", label: t.research },
      { id: "data-code", href: "data-code.html", label: t.dataCode },
      { id: "contact", href: "contact.html", label: t.contact }
    ];

    mount.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="index.html">${DATA.profile.brand}</a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-controls="nav-wrap">Menu</button>
        <div class="nav-wrap" id="nav-wrap">
          <nav class="site-nav" aria-label="Primary navigation">
            ${links
              .map(
                (item) =>
                  `<a class="nav-link ${page === item.id ? "is-active" : ""}" href="${item.href}"${
                    page === item.id ? ' aria-current="page"' : ""
                  }>${item.label}</a>`
              )
              .join("")}
          </nav>
          <div class="lang-toggle" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
            <span class="lang-sep">/</span>
            <button type="button" class="lang-btn ${lang === "es" ? "is-active" : ""}" data-lang="es">ES</button>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const navWrap = document.getElementById("nav-wrap");
    if (menuBtn && navWrap) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navWrap.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function renderFooter(lang) {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <div class="container footer-inner">
        <span>© ${year} ${DATA.ui[lang].footer.rights}</span>
        <div class="footer-links">
          <a class="social-link" href="${DATA.profile.linkedin}" target="_blank" rel="noopener noreferrer">
            ${ICONS.linkedin}
            <span>LinkedIn ↗</span>
          </a>
          <a class="social-link" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">
            ${ICONS.github}
            <span>GitHub ↗</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderHome(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].home;

    mount.innerHTML = `
      <section class="hero">
        <div class="container">
          <p class="eyebrow">${t.eyebrow}</p>
          <h1 class="hero-name">
            <span>${DATA.profile.firstName}</span>
            <span>${DATA.profile.lastName}</span>
          </h1>

          <div class="hero-columns">
            <div class="hero-description">
              ${t.description
                .map(
                  (paragraph, index) =>
                    `<p class="${index === 0 ? "hero-lead" : "hero-sublead"}">${paragraph}</p>`
                )
                .join("")}
            </div>

            <div class="hero-side">
              <p class="keywords-label">${t.keywordsLabel}</p>
              <div class="keyword-boxes">
                ${t.keywords.map((kw) => `<span class="keyword-box">${kw}</span>`).join("")}
              </div>
              <div class="btn-row">
                <a class="pill-btn pill-btn--primary" href="research.html">${t.ctaPrimary}</a>
                <a class="pill-btn pill-btn--outline" href="data-code.html">${t.ctaSecondary}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderResearch(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].research;

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="page-title-row">
            <h1 class="page-title">${t.title}</h1>
          </div>
        </div>
      </section>

      <div class="container">
        <hr class="rule-strong" />

        <div class="research-toolbar">
          <div class="filter-group">
            <span class="filter-pill is-active">${t.filterAll} (${DATA.publications.length})</span>
          </div>
        </div>

        <div class="ledger-list" id="ledger-list">
          ${DATA.publications
            .map(
              (pub) => `
              <article class="paper-entry">
                <aside class="paper-rail">
                  <div class="paper-year">${pub.year}</div>
                  <span class="paper-type">${pub.type[lang]}</span>
                </aside>

                <div class="paper-main">
                  <h2 class="paper-title">
                    <a href="${pub.url}" target="_blank" rel="noopener noreferrer">${pub.title}</a>
                  </h2>
                  <p class="paper-authors">${pub.authorsHtml}</p>
                  <p class="paper-summary">${pub.summary[lang]}</p>

                  <div class="spec-table">
                    <div class="spec-row">
                      <span class="spec-key">${t.approachLabel}</span>
                      <span class="spec-val">${pub.approach[lang]}</span>
                    </div>
                  </div>

                  <div class="paper-actions">
                    <a class="action-link" href="${pub.url}" target="_blank" rel="noopener noreferrer">${t.openLink}</a>
                  </div>
                </div>
              </article>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderDataCode(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].dataCode;

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="page-title-row">
            <h1 class="page-title">${t.title}</h1>
            <p class="page-subtitle">${t.subtitle}</p>
          </div>
        </div>
      </section>

      <div class="container">
        <hr class="rule-strong" />
      </div>

      <section class="projects-section">
        <div class="container">
          <div class="projects-grid">
            ${DATA.dashboards
              .map(
                (item) => `
                <article class="project-card">
                  <a class="project-media" href="${item.url}" target="_blank" rel="noopener noreferrer">
                    <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
                  </a>

                  <p class="project-kicker">${item.kicker[lang]}</p>
                  <h2 class="project-title">${item.title[lang]}</h2>
                  <p class="project-desc">${item.summary[lang]}</p>

                  <div class="project-spec-row project-spec-row--data">
                    <span class="spec-key">${t.dataLabel}</span>
                    <span class="spec-val">${item.data[lang]}</span>
                  </div>

                  <div class="project-spec-row project-spec-row--access">
                    <span class="spec-key">${t.accessLabel}</span>
                    <span class="spec-val">${item.access[lang]}</span>
                  </div>

                  <div class="project-cta-wrap">
                    <a class="project-cta-btn" href="${item.url}" target="_blank" rel="noopener noreferrer">${t.openApp}</a>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderContact(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].contact;
    const p = DATA.profile;

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="page-title-row">
            <h1 class="page-title">${t.title}</h1>
            <p class="page-subtitle">${t.subtitle}</p>
          </div>
        </div>
      </section>

      <div class="container">
        <hr class="rule-strong" />
      </div>

      <section class="contact-section">
        <div class="container contact-grid">
          <div>
            <p class="contact-lead">${t.lead}</p>
            <p class="contact-note">${t.note}</p>
          </div>

          <div class="contact-ledger">
            <a class="contact-row" href="${p.linkedin}" target="_blank" rel="noopener noreferrer">
              <span class="contact-label">LINKEDIN</span>
              <span class="contact-value">${p.linkedinLabel} ↗</span>
            </a>

            <a class="contact-row" href="${p.github}" target="_blank" rel="noopener noreferrer">
              <span class="contact-label">GITHUB</span>
              <span class="contact-value">${p.githubLabel} ↗</span>
            </a>

            ${
              p.email
                ? `<a class="contact-row" href="mailto:${p.email}">
                    <span class="contact-label">EMAIL</span>
                    <span class="contact-value">${p.email} ↗</span>
                  </a>`
                : `<div class="contact-row">
                    <span class="contact-label">EMAIL</span>
                    <span class="contact-value is-placeholder">${t.emailPlaceholder}</span>
                  </div>`
            }

            ${
              p.orcid
                ? `<a class="contact-row" href="${p.orcid}" target="_blank" rel="noopener noreferrer">
                    <span class="contact-label">ORCID</span>
                    <span class="contact-value">${p.orcid.replace(/^https?:\/\//, "")} ↗</span>
                  </a>`
                : ""
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderAll(lang) {
    renderHeader(lang);
    if (page === "home") renderHome(lang);
    else if (page === "research") renderResearch(lang);
    else if (page === "data-code") renderDataCode(lang);
    else if (page === "contact") renderContact(lang);
    renderFooter(lang);
  }

  const initialLang = getLang();
  document.documentElement.lang = initialLang;
  renderAll(initialLang);
})();

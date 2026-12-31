/* ==========================================================================
   Portfolio Renderer & Interactive Controls — Zero-dependency Vanilla JS
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "gmp_portfolio_lang";
  const page = document.body.dataset.page || "home";

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
    return "en";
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
          <a href="${DATA.profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    `;
  }

  function renderHome(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].home;
    const pub = DATA.publications[0];
    const dash1 = DATA.dashboards[0];
    const dash2 = DATA.dashboards[1];

    mount.innerHTML = `
      <section class="hero">
        <div class="container">
          <p class="eyebrow">${t.eyebrow}</p>
          <h1 class="hero-name">
            <span>${DATA.profile.firstName}</span>
            <span>${DATA.profile.lastName}</span>
          </h1>

          <div class="hero-columns">
            <p class="hero-lead">${t.lead}</p>
            <div>
              <p class="hero-bio">${t.bio}</p>
              <div class="btn-row">
                <a class="pill-btn pill-btn--primary" href="research.html">${t.ctaPrimary}</a>
                <a class="pill-btn pill-btn--outline" href="data-code.html">${t.ctaSecondary}</a>
              </div>
            </div>
          </div>

          <div class="meta-strip">
            <span><strong>${t.stripRole}</strong></span>
            <span>${t.stripLocation}</span>
            <span>${t.stripTopics}</span>
          </div>

          <div class="published-strip">
            <span class="published-label">${t.publishedLabel}</span>
            <div class="published-items">
              ${DATA.publishedStrip
                .map((item, idx) =>
                  idx === 0
                    ? `<span>${item}</span>`
                    : `<span class="published-sep">*</span><span>${item}</span>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="home-highlights">
        <div class="container">
          <div class="section-kicker-row">
            <p class="section-kicker">${t.highlightsKicker}</p>
            <a class="inline-link" href="data-code.html">${t.highlightsMore}</a>
          </div>

          <div class="highlights-grid">
            <a class="highlight-box" href="research.html">
              <div>
                <span class="highlight-tag">${pub.year} · ${pub.type[lang]}</span>
                <h2 class="highlight-title">${pub.title}</h2>
                <p class="highlight-desc">${pub.summary[lang]}</p>
              </div>
              <div class="highlight-action">
                <span>${pub.venueShort}</span>
                <span>→</span>
              </div>
            </a>

            <a class="highlight-box" href="${dash1.url}" target="_blank" rel="noopener noreferrer">
              <div>
                <span class="highlight-tag">${dash1.kicker[lang]}</span>
                <h2 class="highlight-title">${dash1.title[lang]}</h2>
                <p class="highlight-desc">${dash1.summary[lang]}</p>
              </div>
              <div class="highlight-action">
                <span>Vercel App</span>
                <span>↗</span>
              </div>
            </a>

            <a class="highlight-box" href="${dash2.url}" target="_blank" rel="noopener noreferrer">
              <div>
                <span class="highlight-tag">${dash2.kicker[lang]}</span>
                <h2 class="highlight-title">${dash2.title[lang]}</h2>
                <p class="highlight-desc">${dash2.summary[lang]}</p>
              </div>
              <div class="highlight-action">
                <span>Vercel App</span>
                <span>↗</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderResearch(lang) {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    const t = DATA.ui[lang].research;
    const p = DATA.profile;

    const scholarLinks = [
      p.orcid ? { label: "ORCID ↗", url: p.orcid } : null,
      p.googleScholar ? { label: "Google Scholar ↗", url: p.googleScholar } : null,
      p.ctiVitae ? { label: "CTI Vitae ↗", url: p.ctiVitae } : null,
      { label: "LinkedIn ↗", url: p.linkedin },
      { label: "GitHub ↗", url: p.github }
    ].filter(Boolean);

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

        <div class="research-toolbar">
          <div class="filter-group" role="tablist" aria-label="Publication filters">
            <button type="button" class="filter-pill is-active" data-filter="all">${t.filterAll} (${DATA.publications.length})</button>
            <button type="button" class="filter-pill" data-filter="article">${t.filterArticle} (${DATA.publications.filter((x) => x.category === "article").length})</button>
          </div>
          <div class="scholar-links">
            ${scholarLinks
              .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
              .join("")}
          </div>
        </div>

        <div class="ledger-list" id="ledger-list">
          ${DATA.publications
            .map(
              (pub) => `
              <article class="paper-entry" data-category="${pub.category}">
                <aside class="paper-rail">
                  <div class="paper-year">${pub.year}</div>
                  <span class="paper-type">${pub.type[lang]}</span>
                  <span class="paper-venue-short">${pub.venueShort}</span>
                  ${pub.openAccess ? '<span class="paper-badge-oa">Open Access · DOI</span>' : ""}
                </aside>

                <div class="paper-main">
                  <h2 class="paper-title">
                    <a href="${pub.articleUrl}" target="_blank" rel="noopener noreferrer">${pub.title}</a>
                  </h2>
                  <p class="paper-authors">${pub.authorsHtml} (${pub.year}). <em>${pub.venueFull}</em>.</p>
                  <p class="paper-summary">${pub.summary[lang]}</p>

                  <div class="spec-table">
                    <div class="spec-row">
                      <span class="spec-key">${t.methodologyLabel}</span>
                      <span class="spec-val">${pub.methodology[lang]}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-key">${t.corpusLabel}</span>
                      <span class="spec-val">${pub.corpus[lang]}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-key">${t.venueLabel}</span>
                      <span class="spec-val">${pub.venueFull}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-key">${t.doiLabel}</span>
                      <span class="spec-val"><a href="${pub.doiUrl}" target="_blank" rel="noopener noreferrer">${pub.doi}</a></span>
                    </div>
                  </div>

                  <div class="paper-actions">
                    <button type="button" class="action-toggle" data-cite-toggle="${pub.id}" aria-expanded="false">
                      ${t.citeBtn} ▾
                    </button>
                    <a class="action-link" href="${pub.articleUrl}" target="_blank" rel="noopener noreferrer">${t.readArticle}</a>
                    <a class="action-link" href="${pub.doiUrl}" target="_blank" rel="noopener noreferrer">${t.openDoi}</a>
                  </div>

                  <div class="drawer" id="cite-drawer-${pub.id}" hidden>
                    <div class="cite-tabs">
                      <div class="cite-tab-btns">
                        <button type="button" class="cite-tab is-active" data-cite-format="apa" data-pub="${pub.id}">APA 7th</button>
                        <button type="button" class="cite-tab" data-cite-format="bibtex" data-pub="${pub.id}">BibTeX</button>
                      </div>
                      <button type="button" class="copy-btn" data-copy-pub="${pub.id}">${t.copyBtn}</button>
                    </div>
                    <pre class="cite-box" id="cite-box-${pub.id}"></pre>
                  </div>
                </div>
              </article>
            `
            )
            .join("")}
        </div>

        ${
          DATA.profile.showPrototypeNote
            ? `<div class="prototype-note">
                <p>${t.prototypeNote}</p>
                <a class="inline-link" href="data-code.html">${DATA.ui[lang].nav.dataCode} →</a>
              </div>`
            : ""
        }
      </div>
    `;

    // Initialize citation boxes safely with textContent
    const activeFormat = {};
    DATA.publications.forEach((pub) => {
      activeFormat[pub.id] = "apa";
      const box = document.getElementById(`cite-box-${pub.id}`);
      if (box) box.textContent = pub.apa;
    });

    // Citation drawer toggle
    mount.querySelectorAll("[data-cite-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.citeToggle;
        const drawer = document.getElementById(`cite-drawer-${id}`);
        if (!drawer) return;
        const willOpen = drawer.hidden;
        drawer.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

    // APA / BibTeX switch
    mount.querySelectorAll(".cite-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.pub;
        const fmt = tab.dataset.citeFormat;
        const pub = DATA.publications.find((x) => x.id === id);
        const box = document.getElementById(`cite-box-${id}`);
        if (!pub || !box) return;

        activeFormat[id] = fmt;
        tab.parentElement.querySelectorAll(".cite-tab").forEach((b) => b.classList.remove("is-active"));
        tab.classList.add("is-active");
        box.textContent = fmt === "bibtex" ? pub.bibtex : pub.apa;
        box.classList.toggle("is-bibtex", fmt === "bibtex");
      });
    });

    // Copy citation button
    mount.querySelectorAll("[data-copy-pub]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.copyPub;
        const pub = DATA.publications.find((x) => x.id === id);
        if (!pub) return;
        const text = activeFormat[id] === "bibtex" ? pub.bibtex : pub.apa;
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const area = document.createElement("textarea");
          area.value = text;
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        const original = t.copyBtn;
        btn.textContent = t.copiedBtn;
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      });
    });

    // Filter pills
    mount.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.dataset.filter;
        mount.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("is-active"));
        pill.classList.add("is-active");
        mount.querySelectorAll(".paper-entry").forEach((entry) => {
          entry.hidden = filter !== "all" && entry.dataset.category !== filter;
        });
      });
    });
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

                  <div class="project-body">
                    <p class="project-kicker">${item.kicker[lang]}</p>
                    <h2 class="project-title">${item.title[lang]}</h2>
                    <p class="project-desc">${item.summary[lang]}</p>

                    <div class="project-specs">
                      ${item.specs
                        .map(
                          (row) => `
                          <div class="spec-row">
                            <span class="spec-key">${row.key[lang]}</span>
                            <span class="spec-val">${row.val[lang]}</span>
                          </div>
                        `
                        )
                        .join("")}
                    </div>

                    ${
                      item.methodNote
                        ? `<div class="method-toggle-wrap">
                            <button type="button" class="action-toggle" data-method-toggle="${item.id}" aria-expanded="false">
                              ${t.methodBtn} ▾
                            </button>
                            <div class="method-note" id="method-note-${item.id}" hidden>${item.methodNote[lang]}</div>
                          </div>`
                        : ""
                    }

                    <a class="repo-bar" href="${item.url}" target="_blank" rel="noopener noreferrer">
                      <span class="repo-bar-label">${item.barPath}</span>
                      <span class="repo-bar-badge">${t.privateBadge} ↗</span>
                    </a>

                    <a class="project-cta" href="${item.url}" target="_blank" rel="noopener noreferrer">
                      <span>${t.openApp}</span>
                    </a>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;

    mount.querySelectorAll("[data-method-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.methodToggle;
        const panel = document.getElementById(`method-note-${id}`);
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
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

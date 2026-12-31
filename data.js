/* ==========================================================================
   Portfolio Content Data — Gian Medina Palpa
   Edit this single file to add your remaining 3 publications, email, ORCID,
   or future data science projects.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "Gian Medina Palpa",
    firstName: "Gian",
    lastName: "Medina Palpa",
    location: "Peru",
    linkedin: "https://www.linkedin.com/in/gianmedinapalpa/",
    linkedinLabel: "linkedin.com/in/gianmedinapalpa",
    github: "https://github.com/gianmedinap/",
    githubLabel: "github.com/gianmedinap",
    // Optional: fill these in whenever ready (leave "" to hide automatically)
    email: "",
    orcid: "",
    googleScholar: "",
    ctiVitae: "",
    showPrototypeNote: true
  },

  ui: {
    en: {
      nav: {
        home: "Home",
        research: "Research",
        dataCode: "Data & Code",
        contact: "Contact"
      },
      home: {
        eyebrow: "SOCIOLOGIST · RESEARCH & DATA SCIENCE · PERU",
        lead: "Researcher and data science practitioner. I study public innovation, socio-environmental vulnerability, disability, and social policy in Peru.",
        bio: "I combine mixed-methods academic research, spatial analysis, and interactive dashboards to translate administrative and territorial datasets into actionable public evidence.",
        ctaPrimary: "See research →",
        ctaSecondary: "Data & Code",
        stripRole: "RESEARCH & DATA SCIENCE",
        stripLocation: "PERU",
        stripTopics: "PUBLIC INNOVATION / SOCIO-ENVIRONMENTAL VULNERABILITY / SOCIAL POLICY & RIGHTS",
        publishedLabel: "PUBLISHED & DATA IN",
        highlightsKicker: "SELECTED WORK",
        highlightsMore: "Explore all dashboards →"
      },
      research: {
        title: "Research",
        subtitle: "Peer-reviewed academic publications and empirical studies on social policy, disability, and institutional dynamics in Peru.",
        filterAll: "All",
        filterArticle: "Journal Articles",
        methodologyLabel: "METHODOLOGY",
        corpusLabel: "CORPUS / PERIOD",
        venueLabel: "PUBLICATION",
        doiLabel: "DOI",
        citeBtn: "Cite (APA / BibTeX)",
        readArticle: "Read article →",
        openDoi: "DOI ↗",
        copyBtn: "Copy citation",
        copiedBtn: "Copied ✓",
        prototypeNote: "Prototype showing 1 of 4 academic publications. Add the remaining 3 entries in data.js and set showPrototypeNote: false when ready."
      },
      dataCode: {
        title: "Data & Code",
        subtitle: "Interactive public dashboards and territorial vulnerability indices built with official administrative and satellite datasets.",
        dataLabel: "DATA",
        scopeLabel: "MODULES",
        frameworksLabel: "FRAMEWORKS",
        dimensionsLabel: "DIMENSIONS",
        accessLabel: "SOURCE",
        methodBtn: "Full methodological note",
        openApp: "Open the app →",
        privateBadge: "PRIVATE REPO · LIVE"
      },
      contact: {
        title: "Contact",
        subtitle: "Open to academic collaborations, applied data science projects, and public policy research.",
        lead: "Interested in collaborating on empirical research, public-sector data visualization, or socio-environmental analysis?",
        note: "Reach out via LinkedIn or explore my technical profile on GitHub. Both interactive dashboards remain publicly accessible via Vercel.",
        emailPlaceholder: "Add your email in data.js"
      },
      footer: {
        rights: "Gian Medina Palpa · Research & Data Science"
      }
    },

    es: {
      nav: {
        home: "Inicio",
        research: "Investigación",
        dataCode: "Datos y Código",
        contact: "Contacto"
      },
      home: {
        eyebrow: "SOCIÓLOGO · INVESTIGACIÓN Y CIENCIA DE DATOS · PERÚ",
        lead: "Investigador y especialista en ciencia de datos. Estudio innovación pública, vulnerabilidad socioambiental, discapacidad y políticas sociales en el Perú.",
        bio: "Combino investigación académica de enfoque mixto, análisis espacial y tableros interactivos para convertir registros administrativos y datos territoriales en evidencia pública.",
        ctaPrimary: "Ver investigación →",
        ctaSecondary: "Datos y Código",
        stripRole: "INVESTIGACIÓN Y CIENCIA DE DATOS",
        stripLocation: "PERÚ",
        stripTopics: "INNOVACIÓN PÚBLICA / VULNERABILIDAD SOCIOAMBIENTAL / POLÍTICAS SOCIALES Y DERECHOS",
        publishedLabel: "PUBLICACIONES Y DATOS EN",
        highlightsKicker: "TRABAJO DESTACADO",
        highlightsMore: "Explorar tableros →"
      },
      research: {
        title: "Investigación",
        subtitle: "Publicaciones académicas arbitradas y estudios empíricos sobre políticas sociales, discapacidad y dinámicas institucionales en el Perú.",
        filterAll: "Todas",
        filterArticle: "Artículos arbitrados",
        methodologyLabel: "METODOLOGÍA",
        corpusLabel: "CORPUS / PERIODO",
        venueLabel: "PUBLICACIÓN",
        doiLabel: "DOI",
        citeBtn: "Citar (APA / BibTeX)",
        readArticle: "Leer artículo →",
        openDoi: "DOI ↗",
        copyBtn: "Copiar cita",
        copiedBtn: "Copiado ✓",
        prototypeNote: "Prototipo con 1 de 4 publicaciones académicas. Agrega las 3 restantes en data.js y cambia showPrototypeNote a false cuando esté listo."
      },
      dataCode: {
        title: "Datos y Código",
        subtitle: "Tableros interactivos y sistemas de indicadores construidos con registros administrativos y monitoreo satelital oficial.",
        dataLabel: "DATOS",
        scopeLabel: "MÓDULOS",
        frameworksLabel: "MARCOS",
        dimensionsLabel: "DIMENSIONES",
        accessLabel: "REPOSITORIO",
        methodBtn: "Nota metodológica completa",
        openApp: "Abrir tablero →",
        privateBadge: "REPO PRIVADO · EN VIVO"
      },
      contact: {
        title: "Contacto",
        subtitle: "Disponible para colaboraciones académicas, proyectos de ciencia de datos aplicada e investigación en políticas públicas.",
        lead: "¿Buscas colaborar en investigación empírica, visualización de datos para el sector público o análisis socioambiental?",
        note: "Puedes escribirme por LinkedIn o revisar mi perfil en GitHub. Los tableros interactivos están publicados de acceso abierto en Vercel.",
        emailPlaceholder: "Agrega tu correo en data.js"
      },
      footer: {
        rights: "Gian Medina Palpa · Investigación y Ciencia de Datos"
      }
    }
  },

  publishedStrip: [
    "Contratexto · Universidad de Lima",
    "PCM · Secretaría de Gestión Pública",
    "Geobosques · SERNANP · MINCUL"
  ],

  publications: [
    {
      id: "contratexto-2023-discapacidad",
      year: "2023",
      category: "article",
      type: {
        en: "Peer-Reviewed Article",
        es: "Artículo arbitrado"
      },
      venueShort: "Contratexto · N.º 40",
      openAccess: true,
      title: "Representación de las personas con discapacidad en el Perú en las noticias de medios digitales periodísticos en el contexto del COVID-19",
      authorsHtml: "<strong>Medina Palpa, G.</strong>, Escalante, J., Ramos Obregón, V., Saravia Yupanqui, M. G., &amp; Chávez Reto, D. A.",
      venueFull: "Contratexto, 040, 149–170 · Universidad de Lima",
      summary: {
        en: "This study analyzed how disability was represented in Peru's three most-read digital news outlets (El Comercio, La República, and Trome) between March 2020 and June 2022, using a mixed-methods approach.",
        es: "Esta investigación analizó la forma en que se representó la discapacidad en los tres medios digitales periodísticos más leídos en el Perú (El Comercio, La República y Trome) entre marzo de 2020 y junio de 2022. Para ello, se empleó un enfoque mixto."
      },
      methodology: {
        en: "Qualitative – Quantitative (Mixed Methods)",
        es: "Cualitativa - cuantitativa (Mixta)"
      },
      corpus: {
        en: "El Comercio, La República & Trome · March 2020 – June 2022",
        es: "El Comercio, La República y Trome · Marzo 2020 – Junio 2022"
      },
      doi: "10.26439/contratexto2023.n40.6366",
      doiUrl: "https://doi.org/10.26439/contratexto2023.n40.6366",
      articleUrl: "https://revistas.ulima.edu.pe/index.php/contratexto/article/view/6366",
      apa: "Medina Palpa, G., Escalante, J., Ramos Obregón, V., Saravia Yupanqui, M. G., & Chávez Reto, D. A. (2023). Representación de las personas con discapacidad en el Perú en las noticias de medios digitales periodísticos en el contexto del COVID-19. Contratexto, 040, 149-170. https://doi.org/10.26439/contratexto2023.n40.6366",
      bibtex: `@article{medinapalpa2023discapacidad,
  author  = {Medina Palpa, Gian and Escalante, Juan and Ramos Obreg{\\'o}n, Valquiria and Saravia Yupanqui, Michael Germ{\\'a}n and Ch{\\'a}vez Reto, Dante Abad},
  title   = {Representaci{\\'o}n de las personas con discapacidad en el Per{\\'u} en las noticias de medios digitales period{\\'i}sticos en el contexto del COVID-19},
  journal = {Contratexto},
  number  = {40},
  pages   = {149--170},
  year    = {2023},
  doi     = {10.26439/contratexto2023.n40.6366},
  url     = {https://revistas.ulima.edu.pe/index.php/contratexto/article/view/6366}
}`
    }
    // Add your next 3 academic publications here following the exact same structure!
  ],

  dashboards: [
    {
      id: "innovacion-publica-pcm",
      image: "assets/img/dashboard-innovacion-publica.png",
      imageAlt: "Dashboard de Innovación Pública — Secretaría de Gestión Pública (PCM)",
      kicker: {
        en: "WEB APP · PUBLIC ADMINISTRATION",
        es: "TABLERO WEB · GESTIÓN PÚBLICA"
      },
      title: {
        en: "Innovación Pública: Monitoring Public-Sector Innovation (PCM)",
        es: "Innovación Pública: monitoreo de gestión estatal (PCM)"
      },
      summary: {
        en: "Interactive monitoring platform consolidating technical assistance (4,389 participants across 227 public entities), user satisfaction (91%), and institutional public innovation portfolios (PIIP: 143 reporting entities, 110 implementing) under Peru's Technical Standard for Public Innovation Management.",
        es: "Plataforma interactiva que consolida los registros de asistencia técnica (4,389 participantes en 227 entidades), satisfacción del servicio (91%) y el Portafolio Institucional de Innovación Pública (PIIP: 143 entidades que reportaron y 110 que implementaron) en el marco de la Norma Técnica de Innovación Pública."
      },
      specs: [
        {
          key: { en: "DATA", es: "DATOS" },
          val: {
            en: "Administrative records — Secretaría de Gestión Pública (SGP), Presidencia del Consejo de Ministros (PCM)",
            es: "Registros administrativos de la Secretaría de Gestión Pública (SGP) — Presidencia del Consejo de Ministros (PCM)"
          }
        },
        {
          key: { en: "MODULES", es: "MÓDULOS" },
          val: {
            en: "Technical Assistance · Satisfaction Survey (AT) · Institutional Portfolio (PIIP)",
            es: "Asistencia técnica · Satisfacción AT · Portafolio Institucional (PIIP)"
          }
        },
        {
          key: { en: "ACCESS", es: "ACCESO" },
          val: {
            en: "Public deployment on Vercel (private GitHub repository)",
            es: "Despliegue público en Vercel (repositorio privado en GitHub)"
          }
        }
      ],
      methodNote: null,
      barPath: "vercel / asistenciasinnovacionpublica",
      url: "https://asistenciasinnovacionpublica-2q588r641-gianmedinap.vercel.app/"
    },
    {
      id: "vulnerabilidad-socioambiental-peru",
      image: "assets/img/dashboard-vulnerabilidad-socioambiental.png",
      imageAlt: "Índice de Vulnerabilidad Socioambiental del Perú — Estado ecológico simbólico del territorio",
      kicker: {
        en: "SPATIAL INDEX · SOCIO-ENVIRONMENTAL",
        es: "ÍNDICE ESPACIAL · SOCIOAMBIENTAL"
      },
      title: {
        en: "Socio-Environmental Vulnerability Index of Peru (2001–2025)",
        es: "Índice de Vulnerabilidad Socioambiental del Perú (2001–2025)"
      },
      summary: {
        en: "Consolidates 25 years of satellite forest monitoring, wildfire records, protected natural areas, and indigenous territorial rights into a 5-dimension Socio-Environmental Vulnerability Index across Peru.",
        es: "Consolida 25 años de monitoreo satelital de bosques, incendios forestales, áreas naturales protegidas y derechos territoriales indígenas en un Índice de vulnerabilidad socioambiental de 5 dimensiones para el Perú."
      },
      specs: [
        {
          key: { en: "DIMENSIONS", es: "DIMENSIONES" },
          val: {
            en: "Deforestation · Wildfires · Remaining primary forest · Indigenous presence · Institutional & tenure vulnerability",
            es: "Deforestación · Incendios forestales · Bosque primario remanente · Presencia indígena · Vulnerabilidad institucional y de tenencia"
          }
        },
        {
          key: { en: "DATA", es: "DATOS" },
          val: {
            en: "Geobosques (2001–2025) · Global Forest Watch · SERNANP · MINCUL (BDPI & PIACI Reserves)",
            es: "Geobosques (2001–2025) · Global Forest Watch · SERNANP · MINCUL (BDPI y Reservas PIACI)"
          }
        },
        {
          key: { en: "FRAMEWORKS", es: "MARCOS" },
          val: {
            en: "IPCC AR6 · UNESCO CVI / LINKS · CENEPRED",
            es: "IPCC AR6 · UNESCO CVI / LINKS · CENEPRED"
          }
        }
      ],
      methodNote: {
        en: "This visualization consolidates 25 years of satellite forest monitoring (Geobosques 2001–2025), wildfires (Global Forest Watch), protected natural areas (SERNANP), and indigenous territorial rights (MINCUL — BDPI and PIACI Reserves) into a 5-dimension Socio-Environmental Vulnerability Index: deforestation, wildfires, remaining primary forest, indigenous presence, and institutional and tenure vulnerability. Its design is grounded in evidence and methodological frameworks from the Intergovernmental Panel on Climate Change Sixth Assessment Report (IPCC AR6), UNESCO's Climate Vulnerability Index and Local and Indigenous Knowledge Systems programme (UNESCO CVI / LINKS), and Peru's National Center for Disaster Risk Estimation, Prevention and Reduction (CENEPRED).",
        es: "Esta visualización consolida 25 años de monitoreo satelital de bosques (Geobosques 2001–2025), incendios forestales (Global Forest Watch), áreas naturales protegidas (SERNANP) y derechos territoriales indígenas (MINCUL — BDPI y Reservas PIACI) en un Índice de vulnerabilidad socioambiental de 5 dimensiones: deforestación, incendios forestales, bosque primario remanente, presencia indígena y vulnerabilidad institucional y de tenencia. Su construcción se fundamenta en evidencia y marcos metodológicos del Grupo Intergubernamental de Expertos sobre el Cambio Climático — Sexto Informe de Evaluación (IPCC AR6), el Índice de Vulnerabilidad Climática y el programa Sistemas de Conocimiento Local e Indígena de la Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura (UNESCO CVI / LINKS), y el Centro Nacional de Estimación, Prevención y Reducción del Riesgo de Desastres del Perú (CENEPRED)."
      },
      barPath: "vercel / vulnerabilidad-socioambiental-peru",
      url: "https://vulnerabilidad-socioambiental-peru.vercel.app/"
    }
  ]
};

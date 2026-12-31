/* ==========================================================================
   Portfolio Content Data — Gian Medina Palpa
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "Gian Medina Palpa",
    firstName: "Gian",
    lastName: "Medina Palpa",
    location: "Perú",
    linkedin: "https://www.linkedin.com/in/gianmedinapalpa/",
    linkedinLabel: "linkedin.com/in/gianmedinapalpa",
    github: "https://github.com/gianmedinap/",
    githubLabel: "github.com/gianmedinap",
    // Optional: fill these in whenever ready (leave "" to hide automatically)
    email: "",
    orcid: ""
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
        eyebrow: "SOCIOLOGIST – PERU",
        description: [
          "Sociology professional with experience in research and generating evidence for informed decision-making. Interested in public policy, public innovation, disability studies, and governance.",
          "Researcher and data science specialist. I study public innovation, socio-environmental vulnerability, disability, and social policy in Peru."
        ],
        keywordsLabel: "AREAS OF INTEREST",
        keywords: [
          "Public Policy",
          "Public Innovation",
          "Disability Studies",
          "Governance",
          "Data Science",
          "Socio-environmental Vulnerability",
          "Social Policy",
          "Social Research"
        ],
        ctaPrimary: "See research →",
        ctaSecondary: "Data & Code"
      },
      research: {
        title: "Research",
        filterAll: "All",
        approachLabel: "APPROACH",
        openLink: "View document →"
      },
      dataCode: {
        title: "Data & Code",
        subtitle: "Interactive public dashboards and territorial vulnerability indices built with official administrative and satellite datasets.",
        dataLabel: "DATA",
        accessLabel: "ACCESS",
        openApp: "Open dashboard →"
      },
      contact: {
        title: "Contact",
        subtitle: "Open to academic collaborations, applied data science projects, and public policy research.",
        lead: "Interested in collaborating on empirical research, public-sector data visualization, or socio-environmental analysis?",
        note: "Reach out via LinkedIn or explore my technical profile on GitHub. Both interactive dashboards remain publicly accessible via Vercel.",
        emailPlaceholder: "Add your email in data.js"
      },
      footer: {
        rights: "Gian Medina Palpa"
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
        eyebrow: "SOCIÓLOGO – PERÚ",
        description: [
          "Profesional en sociología con experiencia en investigación y generación de evidencia para tomar decisiones informadas. Con interés en políticas públicas, innovación pública, estudios de la discapacidad y gobernanza.",
          "Investigador y especialista en ciencia de datos. Estudio innovación pública, vulnerabilidad socioambiental, discapacidad y políticas sociales en el Perú."
        ],
        keywordsLabel: "TEMAS DE INTERÉS",
        keywords: [
          "Políticas públicas",
          "Innovación pública",
          "Estudios de la discapacidad",
          "Gobernanza",
          "Ciencia de datos",
          "Vulnerabilidad socioambiental",
          "Políticas sociales",
          "Investigación social"
        ],
        ctaPrimary: "Ver investigación →",
        ctaSecondary: "Datos y Código"
      },
      research: {
        title: "Investigación",
        filterAll: "Todas",
        approachLabel: "ENFOQUE",
        openLink: "Ver documento →"
      },
      dataCode: {
        title: "Datos y Código",
        subtitle: "Tableros interactivos y sistemas de indicadores construidos con registros administrativos y monitoreo satelital oficial.",
        dataLabel: "DATOS",
        accessLabel: "ACCESO",
        openApp: "Abrir tablero →"
      },
      contact: {
        title: "Contacto",
        subtitle: "Disponible para colaboraciones académicas, proyectos de ciencia de datos aplicada e investigación en políticas públicas.",
        lead: "¿Buscas colaborar en investigación empírica, visualización de datos para el sector público o análisis socioambiental?",
        note: "Puedes escribirme por LinkedIn o revisar mi perfil en GitHub. Los tableros interactivos están publicados de acceso abierto en Vercel.",
        emailPlaceholder: "Agrega tu correo en data.js"
      },
      footer: {
        rights: "Gian Medina Palpa"
      }
    }
  },

  publications: [
    {
      id: "costos-discapacidad-2025",
      year: "2025",
      type: {
        en: "Working Paper",
        es: "Documento de trabajo"
      },
      title: "Costos asociados a la discapacidad en los hogares del Perú: un enfoque mixto.",
      authorsHtml: "Luzmarí Vargas Fung, <strong>Gian Marcos Medina Palpa</strong>, Bruce Lino Valladares Donayre",
      summary: {
        en: "This study aims to estimate and identify the costs associated with disability in Peruvian households using a mixed-methods approach. Specifically, it evaluates disability-related costs by area of residence and monetary poverty status, identifies the main expenditure categories reported by households with members with disabilities, explores their lived experiences regarding these costs, and analyzes the strategies households use to cope with them.",
        es: "La presente investigación tiene por objetivo principal estimar e identificar los costos asociados a la discapacidad en los hogares del Perú, desde un enfoque mixto. Para lograrlo, los objetivos específicos planteados fueron los siguientes: i) evaluar los costos asociados a la discapacidad, de acuerdo con el ámbito de residencia del hogar; ii) estimar los costos asociados a la discapacidad, según condición de pobreza monetaria del hogar; iii) identificar los rubros donde aparecen los costos asociados a la discapacidad reportados por hogares con miembros con discapacidad; iv) explorar las experiencias de vida de hogares con miembros con discapacidad, en relación con sus costos asociados; y v) analizar las estrategias de los hogares con miembros con discapacidad para enfrentar esos costos."
      },
      approach: {
        en: "Quantitative – Qualitative (Mixed)",
        es: "Cuantitativa – Cualitativa (Mixta)"
      },
      url: "https://www.gob.pe/es/i/6459651"
    },
    {
      id: "amor-masculinidades-2024",
      year: "2024",
      type: {
        en: "Bachelor's Thesis",
        es: "Tesis de licenciatura"
      },
      title: "El amor después del amor: una aproximación a las masculinidades de jóvenes hombres de clase media de Huancayo",
      authorsHtml: "<strong>Gian Marcos Medina Palpa</strong>",
      summary: {
        en: "Understanding what it means to be a man still exhibits a gap regarding historically feminized spaces such as emotions. This study aimed to examine the role of love in the construction of masculinities among young middle-class men in Huancayo.",
        es: "La comprensión de ser hombre, presenta un vacío desde espacios históricamente feminizados, como las emociones. Esta investigación tuvo por objetivo conocer el aporte del amor en la construcción de masculinidades en jóvenes hombres de clase media de Huancayo."
      },
      approach: {
        en: "Qualitative",
        es: "Cualitativo"
      },
      url: "https://repositorio.uncp.edu.pe/server/api/core/bitstreams/b790edce-1011-41c3-9176-fe22e522e907/content"
    },
    {
      id: "contratexto-2023-discapacidad",
      year: "2023",
      type: {
        en: "Peer-Reviewed Article",
        es: "Artículo arbitrado"
      },
      title: "Representación de las personas con discapacidad en el Perú en las noticias de medios digitales periodísticos en el contexto del COVID-19",
      authorsHtml: "<strong>Gian Marcos Medina Palpa</strong>, Juan Escalante, Valquiria Ramos Obregón, Michael Germán Saravia Yupanqui, Dante Abad Chávez Reto",
      summary: {
        en: "This study analyzed how disability was represented in Peru's three most-read digital news outlets (El Comercio, La República, and Trome) between March 2020 and June 2022, using a mixed-methods approach.",
        es: "Esta investigación analizó la forma en que se representó la discapacidad en los tres medios digitales periodísticos más leídos en el Perú (El Comercio, La República y Trome) entre marzo de 2020 y junio de 2022. Para ello, se empleó un enfoque mixto."
      },
      approach: {
        en: "Qualitative – Quantitative (Mixed)",
        es: "Cualitativa – Cuantitativa (Mixta)"
      },
      url: "https://revistas.ulima.edu.pe/index.php/contratexto/article/view/6366"
    },
    {
      id: "conadis-2023-representacion",
      year: "2023",
      type: {
        en: "Working Paper",
        es: "Documento de trabajo"
      },
      title: "Representación de las personas con discapacidad en las noticias de los medios digitales periodísticos en el contexto del Covid-19 en el Perú",
      authorsHtml: "<strong>Gian Marcos Medina Palpa</strong>, Juan Escalante, Valquiria Ramos Obregón, Michael Germán Saravia Yupanqui, Dante Abad Chávez Reto",
      summary: {
        en: "This study evaluates the representation of persons with disabilities in Peru through digital news coverage in the context of COVID-19. Grounded in a rigorous literature review, it proposes four discourses representing persons with disabilities as: (a) dangerous to society, (b) objects of charity, (c) capable of integrating positively into society, and (d) a burden on society.",
        es: "El presente estudio propone evaluar la representación de las personas con discapacidad en el Perú a través de las noticias de los medios digitales periodísticos en el contexto del COVID-19. Para lo cual, en base a una rigurosa revisión de literatura, se propone cuatro discursos que representan a las personas con discapacidad de la siguiente manera: (a) peligrosas para la sociedad, (b) sujetos de caridad, (c) capaces de integrarse positivamente en la sociedad, y (d) carga para la sociedad."
      },
      approach: {
        en: "Qualitative – Quantitative (Mixed)",
        es: "Cualitativo – Cuantitativo (Mixto)"
      },
      url: "https://www.gob.pe/es/i/4109491"
    }
  ],

  dashboards: [
    {
      id: "innovacion-publica-pcm",
      image: "assets/img/dashboard-innovacion-publica.png",
      imageAlt: "Dashboard de Innovación Pública — Secretaría de Gestión Pública (PCM)",
      kicker: {
        en: "PUBLIC MANAGEMENT",
        es: "GESTIÓN PÚBLICA"
      },
      title: {
        en: "Innovación Pública: Monitoring Public-Sector Innovation (PCM)",
        es: "Innovación Pública: monitoreo de gestión estatal (PCM)"
      },
      summary: {
        en: "Interactive platform consolidating technical assistance records and the Institutional Public Innovation Portfolio, within the framework of the implementation of the Technical Standard on the same subject.",
        es: "Plataforma interactiva que consolida los registros de asistencia técnica y del Portafolio Institucional de Innovación Pública, en el marco de la implementación de la Norma Técnica en la misma materia."
      },
      data: {
        en: "Administrative records of the Secretariat of Public Management (SGP) — PCM and National Open Data Platform (Plataforma Nacional de Datos Abiertos)",
        es: "Registros administrativos de la Secretaría de Gestión Pública (SGP) — PCM y Plataforma Nacional de Datos Abiertos"
      },
      access: {
        en: "Public deployment on Vercel (private GitHub repository)",
        es: "Despliegue público en Vercel (repositorio privado en GitHub)"
      },
      url: "https://asistenciasinnovacionpublica-2q588r641-gianmedinap.vercel.app/"
    },
    {
      id: "vulnerabilidad-socioambiental-peru",
      image: "assets/img/dashboard-vulnerabilidad-socioambiental.png",
      imageAlt: "Índice de Vulnerabilidad Socioambiental del Perú — Estado ecológico simbólico del territorio",
      kicker: {
        en: "SOCIO-ENVIRONMENTAL",
        es: "SOCIOAMBIENTAL"
      },
      title: {
        en: "Socio-Environmental Vulnerability Index of Peru (2001–2025)",
        es: "Índice de Vulnerabilidad Socioambiental del Perú (2001–2025)"
      },
      summary: {
        en: "Consolidates 25 years of satellite forest monitoring, wildfire records, protected natural areas, and indigenous territorial rights into a 5-dimension Socio-Environmental Vulnerability Index across Peru.",
        es: "Consolida 25 años de monitoreo satelital de bosques, incendios forestales, áreas naturales protegidas y derechos territoriales indígenas en un Índice de vulnerabilidad socioambiental de 5 dimensiones para el Perú."
      },
      data: {
        en: "Geobosques (2001–2025) · Global Forest Watch · SERNANP · MINCUL (BDPI & PIACI Reserves)",
        es: "Geobosques (2001–2025) · Global Forest Watch · SERNANP · MINCUL (BDPI y Reservas PIACI)"
      },
      access: {
        en: "Public deployment on Vercel (private GitHub repository)",
        es: "Despliegue público en Vercel (repositorio privado en GitHub)"
      },
      url: "https://vulnerabilidad-socioambiental-peru.vercel.app/"
    }
  ]
};

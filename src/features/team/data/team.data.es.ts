import type { TeamMemberTranslation } from '../interfaces/team.interface'

export const TEAM_TRANSLATIONS_ES: Record<
  string /* member slug */,
  TeamMemberTranslation
> = {
  'alan-escudero': {
    role: 'Líder Técnico',
    statusLabel: 'Abierto a oportunidades',
    headline:
      'Hola, soy Alan. Construyo productos digitales confiables y de alto impacto.',
    about: {
      roles: ['Tech Lead - I+D', 'Arquitecto de Blockchain e IA'],
      focus:
        'IA en Google Cloud, blockchain con Solidity y sistemas escalables',
      location: 'Ciudad de México, MX',
      status: 'Disponible para oportunidades selectas',
    },
    projects: {
      'proj-pinkbunny-platform': {
        title: 'PinkBunny Orchestrator',
        description:
          'Plataforma multiservicio con Docker y FastAPI que impulsa los despliegues del estudio, los pipelines de telemetría y los controles automatizados de CI/CD.',
        highlights: [
          'Diseño de una red bridge interna zero-trust con terminación en un proxy inverso Nginx',
          'Reducción del 42% en la latencia p95 de la API mediante pooling asíncrono con SQLAlchemy y caché en Redis',
          'Automatización de la verificación de releases de extremo a extremo con suites de pytest en contenedores',
        ],
      },
      'proj-gcp-ai-suite': {
        title: 'Plataforma empresarial de IA y VertexAI',
        description:
          'Arquitecturas de IA en Google Cloud en Inter.mx que automatizan el procesamiento de documentos y reducen costos operativos.',
        highlights: [
          'Liderazgo en la adopción desde I+D de pipelines de VertexAI y DocumentAI en Google Cloud',
          'Despliegue de microservicios en contenedores con CloudRun, Artifact Registry y Cloud Bucket',
          'Aumento de la precisión en las tareas y de la productividad del equipo, con impacto medible en el negocio',
        ],
      },
      'proj-smart-contracts': {
        title: 'Suite de Web3 y contratos inteligentes',
        description:
          'Contratos inteligentes ERC20, ERC712, ERC721 y ERC1155 en producción, con Hyperledger BESU e identidad digital soberana.',
        highlights: [
          'Implementación de contratos ERC20, ERC712 y ERC1155 para tokens e identidad digital en Dicio.ai',
          'Construcción de redes privadas Hyperledger BESU, oráculos y rastreo con ERC721 en CustomSoft',
          'Automatización de pipelines de CI/CD con GitHub, Travis CI y Docker',
        ],
      },
    },
    experience: [
      {
        year: 'Presente',
        title: 'Tech Lead - Departamento de I+D',
        summary:
          'Liderazgo de iniciativas de IA en Google Cloud (VertexAI, DocumentAI, CloudRun, Firebase) para reducir costos y mejorar la precisión.',
      },
      {
        year: '2021–2023',
        title: 'Desarrollador de contratos inteligentes',
        summary:
          'Diseño de arquitecturas con Node.js, Docker y Web3, con contratos inteligentes ERC20, ERC712 y ERC1155 para identidad digital.',
      },
      {
        year: '2019–2021',
        title: 'Especialista en Blockchain',
        summary:
          'Construcción de contratos ERC721 en Solidity, oráculos, redes privadas Hyperledger BESU y pipelines de CI/CD para DevOps.',
      },
      {
        year: '2018–2019',
        title: 'Líder de desarrollo',
        summary:
          'Liderazgo de Mediadores Digitales (Ethereum, Azure, Angular) y construcción de PoC en React/Solidity con Truffle y Ganache.',
      },
      {
        year: '2016–2018',
        title: 'Gerente de proyectos de infraestructura',
        client: 'BBVA Bancomer Seguros',
        summary:
          'Gestión de planes de proyecto, estimaciones y presupuestos de infraestructura; colaboración en una PoC de puntos universitarios con Ethereum/Geth.',
      },
      {
        year: '2014–2016',
        title: 'Analista y desarrollador de software',
        summary:
          'Desarrollo en ColdFusion, procedimientos almacenados, triggers y servicios web para la actualización del modelo SAT de Tesorería y Presupuestos.',
      },
      {
        year: '2011–2014',
        title: 'Analista de sistemas',
        client: 'BBVA Bancomer Extranet',
        summary:
          'Gestión de infraestructura Webseal/WAS, servicios web, diseño de soluciones, coordinación con la fábrica de software y pruebas de QA.',
      },
    ],
    education: [
      {
        degree: 'Ingeniería en Tecnologías Computacionales',
        period: 'ago 2006 – may 2011',
      },
    ],
    certifications: [
      {
        name: 'Ethereum Smart Contract Developer: Certificate of Proficiency',
        date: 'sep 2018',
      },
    ],
    spokenLanguages: [
      { language: 'Español', level: 'Nativo' },
      { language: 'Inglés', level: 'C1 (TOEFL 633)' },
      { language: 'Japonés', level: 'Básico' },
    ],
    languageSplit: [
      'Java / TypeScript',
      'Node.js y React',
      'Solidity y Web3',
      'Python y Cloud',
    ],
  },
  'hector-balan': {
    role: 'Ingeniero Full Stack y Móvil',
    statusLabel: 'Construyendo en PinkBunny',
    headline:
      'Hola, soy Hector. Construyo productos web, móviles y potenciados con IA.',
    about: {
      roles: [
        'Ingeniero de Software Full Stack y Móvil',
        'Aplicaciones de IA y LLM',
      ],
      focus: 'React, React Native, FastAPI, NestJS y Vertex AI en GCP y AWS',
      location: 'Mérida, Yucatán, MX',
      status: '7 años construyendo productos web, móviles y de IA',
    },
    projects: {
      'proj-softhector': {
        title: 'Soft Hector (en desarrollo)',
        description:
          'Plataforma de negocio full stack en desarrollo: frontend con renderizado en servidor, API modular y un entorno que se levanta con un comando.',
        highlights: [
          'Frontend React Router SSR con BFF y sesiones en cookie httpOnly',
          'API modular en NestJS y PostgreSQL con almacenamiento de archivos compatible con S3',
          'Orquestación con Docker Compose para local y producción',
        ],
      },
      'proj-folio': {
        title: 'Folio: taller de documentación con IA',
        description:
          'Taller con IA que convierte los repositorios de un sistema terminado en documentación técnica y de usuario completa.',
        highlights: [
          'Manuales técnicos, manuales de usuario y referencia de API',
          'Diagramas de arquitectura, datos y flujos',
          'Planes de pruebas de aceptación, capacitación y documentos de entrega',
        ],
      },
      'proj-ai-workspace': {
        title: 'Workspace de desarrollo con IA',
        description:
          'Workspace listo para copiar para desarrollo asistido por IA en proyectos web, API, móviles o de infraestructura.',
        highlights: [
          'Agentes por rol con compuertas de calidad verificables',
          'Aprobación explícita antes de cada commit y push',
          'Registro de velocidad y tareas en paralelo sin choques',
        ],
      },
      'proj-templates': {
        title: 'Plantillas full stack',
        description:
          'Plantillas de frontend, backend y workspace orientadas a producción que levantan una app completa con un comando.',
        highlights: [
          'Frontend SSR con patrón BFF y cookies httpOnly',
          'API en NestJS y PostgreSQL con rotación de refresh tokens',
          'Plantillas FastAPI orientadas a eventos con workers desacoplados',
        ],
      },
      'proj-handsfree': {
        title: 'HandsFree Shopping',
        description:
          'Servicio para centros comerciales en el que los pickers recogen, resguardan y entregan las bolsas de los compradores: dos apps móviles, un backend y paneles de administración.',
        highlights: [
          'Apps Shopper y Picker para iOS y Android; la app Shopper tiene más de 35 pantallas',
          'Codesarrollo de la API en NestJS y PostgreSQL con autenticación Cognito y eventos en tiempo real con AppSync',
          'Confiabilidad de pagos con Stripe, incluyendo prevención de cobros duplicados y webhooks',
        ],
      },
      'proj-claveteador': {
        title: 'Claveteador Masivo',
        description:
          'Plataforma de IA que identifica códigos internos de la empresa a partir de descripciones en lenguaje natural.',
        highlights: [
          'Automatización de un proceso de búsqueda y clasificación altamente manual',
          'Desacoplamiento del frontend, la API y los workers asíncronos mediante Pub/Sub',
        ],
      },
      'proj-callcenter-ai': {
        title: 'Call Center AI',
        description:
          'Plataforma de inteligencia conversacional que analiza las llamadas entre asesores y clientes potenciales.',
        highlights: [
          'Detecta oportunidades de venta y quejas',
          'Reemplazo de un proceso de análisis manual con workers orientados a eventos y dashboards',
        ],
      },
      'proj-anabot': {
        title: 'Anabot',
        description:
          'Widget web embebible para una plataforma de agentes de IA, distribuido como SDK de JavaScript.',
        highlights: [
          'Se integra de forma independiente en aplicaciones externas',
          'Desplegado en GCP como un recurso listo para CDN',
        ],
      },
      'proj-uphill': {
        title: 'The Uphill Battle',
        description:
          'Marketplace por suscripción que conecta a proveedores de servicios profesionales con clientes.',
        highlights: [
          'Members’ Lobby con eventos, recursos, ofertas de socios, puntos y una consola de administración',
          'Cobro de suscripciones con Stripe, códigos de descuento y enlaces de referido',
          'Integración de un asistente de soporte con IA mediante su API de chat',
        ],
      },
    },
    experience: [
      {
        year: '2021',
        company: 'Consultoría de software',
        title: 'Ingeniero de Software (Full Stack)',
        summary:
          'Productos web, móviles y de IA en una consultora de software, desde desarrollo móvil y frontend hasta ingeniería full stack y de IA.',
      },
      {
        year: '2026',
        title: 'Ingeniero Full Stack y Móvil',
        summary:
          'Apps en React Native, API en NestJS, pagos con Stripe y paneles de administración en Next.js.',
      },
      {
        year: '2026',
        title: 'Ingeniero Full Stack',
        summary:
          'Members’ Lobby, cobro de suscripciones y un asistente de soporte con IA sobre Supabase.',
      },
      {
        title: 'Ingeniero Full Stack',
        summary:
          'Plataformas empresariales de IA y automatización con Vertex AI, además de plantillas reutilizables.',
      },
      {
        title: 'Ingeniero de Software (Full Stack)',
        summary:
          'Migración de una plataforma de RR. HH. con Gemini, extracción de pólizas en PDF, análisis de audio de llamadas y SSR con Remix en GCP.',
      },
      {
        title: 'Ingeniero de Software (Frontend)',
        summary:
          'Herramienta de cálculo hipotecario que redujo el proceso de solicitud de semanas a minutos; integración con Mapbox.',
      },
      {
        title: 'Ingeniero de Software (Frontend)',
        summary:
          'Componentes centrales para una plataforma de soluciones financieras usando Clean Architecture.',
      },
      {
        title: 'Ingeniero de Software (Frontend)',
        summary:
          'Módulos de catálogo y tablas para un e-commerce de útiles escolares, con un sistema de diseño consistente.',
      },
      {
        title: 'Desarrollador de aplicaciones móviles',
        summary:
          'App social en Flutter para golfistas, con más de 8 tipos de apuestas e integración de pagos.',
      },
      {
        year: '2019–2021',
        title: 'Desarrollador de software freelance',
        summary:
          'Desarrollo de software independiente antes de incorporarse a una consultoría de software.',
      },
    ],
    education: [
      {
        degree: 'Ingeniería Mecatrónica',
        period: '2011 – 2015',
      },
    ],
    spokenLanguages: [
      { language: 'Español', level: 'Nativo' },
      { language: 'Inglés', level: 'Intermedio' },
    ],
    languageSplit: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Otros'],
  },
  'sebastian-pineda': {
    role: 'Diseñador UX/UI',
    statusLabel: 'Diseñando experiencias',
    headline:
      'Hola, soy Sebastian. Convierto requerimientos complejos en interfaces que da gusto usar.',
    about: {
      roles: ['Diseñador UX/UI', 'Ilustrador y animador digital'],
      focus: 'Interfaces de producto, sistemas de diseño y experiencias con IA',
      location: 'Ciudad de México, MX',
      status: 'Diseñando productos digitales claros y expresivos',
    },
    projects: {
      'proj-enterprise-ux': {
        title: 'Plataformas empresariales rediseñadas',
        description:
          'Interfaces para plataformas de negocio que convierten necesidades operativas complejas en experiencias claras, consistentes y amigables.',
        highlights: [
          'Flujos de navegación y componentes que hacen el trabajo diario más fácil de entender',
          'Componentes y lineamientos visuales compartidos que mantienen la consistencia',
          'Prototipos funcionales en Figma que alinean diseño y desarrollo',
        ],
      },
      'proj-ai-interfaces': {
        title: 'Interfaces conversacionales con IA',
        description:
          'Diseño de interfaces para soluciones de IA, donde respuestas, tablas y documentos viven en una sola conversación natural.',
        highlights: [
          'Tablas de datos y gestión de documentos dentro del chat',
          'Estados de interacción completos: vacío, cargando y error',
          'Prototipos para validar interacciones antes de construir',
        ],
      },
      'proj-digital-forms': {
        title: 'De hojas de cálculo a formularios digitales',
        description:
          'Diseño y prototipado de formularios digitales que sustituyen la captura manual en archivos Excel.',
        highlights: [
          'Flujos de captura guiados que reducen la fricción',
          'Requerimientos convertidos en wireframes y prototipos funcionales',
        ],
      },
      'proj-brand-motion': {
        title: 'Identidad de marca, ilustración y animación',
        description:
          'Identidades visuales, personajes y animación que dan personalidad propia a marcas y emprendimientos.',
        highlights: [
          'Logotipos vectoriales e identidades visuales completas',
          'Ilustraciones y personajes originales para medios digitales y promocionales',
          'Animación producida con Adobe Creative Suite y Maya',
        ],
      },
    },
    experience: [
      {
        year: '2025–Actualidad',
        title: 'Diseñador UX/UI',
        summary:
          'Plataformas empresariales, formularios digitales e interfaces de IA conversacional, prototipados en Figma y llevados a producción con desarrollo.',
      },
      {
        year: '2024–2025',
        title: 'Diseñador y animador digital freelance',
        summary:
          'Identidades visuales, ilustración, personajes, logotipos vectoriales y animación para marcas y emprendimientos.',
      },
      {
        title: 'Gerente de ventas',
        summary:
          'Liderazgo de personal y operación de tienda, inventarios y exhibición de productos, siempre cerca de lo que necesita el cliente.',
      },
    ],
    education: [
      {
        degree: 'Lic. en Diseño, Animación y Arte Digital',
        period: 'May 2020 – Dic 2024',
      },
    ],
    languageSplit: [
      'Diseño UI',
      'UX y prototipos',
      'Ilustración y marca',
      'Animación y 3D',
    ],
  },
}

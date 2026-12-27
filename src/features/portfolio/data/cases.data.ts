import type { CaseStudy } from '../interfaces/portfolio.interface'

const REPO = 'https://github.com/hector4like6gorillaz/'

// La experiencia del equipo se describe sin nombres ni datos de clientes.
export const CASES: CaseStudy[] = [
  {
    slug: 'mesaviva',
    id: 'proj-mesaviva',
    group: 'product',
    status: 'private',
    techStack: ['React Router 8', 'NestJS', 'PostgreSQL', 'Redux Toolkit'],
    text: {
      en: {
        title: 'Mesaviva',
        summary:
          'Restaurant management system: orders, kitchen and cash register working together. A private initiative.',
        problem:
          'In a busy restaurant, handwritten orders get lost, the kitchen falls behind and closing the register takes too long.',
        solution:
          'One system to run the daily operation, from the table order to the cash close. It is a private project that is not sold to the public, so you will not find it online.',
        features: [
          'Table orders sent to the kitchen',
          'Menu, sales and cash close',
          'Inventory and reports to make decisions',
        ],
      },
      es: {
        title: 'Mesaviva',
        summary:
          'Sistema de gestión para restaurantes: comandas, cocina y caja trabajando juntas. Iniciativa privada.',
        problem:
          'En un restaurante con movimiento, las comandas en papel se pierden, la cocina se atrasa y el corte de caja toma demasiado.',
        solution:
          'Un solo sistema para la operación diaria, desde la comanda en la mesa hasta el corte de caja. Es un proyecto privado que no se vende al público, por eso no lo encontrarás en internet.',
        features: [
          'Comandas por mesa enviadas a cocina',
          'Menú, ventas y corte de caja',
          'Inventario y reportes para decidir',
        ],
      },
    },
  },
  {
    slug: 'condor',
    id: 'proj-condor',
    group: 'product',
    status: 'development',
    techStack: ['React', 'NestJS', 'PostgreSQL', 'Redux Toolkit'],
    text: {
      en: {
        title: 'Condor',
        summary:
          'Condominium management: properties, residents and their registration in one place.',
        problem:
          'Managing a condominium with loose lists and messages makes it hard to know who lives where.',
        solution:
          'A web panel and API to manage condominiums, homes and residents, with guided registration.',
        features: [
          'Condominiums, homes and residents',
          'Resident registration with account confirmation by email',
          'User roles and private access',
        ],
      },
      es: {
        title: 'Condor',
        summary:
          'Administración de condominios: viviendas, residentes y su registro en un solo lugar.',
        problem:
          'Administrar un condominio con listas sueltas y mensajes hace difícil saber quién vive dónde.',
        solution:
          'Un panel web y una API para administrar condominios, viviendas y residentes, con registro guiado.',
        features: [
          'Condominios, viviendas y residentes',
          'Registro de residentes con confirmación de cuenta por correo',
          'Roles de usuario y acceso privado',
        ],
      },
    },
  },
  {
    slug: 'folio',
    id: 'proj-folio',
    group: 'product',
    status: 'development',
    techStack: ['Python', 'LLMs', 'Documentation'],
    text: {
      en: {
        title: 'Folio',
        summary:
          'AI workshop that turns the code of a finished system into its documentation.',
        problem:
          'Systems are delivered without manuals, and knowledge stays in one person’s head.',
        solution:
          'A guided AI process that reads the repositories and produces technical and user documents.',
        features: [
          'Technical and user manuals',
          'Architecture and flow diagrams',
          'Acceptance test plans and handover documents',
        ],
      },
      es: {
        title: 'Folio',
        summary:
          'Taller con IA que convierte el código de un sistema terminado en su documentación.',
        problem:
          'Los sistemas se entregan sin manuales y el conocimiento se queda en la cabeza de una persona.',
        solution:
          'Un proceso guiado con IA que lee los repositorios y produce documentos técnicos y de usuario.',
        features: [
          'Manuales técnicos y de usuario',
          'Diagramas de arquitectura y flujos',
          'Planes de pruebas de aceptación y documentos de entrega',
        ],
      },
    },
  },
  {
    slug: 'design-system',
    id: 'proj-design-system',
    group: 'product',
    status: 'live',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    text: {
      en: {
        title: 'PinkBunny Design System',
        summary: 'Our shared library of interface components.',
        problem:
          'Rebuilding the same buttons and cards on every project wastes time.',
        solution:
          'A component library with its own visual language, used to build this site.',
        features: [
          'Light and dark themes',
          'Reusable, accessible components',
          'One consistent look across products',
        ],
      },
      es: {
        title: 'PinkBunny Design System',
        summary: 'Nuestra biblioteca compartida de componentes de interfaz.',
        problem:
          'Rehacer los mismos botones y tarjetas en cada proyecto quita tiempo.',
        solution:
          'Una biblioteca de componentes con lenguaje visual propio, con la que está hecho este sitio.',
        features: [
          'Temas claro y oscuro',
          'Componentes reutilizables y accesibles',
          'Una imagen consistente entre productos',
        ],
      },
    },
  },
  {
    slug: 'templates',
    id: 'proj-templates',
    group: 'product',
    status: 'template',
    techStack: ['React Router 8', 'NestJS', 'PostgreSQL', 'Docker'],
    repoUrl: `${REPO}workspace-fullstack-template`,
    text: {
      en: {
        title: 'Full stack templates',
        summary: 'Our starting point to build a new product from day one.',
        problem:
          'Setting up a new project takes days before the first feature exists.',
        solution:
          'Frontend, backend and database templates that work together and start with one command.',
        features: [
          'Sign-in and secure sessions already solved',
          'Database and file storage included',
          'Ready to deploy with containers',
        ],
      },
      es: {
        title: 'Plantillas full stack',
        summary: 'Nuestro punto de partida para construir un producto nuevo.',
        problem:
          'Preparar un proyecto nuevo toma días antes de la primera función.',
        solution:
          'Plantillas de frontend, backend y base de datos que funcionan juntas y arrancan con un comando.',
        features: [
          'Inicio de sesión y sesiones seguras ya resueltos',
          'Base de datos y almacenamiento de archivos incluidos',
          'Listas para desplegar con contenedores',
        ],
      },
    },
  },
  {
    slug: 'call-analysis',
    id: 'proj-callcenter-ai',
    group: 'experience',
    status: 'experience',
    techStack: ['Vertex AI', 'FastAPI', 'Remix', 'PostgreSQL'],
    text: {
      en: {
        title: 'Call analysis with AI',
        summary:
          'AI reviews every call of an insurance call center and warns the right person when a case can escalate.',
        problem:
          'Anyone can listen to one call. In a call center with thousands of calls a day, nobody can listen to all of them, and an angry customer can end up in a lawsuit before anyone finds out.',
        solution:
          'A complete platform, with its own interface, where each recording is analyzed by AI as soon as the call ends.',
        steps: [
          'The call ends and its audio goes to the AI',
          'The advisor is scored against the company rubric: opening and closing script, offers, attention and respect',
          'Conflicts are detected: insults or threats of legal action, and whether the problem was solved',
          'Future opportunities are noted from what the customer says',
          'A summary with the overall sentiment is saved and, if there is a threat, a senior manager gets an email immediately to call the customer back',
        ],
        example:
          'A customer asks for car insurance because of an upcoming trip. The system notes it, so travel insurance can be offered to that person later.',
        features: [
          'Quality review of every call, not just a sample',
          'Immediate alerts before a complaint becomes a lawsuit',
          'Sales opportunities that would otherwise be lost',
          'Summaries and dashboards instead of hours of listening',
        ],
      },
      es: {
        title: 'Análisis de llamadas con IA',
        summary:
          'La IA revisa cada llamada de un call center de seguros y avisa a la persona indicada cuando un caso puede escalar.',
        problem:
          'Una llamada cualquiera la puede escuchar. En un call center con miles de llamadas al día nadie puede escucharlas todas, y un cliente molesto puede llegar a una demanda antes de que alguien se entere.',
        solution:
          'Una plataforma completa, con su propia interfaz, donde la IA analiza cada grabación en cuanto termina la llamada.',
        steps: [
          'Termina la llamada y el audio pasa a la IA',
          'Se califica al asesor con la rúbrica de la empresa: speech de inicio y cierre, ofertas, atención y respeto',
          'Se detectan conflictos: insultos o amenazas de demanda, y si el problema se resolvió',
          'Se anotan oportunidades futuras a partir de lo que dice el cliente',
          'Se guarda un resumen con el sentimiento general y, si hay amenaza, un responsable de alto nivel recibe un correo de inmediato para volver a llamar',
        ],
        example:
          'Un cliente pide seguro para su auto porque va a viajar. El sistema lo anota para ofrecerle más adelante un seguro de viajero.',
        features: [
          'Revisión de calidad de todas las llamadas, no de una muestra',
          'Alertas inmediatas antes de que una queja termine en demanda',
          'Oportunidades de venta que se habrían perdido',
          'Resúmenes y dashboards en lugar de horas de escucha',
        ],
      },
    },
  },
  {
    slug: 'code-matching',
    id: 'proj-claveteador',
    group: 'experience',
    status: 'experience',
    techStack: ['Vertex AI', 'FastAPI', 'Remix', 'PostgreSQL'],
    text: {
      en: {
        title: 'Bulk code matching with AI',
        summary:
          'Identifies a company’s internal codes from descriptions written in natural language.',
        problem:
          'Classifying long lists one by one against an internal catalog takes a lot of manual work.',
        solution:
          'AI matches each description with its code, processing large batches in the background.',
        features: [
          'Understands descriptions written in everyday language',
          'Large batches without blocking the user',
          'Replaces a highly manual search and classification',
        ],
      },
      es: {
        title: 'Claveteo masivo con IA',
        summary:
          'Identifica las claves internas de una empresa a partir de descripciones en lenguaje natural.',
        problem:
          'Clasificar listas largas una por una contra un catálogo interno es mucho trabajo manual.',
        solution:
          'La IA empareja cada descripción con su clave y procesa lotes grandes en segundo plano.',
        features: [
          'Entiende descripciones escritas en lenguaje cotidiano',
          'Lotes grandes sin bloquear al usuario',
          'Sustituye una búsqueda y clasificación muy manual',
        ],
      },
    },
  },
]

export const getCaseBySlug = (slug: string): CaseStudy | undefined =>
  CASES.find((item) => item.slug === slug)

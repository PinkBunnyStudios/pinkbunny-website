import type { Locale } from '@pinkbunny/design-system'

export interface SiteTranslations {
  nav: {
    home: string
    portfolio: string
    team: string
    contact: string
    ariaLabel: string
    configuration: string
    collapseSidebar: string
    expandSidebar: string
  }
  titles: {
    home: string
    portfolio: string
    team: string
    contact: string
    notFound: string
  }
  home: {
    heroTitle: string
    headline: string
    heroTagline: string
    primaryCta: string
    secondaryCta: string
    servicesHeading: string
    services: {
      title: string
      description: string
      points: string[]
    }[]
    workHeading: string
    workNote: string
    labels: {
      problem: string
      solution: string
      result: string
    }
    work: {
      title: string
      problem: string
      solution: string
      result: string
    }[]
    processHeading: string
    steps: {
      title: string
      description: string
    }[]
    missionLabel: string
    mission: string
    visionLabel: string
    vision: string
    faqHeading: string
    faq: {
      question: string
      answer: string
    }[]
    closingHeading: string
    closingText: string
  }
  portfolio: {
    heading: string
    actionLabel: string
    ariaLabel: string
    closeLabel: string
    projects: {
      id: string
      title: string
      subtitle: string
      summary: string
    }[]
  }
  team: {
    eyebrow: string
    heading: string
    subtitle: string
    backToTeam: string
    credentialsHeading: string
    educationLabel: string
    certificationsLabel: string
    languagesLabel: string
    experienceHeading: string
    featuredProjectsHeading: string
    contributionsHeading: string
    contributionsSuffix: string
    languageSplitHeading: string
    aboutHeading: string
    aboutLabels: {
      studio: string
      roles: string
      focus: string
      location: string
      status: string
    }
    contactHeading: string
    downloadCv: string
    buildTogether: string
    modalCaseStudy: string
    modalTechStack: string
    modalHighlights: string
    modalLiveDemo: string
    modalViewRepo: string
    modalClose: string
    viewProject: string
    previousProjects: string
    nextProjects: string
    projectsPage: string
    slide: string
    clientLabel: string
    emailLabel: string
    overviewAria: string
    telemetryAria: string
    portraitAlt: string
  }
  contact: {
    title: string
    message: string
    needLabel: string
    needs: string[]
    messageLabel: string
    messagePlaceholder: string
    actionLabel: string
    directLabel: string
    copyLabel: string
    copiedLabel: string
    subject: string
  }
  notFound: {
    title: string
    message: string
    actionLabel: string
  }
  footer: {
    rights: string
    tagline: string
    loadingApi: string
    errorApi: string
  }
}

export const SITE_TRANSLATIONS: Record<Locale, SiteTranslations> = {
  en: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      team: 'The Team',
      contact: 'Contact Us',
      ariaLabel: 'Primary navigation',
      configuration: 'Settings',
      collapseSidebar: 'Minimize navigation',
      expandSidebar: 'Expand navigation',
    },
    titles: {
      home: 'PinkBunnyStudios | Home',
      portfolio: 'PinkBunnyStudios | Portfolio',
      team: 'PinkBunnyStudios | The Team',
      contact: 'PinkBunnyStudios | Contact Us',
      notFound: 'PinkBunnyStudios | 404',
    },
    home: {
      heroTitle: 'PinkBunnyStudios',
      headline: 'Web, apps and AI, built to be used.',
      heroTagline:
        'We are a studio of engineering and design. We work with businesses and startups to turn an idea or a manual process into a product that works.',
      primaryCta: 'Tell us about your project',
      secondaryCta: 'See what we build',
      servicesHeading: 'What we can do for you',
      services: [
        {
          title: 'Launch a product',
          description:
            'Web platforms and mobile apps, from the first prototype to production.',
          points: [
            'Web and mobile apps',
            'APIs, payments and admin panels',
            'Cloud deployment',
          ],
        },
        {
          title: 'Automate with AI',
          description: 'Put AI to work on the tasks that eat your team’s day.',
          points: [
            'Assistants and chatbots',
            'Data extraction from documents',
            'Integration with your systems',
          ],
        },
        {
          title: 'Design and brand',
          description:
            'Interfaces people understand and an identity they remember.',
          points: [
            'UX/UI and prototypes',
            'Design systems',
            'Identity, illustration and motion',
          ],
        },
      ],
      workHeading: 'Built by us',
      workNote: 'Our own projects, so you can judge the craft for yourself.',
      labels: {
        problem: 'Problem',
        solution: 'What we built',
        result: 'Result',
      },
      work: [
        {
          title: 'This website',
          problem:
            'A studio needs to be readable on any screen, in two languages.',
          solution:
            'A bilingual site with light and dark themes, deployed automatically.',
          result:
            'Every approved change reaches production without manual steps.',
        },
        {
          title: 'PinkBunny Design System',
          problem:
            'Rebuilding the same buttons and cards on every project wastes time.',
          solution:
            'A shared library of components with its own visual language.',
          result: 'This site is built with it, with one consistent look.',
        },
        {
          title: 'Full stack templates',
          problem:
            'Setting up a new project takes days before the first feature.',
          solution:
            'Frontend, backend and database templates that work together.',
          result: 'A complete app starts with a single command.',
        },
      ],
      processHeading: 'How we work',
      steps: [
        {
          title: 'Listen',
          description:
            'We talk about the problem, who has it and what success looks like.',
        },
        {
          title: 'Design',
          description:
            'You see screens and a written scope before we write the product.',
        },
        {
          title: 'Build',
          description:
            'We work in short stages and show you progress you can try.',
        },
        {
          title: 'Launch and support',
          description:
            'We publish, hand over documentation and agree on what comes next.',
        },
      ],
      missionLabel: 'Mission',
      mission:
        'To take ideas stuck in spreadsheets or sketches and turn them into products people actually use, explaining every step in plain words.',
      visionLabel: 'Vision',
      vision:
        'To be the studio companies turn to when they want technology to simplify their work and help them grow, with solutions made in Mexico for anywhere in the world.',
      faqHeading: 'Frequently asked questions',
      faq: [
        {
          question: 'How much does a project cost?',
          answer:
            'It depends on the scope. After the first conversation we send a written proposal with price and stages.',
        },
        {
          question: 'How long does it take?',
          answer:
            'The proposal includes a schedule. We prefer to deliver a first usable version early and grow from there.',
        },
        {
          question: 'Do I need to know exactly what I want?',
          answer:
            'No. Bring the problem; defining the solution is part of the work.',
        },
        {
          question: 'Who owns the code and the designs?',
          answer:
            'Ownership and licensing are written into the proposal before any work starts.',
        },
      ],
      closingHeading: 'Have something in mind?',
      closingText:
        'Tell us about it. The first conversation is to understand whether we can help.',
    },
    portfolio: {
      heading: 'Projects Portfolio',
      actionLabel: 'Inspect Project →',
      ariaLabel: 'Projects Portfolio Hero Carousel',
      closeLabel: 'Close',
      projects: [
        {
          id: 'creative-workspace',
          title: 'Creative Workspace',
          subtitle: 'Interactive Studio Environment',
          summary:
            'Interactive creative studio workspace environment built with modular React primitives and real-time telemetry.',
        },
        {
          id: 'developer-workstation',
          title: 'Developer Workstation',
          subtitle: 'High-Performance Cockpit',
          summary:
            'High-performance multi-screen coding cockpit engineered for rapid prototyping and full-stack delivery.',
        },
        {
          id: 'cyberpunk-game',
          title: 'Cyberpunk Game Project',
          subtitle: 'Real-Time 3D & Shaders',
          summary:
            'Real-time Unreal Engine integration, custom neon shaders, and responsive web companion tooling.',
        },
        {
          id: 'brand-system',
          title: 'Pink Bunny Brand System',
          subtitle: 'Design Tokens & UI Kit',
          summary:
            'WCAG 2.1 AA design tokens, bilingual EN/ES support, and corporate styling architecture.',
        },
      ],
    },
    team: {
      eyebrow: 'PinkBunnyStudios',
      heading: 'The Team',
      subtitle:
        'Engineers and designers building reliable, high-impact digital products with precision telemetry and craft.',
      backToTeam: 'Back to The Team',
      credentialsHeading: 'Credentials & Languages',
      educationLabel: 'Education',
      certificationsLabel: 'Certifications',
      languagesLabel: 'Languages',
      experienceHeading: 'Experience',
      featuredProjectsHeading: 'Featured Projects',
      contributionsHeading: 'Year of Contributions',
      contributionsSuffix: 'contributions',
      languageSplitHeading: 'Language Split',
      aboutHeading: 'About',
      aboutLabels: {
        studio: 'Studio',
        roles: 'Roles',
        focus: 'Focus',
        location: 'Location',
        status: 'Status',
      },
      contactHeading: 'Contact',
      downloadCv: 'Download CV',
      buildTogether: "Let's build together",
      modalCaseStudy: 'Case Study',
      modalTechStack: 'Tech Stack',
      modalHighlights: 'Architecture & Highlights',
      modalLiveDemo: 'Live Demo →',
      modalViewRepo: 'View Repository →',
      modalClose: 'Close',
      viewProject: 'View Project',
      previousProjects: 'Previous projects',
      nextProjects: 'Next projects',
      projectsPage: 'Projects page',
      slide: 'Slide',
      clientLabel: 'Client',
      emailLabel: 'Email',
      overviewAria: 'Member overview',
      telemetryAria: 'Developer telemetry',
      portraitAlt: 'portrait',
    },
    contact: {
      title: 'Contact PinkBunnyStudios',
      message:
        'Tell us what you need. Your email app will open with the message ready to send.',
      needLabel: 'What do you need?',
      needs: [
        'A web or mobile product',
        'AI automation',
        'Design or brand',
        'Something else',
      ],
      messageLabel: 'Tell us about it',
      messagePlaceholder: 'What problem do you want to solve?',
      actionLabel: 'Email Our Team',
      directLabel: 'Or write to us directly',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied',
      subject: 'Project enquiry',
    },
    notFound: {
      title: 'Page Not Found',
      message: 'The page you are looking for does not exist or has been moved.',
      actionLabel: 'Return Home',
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'Aesthetics and engineering coexisting harmoniously.',
      loadingApi: 'Loading API message...',
      errorApi: 'Error loading message from server.',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      portfolio: 'Portafolio',
      team: 'El Equipo',
      contact: 'Contáctanos',
      ariaLabel: 'Navegación principal',
      configuration: 'Configuración',
      collapseSidebar: 'Minimizar navegación',
      expandSidebar: 'Expandir navegación',
    },
    titles: {
      home: 'PinkBunnyStudios | Inicio',
      portfolio: 'PinkBunnyStudios | Portafolio',
      team: 'PinkBunnyStudios | El Equipo',
      contact: 'PinkBunnyStudios | Contáctanos',
      notFound: 'PinkBunnyStudios | 404',
    },
    home: {
      heroTitle: 'PinkBunnyStudios',
      headline: 'Web, apps e IA, hechas para usarse.',
      heroTagline:
        'Somos un estudio de ingeniería y diseño. Trabajamos con negocios y startups para convertir una idea o un proceso manual en un producto que funciona.',
      primaryCta: 'Cuéntanos tu proyecto',
      secondaryCta: 'Mira lo que construimos',
      servicesHeading: 'Lo que podemos hacer por ti',
      services: [
        {
          title: 'Lanzar un producto',
          description:
            'Plataformas web y apps móviles, del primer prototipo a producción.',
          points: [
            'Apps web y móviles',
            'APIs, pagos y paneles de administración',
            'Despliegue en la nube',
          ],
        },
        {
          title: 'Automatizar con IA',
          description:
            'Pon la IA a trabajar en las tareas que se comen el día de tu equipo.',
          points: [
            'Asistentes y chatbots',
            'Extracción de datos de documentos',
            'Integración con tus sistemas',
          ],
        },
        {
          title: 'Diseño y marca',
          description:
            'Interfaces que se entienden y una identidad que se recuerda.',
          points: [
            'UX/UI y prototipos',
            'Sistemas de diseño',
            'Identidad, ilustración y animación',
          ],
        },
      ],
      workHeading: 'Hecho por nosotros',
      workNote: 'Proyectos propios, para que juzgues el oficio por ti mismo.',
      labels: {
        problem: 'Problema',
        solution: 'Lo que hicimos',
        result: 'Resultado',
      },
      work: [
        {
          title: 'Este sitio web',
          problem:
            'Un estudio necesita leerse bien en cualquier pantalla y en dos idiomas.',
          solution:
            'Un sitio bilingüe con tema claro y oscuro, y despliegue automático.',
          result: 'Cada cambio aprobado llega a producción sin pasos manuales.',
        },
        {
          title: 'PinkBunny Design System',
          problem:
            'Rehacer los mismos botones y tarjetas en cada proyecto quita tiempo.',
          solution:
            'Una biblioteca compartida de componentes con lenguaje visual propio.',
          result: 'Este sitio está construido con ella y se ve consistente.',
        },
        {
          title: 'Plantillas full stack',
          problem:
            'Preparar un proyecto nuevo toma días antes de la primera función.',
          solution:
            'Plantillas de frontend, backend y base de datos que funcionan juntas.',
          result: 'Una app completa arranca con un solo comando.',
        },
      ],
      processHeading: 'Cómo trabajamos',
      steps: [
        {
          title: 'Escuchar',
          description:
            'Hablamos del problema, de quién lo tiene y de cómo se ve el éxito.',
        },
        {
          title: 'Diseñar',
          description:
            'Ves pantallas y un alcance por escrito antes de que construyamos el producto.',
        },
        {
          title: 'Construir',
          description:
            'Avanzamos en etapas cortas y te mostramos avances que puedes probar.',
        },
        {
          title: 'Lanzar y acompañar',
          description:
            'Publicamos, entregamos documentación y acordamos lo que sigue.',
        },
      ],
      missionLabel: 'Misión',
      mission:
        'Tomar ideas atoradas en hojas de cálculo o bocetos y convertirlas en productos que la gente de verdad usa, explicando cada paso en palabras claras.',
      visionLabel: 'Visión',
      vision:
        'Ser el estudio al que acuden las empresas cuando quieren que la tecnología les simplifique el trabajo y las haga crecer, con soluciones hechas en México para cualquier parte del mundo.',
      faqHeading: 'Preguntas frecuentes',
      faq: [
        {
          question: '¿Cuánto cuesta un proyecto?',
          answer:
            'Depende del alcance. Después de la primera plática enviamos una propuesta escrita con precio y etapas.',
        },
        {
          question: '¿Cuánto tarda?',
          answer:
            'La propuesta incluye un calendario. Preferimos entregar pronto una primera versión usable y crecer desde ahí.',
        },
        {
          question: '¿Necesito saber exactamente qué quiero?',
          answer:
            'No. Trae el problema; definir la solución es parte del trabajo.',
        },
        {
          question: '¿De quién son el código y los diseños?',
          answer:
            'La propiedad y las licencias quedan por escrito en la propuesta antes de empezar.',
        },
      ],
      closingHeading: '¿Tienes algo en mente?',
      closingText:
        'Cuéntanoslo. La primera plática es para entender si podemos ayudarte.',
    },
    portfolio: {
      heading: 'Portafolio de Proyectos',
      actionLabel: 'Ver Proyecto →',
      ariaLabel: 'Carrusel Principal de Portafolio',
      closeLabel: 'Cerrar',
      projects: [
        {
          id: 'creative-workspace',
          title: 'Espacio Creativo',
          subtitle: 'Entorno de Estudio Interactivo',
          summary:
            'Entorno de estudio creativo interactivo construido con primitivas modulares de React y telemetría en tiempo real.',
        },
        {
          id: 'developer-workstation',
          title: 'Estación de Desarrollo',
          subtitle: 'Cabina de Alto Rendimiento',
          summary:
            'Cabina de programación multipantalla diseñada para prototipado rápido y entrega full-stack.',
        },
        {
          id: 'cyberpunk-game',
          title: 'Proyecto Cyberpunk',
          subtitle: '3D en Tiempo Real y Shaders',
          summary:
            'Integración en tiempo real con Unreal Engine, shaders neón personalizados y herramientas web.',
        },
        {
          id: 'brand-system',
          title: 'Sistema de Marca Pink Bunny',
          subtitle: 'Tokens de Diseño y UI Kit',
          summary:
            'Tokens WCAG 2.1 AA, soporte bilingüe EN/ES y arquitectura de estilos corporativos.',
        },
      ],
    },
    team: {
      eyebrow: 'PinkBunnyStudios',
      heading: 'El Equipo',
      subtitle:
        'Ingenieros y diseñadores construyendo productos digitales confiables y de alto impacto con precisión.',
      backToTeam: 'Volver al Equipo',
      credentialsHeading: 'Credenciales e Idiomas',
      educationLabel: 'Educación',
      certificationsLabel: 'Certificaciones',
      languagesLabel: 'Idiomas',
      experienceHeading: 'Experiencia',
      featuredProjectsHeading: 'Proyectos Destacados',
      contributionsHeading: 'Año de Contribuciones',
      contributionsSuffix: 'contribuciones',
      languageSplitHeading: 'Distribución de Lenguajes',
      aboutHeading: 'Acerca de',
      aboutLabels: {
        studio: 'Estudio',
        roles: 'Roles',
        focus: 'Enfoque',
        location: 'Ubicación',
        status: 'Estado',
      },
      contactHeading: 'Contacto',
      downloadCv: 'Descargar CV',
      buildTogether: 'Construyamos juntos',
      modalCaseStudy: 'Caso de Estudio',
      modalTechStack: 'Tecnologías',
      modalHighlights: 'Arquitectura y Logros',
      modalLiveDemo: 'Demo en Vivo →',
      modalViewRepo: 'Ver Repositorio →',
      modalClose: 'Cerrar',
      viewProject: 'Ver Proyecto',
      previousProjects: 'Proyectos anteriores',
      nextProjects: 'Proyectos siguientes',
      projectsPage: 'Página de proyectos',
      slide: 'Página',
      clientLabel: 'Cliente',
      emailLabel: 'Correo',
      overviewAria: 'Resumen del perfil',
      telemetryAria: 'Actividad de desarrollo',
      portraitAlt: 'retrato',
    },
    contact: {
      title: 'Contacta a PinkBunnyStudios',
      message:
        'Cuéntanos qué necesitas. Se abrirá tu app de correo con el mensaje listo para enviar.',
      needLabel: '¿Qué necesitas?',
      needs: [
        'Un producto web o móvil',
        'Automatización con IA',
        'Diseño o marca',
        'Otra cosa',
      ],
      messageLabel: 'Cuéntanos',
      messagePlaceholder: '¿Qué problema quieres resolver?',
      actionLabel: 'Enviar Correo',
      directLabel: 'O escríbenos directo',
      copyLabel: 'Copiar correo',
      copiedLabel: 'Copiado',
      subject: 'Consulta de proyecto',
    },
    notFound: {
      title: 'Página no encontrada',
      message: 'La página que buscas no existe o se movió.',
      actionLabel: 'Volver al Inicio',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      tagline: 'Estética e ingeniería coexistiendo en armonía.',
      loadingApi: 'Cargando mensaje del servidor...',
      errorApi: 'Error al cargar el mensaje del servidor.',
    },
  },
}

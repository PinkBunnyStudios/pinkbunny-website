import type { Locale } from '@pinkbunny/design-system';

export interface SiteTranslations {
  nav: {
    home: string;
    portfolio: string;
    team: string;
    contact: string;
    ariaLabel: string;
    configuration: string;
    collapseSidebar: string;
    expandSidebar: string;
  };
  titles: {
    home: string;
    portfolio: string;
    team: string;
    contact: string;
    notFound: string;
  };
  home: {
    heroTitle: string;
    heroTagline: string;
    exploreCta: string;
    servicesHeading: string;
    skillsHeading: string;
    commitDashboardTitle: string;
    services: {
      title: string;
      description: string;
    }[];
  };
  portfolio: {
    heading: string;
    actionLabel: string;
    ariaLabel: string;
    closeLabel: string;
    projects: {
      id: string;
      title: string;
      subtitle: string;
      summary: string;
    }[];
  };
  team: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    backToTeam: string;
    credentialsHeading: string;
    educationLabel: string;
    certificationsLabel: string;
    languagesLabel: string;
    experienceHeading: string;
    featuredProjectsHeading: string;
    contributionsHeading: string;
    contributionsSuffix: string;
    languageSplitHeading: string;
    aboutHeading: string;
    aboutLabels: {
      studio: string;
      roles: string;
      focus: string;
      location: string;
      status: string;
    };
    contactHeading: string;
    downloadCv: string;
    buildTogether: string;
    modalCaseStudy: string;
    modalTechStack: string;
    modalHighlights: string;
    modalLiveDemo: string;
    modalViewRepo: string;
    modalClose: string;
    viewProject: string;
  };
  contact: {
    title: string;
    message: string;
    actionLabel: string;
  };
  notFound: {
    actionLabel: string;
  };
  footer: {
    rights: string;
    tagline: string;
    loadingApi: string;
    errorApi: string;
  };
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
      heroTagline:
        'Innovation with a touch of Pink. We bridge the gap between creative visual artistry and complex technological execution.',
      exploreCta: 'EXPLORE SERVICES',
      servicesHeading: 'Our Services & Story',
      skillsHeading: 'Skills & Contributions',
      commitDashboardTitle: 'Commit Activity Dashboard',
      services: [
        {
          title: 'Creative Engineering',
          description:
            'Aesthetics and engineering coexisting harmoniously in every software layer.',
        },
        {
          title: 'Visual Design',
          description:
            'Distinctive brand identities and high-impact UI/UX architectures.',
        },
        {
          title: 'Brand Identity',
          description:
            'Authentic and unapologetic cyberpunk and neon brand foundations.',
        },
      ],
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
    },
    contact: {
      title: 'Contact PinkBunnyStudios',
      message:
        'Ready to collaborate on web platforms, Web3 architecture, or AI tooling? Reach out to our engineering team.',
      actionLabel: 'Email Our Team',
    },
    notFound: {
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
      heroTagline:
        'Innovación con un toque Rosa. Unimos el arte visual creativo con la ejecución tecnológica compleja.',
      exploreCta: 'EXPLORAR SERVICIOS',
      servicesHeading: 'Nuestros Servicios e Historia',
      skillsHeading: 'Habilidades y Contribuciones',
      commitDashboardTitle: 'Panel de Actividad de Commits',
      services: [
        {
          title: 'Ingeniería Creativa',
          description:
            'Estética e ingeniería coexistiendo en armonía en cada capa de software.',
        },
        {
          title: 'Diseño Visual',
          description:
            'Identidades de marca distintivas y arquitecturas UI/UX de alto impacto.',
        },
        {
          title: 'Identidad de Marca',
          description:
            'Bases de marca cyberpunk y neón auténticas e irreverentes.',
        },
      ],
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
    },
    contact: {
      title: 'Contacta a PinkBunnyStudios',
      message:
        '¿Listo para colaborar en plataformas web, arquitectura Web3 o herramientas de IA? Escribe a nuestro equipo.',
      actionLabel: 'Enviar Correo',
    },
    notFound: {
      actionLabel: 'Volver al Inicio',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      tagline: 'Estética e ingeniería coexistiendo en armonía.',
      loadingApi: 'Cargando mensaje del servidor...',
      errorApi: 'Error al cargar el mensaje del servidor.',
    },
  },
};

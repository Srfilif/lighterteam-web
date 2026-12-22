export type Locale = "es" | "en";

export interface Localized {
  es: string;
  en: string;
}

export const LOCALES: Record<Locale, { name: string; label: string }> = {
  es: { name: "Español", label: "ES" },
  en: { name: "English", label: "EN" },
};

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      apps: "Aplicaciones",
      games: "Juegos",
      why: "¿Por qué?",
      about: "Sobre Nosotros",
      menu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      title: "Software ligero para tu PC",
      subtitle:
        "Aplicaciones y juegos optimizados para computadoras de bajos recursos. Descarga directa, segura y completamente gratuita.",
      ctaApps: "Explorar aplicaciones",
      ctaGames: "Ver juegos",
      badge: "Gratis y sin publicidad intrusiva",
    },
    stats: {
      apps: "Apps optimizadas",
      games: "Juegos del navegador",
      free: "Gratuito",
    },
    features: {
      directDownloads: {
        title: "Descargas directas",
        desc: "Enlaces directos a MediaFire y GitHub sin intermediarios.",
      },
      lightGames: {
        title: "Juegos ligeros",
        desc: "Juegos optimizados para correr en cualquier PC.",
      },
      community: {
        title: "Comunidad activa",
        desc: "Soporte y actualizaciones a través de nuestro Discord.",
      },
    },
    why: {
      title: "¿Por qué elegir LighterTeam?",
      intro:
        "No todo el software tiene que ser pesado. Creamos herramientas que respiran en equipos de bajos recursos sin sacrificar funcionalidad.",
      cta: "Descubre nuestras aplicaciones",
      learnMore: "Descubre el porqué",
      points: {
        optimized: {
          title: "Optimizado para bajos recursos",
          desc: "Nuestras aplicaciones consumen menos RAM y CPU, ideales para computadoras antiguas o con hardware limitado.",
        },
        free: {
          title: "100% Gratuito",
          desc: "Sin suscripciones, sin pagos ocultos. Descarga y usa nuestras herramientas libremente.",
        },
        open: {
          title: "Código abierto y transparente",
          desc: "Muchos de nuestros proyectos están en GitHub. Puedes revisar, colaborar o sugerir mejoras.",
        },
        community: {
          title: "Hecho por la comunidad",
          desc: "Desarrollado y probado por usuarios reales que buscan exprimir al máximo su hardware.",
        },
      },
    },
    about: {
      title: "Sobre Nosotros",
      who: "¿Quiénes somos?",
      desc1:
        "LighterTeamProjects es un sitio web dedicado a la optimización de aplicaciones para Windows. Nuestro objetivo es hacer que los programas funcionen de forma más rápida, liviana y eficiente en computadoras de bajos recursos.",
      desc2:
        "Nos especializamos en reducir el consumo de recursos, mejorar los tiempos de carga y eliminar procesos innecesarios, sin afectar la funcionalidad original de las apps.",
      team: "Nuestro equipo",
      teamSubtitle: "Equipo de desarrolladores y optimizadores",
      discordTitle: "Contacto",
      discordDesc: "Únete a nuestra comunidad en Discord",
    },
    whyPage: {
      badge: "Nuestro propósito",
      title: "¿Por qué existe LighterTeam?",
      subtitle:
        "Porque no todos pueden comprar una PC de última gama, y el software debería estar al alcance de todos.",
      problemEyebrow: "El problema",
      problemTitle: "No todos tienen una PC nueva",
      problemLead:
        "Muchos desarrolladores de juegos y programas optimizan pensando solo en equipos potentes. Se olvidan de las personas con recursos limitados que no pueden cambiar de computadora cada año.",
      problemDesc:
        "Una PC de bajos recursos no es una PC inútil. Solo necesita software pensado para ella.",
      problemCards: {
        highReq: {
          title: "Requisitos cada vez más altos",
          desc: "Los juegos y apps nuevos piden más memoria, mejor tarjeta gráfica y procesadores más modernos.",
        },
        expensive: {
          title: "Hardware fuera de alcance",
          desc: "Para muchas familias, actualizar la PC es un gasto que no entra en el presupuesto.",
        },
        heavy: {
          title: "Software pesado",
          desc: "Programas que consumen RAM y CPU sin necesidad dejan lentos a los equipos modestos.",
        },
      },
      quote:
        "No necesitas la PC más potente para jugar, estudiar o trabajar. Necesitas software que se adapte a ti.",
      responseEyebrow: "Nuestra respuesta",
      responseTitle: "Software ligero para personas reales",
      responseLead:
        "En LighterTeam creamos y optimizamos herramientas ligeras para que tu PC funcione mejor sin gastar dinero.",
      responseCards: {
        optimize: {
          title: "Optimizamos de verdad",
          desc: "Reducimos el consumo de recursos y quitamos procesos innecesarios sin perder funciones.",
        },
        games: {
          title: "Juegos que sí corren",
          desc: "Adaptamos juegos a versiones ligeras para que puedas jugar en equipos de bajos recursos.",
        },
        free: {
          title: "Siempre gratis",
          desc: "Sin suscripciones ni pagos ocultos. La economía de cada persona no decide qué puede disfrutar.",
        },
      },
      beliefsTitle: "En lo que creemos",
      beliefs: {
        tech: {
          title: "La tecnología es para todos",
          desc: "Tener una PC modesta no debería dejarte fuera de los juegos ni de las herramientas útiles.",
        },
        respect: {
          title: "Respeto por tu equipo",
          desc: "Cada megabyte y cada ciclo de CPU cuentan cuando el hardware es limitado.",
        },
        community: {
          title: "Comunidad primero",
          desc: "Escuchamos a usuarios reales y probamos en equipos reales, no solo en máquinas de gama alta.",
        },
        open: {
          title: "Transparencia",
          desc: "Publicamos enlaces directos y código en GitHub cuando es posible.",
        },
      },
      ctaTitle: "Explora lo que tenemos para tu PC",
      ctaDesc:
        "Aplicaciones, juegos y herramientas probadas en computadoras de bajos recursos.",
      ctaApps: "Ver aplicaciones",
      ctaGames: "Ver juegos",
      ctaAbout: "Conoce al equipo",
    },
    aboutPage: {
      eyebrow: "Proyecto",
      subtitle: "Conoce más sobre LighterTeamProjects y nuestro equipo.",
    },
    appsPage: {
      eyebrow: "Catálogo",
      subtitle: "Todas nuestras aplicaciones optimizadas para tu PC.",
      viewAll: "Ver todas",
    },
    gamesPage: {
      eyebrow: "Juegos ligeros",
      subtitle:
        "Descarga y juega juegos ligeros diseñados para equipos de bajos recursos.",
    },
    appDetail: {
      notFoundTitle: "Aplicación no encontrada",
      notFoundDesc: "La aplicación que buscas no existe o fue movida.",
      backApps: "Volver a aplicaciones",
      downloads: "Descargas",
      aboutApp: "Descripción",
      featured: "Destacado",
      platform: "Plataforma",
      license: "Licencia",
      free: "Gratis",
      downloadLinks: "Enlaces de descarga",
      version: "Versión",
      updated: "Actualizado",
      size: "Tamaño",
      screenshots: "Capturas",
      screenshotsHint: "Haz clic en una imagen para ampliarla.",
      viewImage: "Ampliar captura",
      previousImage: "Captura anterior",
      nextImage: "Siguiente captura",
      changelog: "Historial de cambios",
      features: "Características",
      requirements: "Requisitos",
      details: "Detalles",
      tags: "Etiquetas",
    },
    categories: {
      optimizador: "Optimizador",
      utilidad: "Utilidad",
      sistema: "Sistema",
    },
    gameDetail: {
      passwordRequired: "Requiere contraseña",
      browserGame: "Juego de navegador",
    },
    frutas: {
      loading: "Cargando juego...",
      startTitle: "Click Para Iniciar",
      startButton: "Iniciar Juego",
      gameOver: "Juego Terminado",
      score: "Puntuación",
      credit: "Alpha 0.1 published By jcp2612",
      playAgain: "Volver a jugar",
    },
    search: {
      title: "Buscar",
      placeholder: "Buscar aplicaciones, juegos y páginas...",
      hint: "Usa ↑ ↓ para navegar, Enter para abrir y Esc para cerrar.",
      shortcut: "Ctrl K",
      quickLinks: "Accesos rápidos",
      results: "resultados",
      noResults: "No se encontraron resultados",
      tryAnother: "Prueba con otra palabra o revisa las páginas del sitio.",
      close: "Cerrar buscador",
      open: "Abrir",
      external: "Se abre en una pestaña nueva",
      types: {
        app: "App",
        game: "Juego",
        page: "Página",
        link: "Enlace",
      },
    },
    notFound: {
      title: "Página no encontrada",
      message: "La página que buscas no existe o se movió.",
      backHome: "Volver al inicio",
    },
    footer: {
      tagline:
        "Software gratuito y optimizado para equipos de bajos recursos. Aplicaciones ligeras, juegos rápidos y herramientas útiles para tu PC.",
      company: "Empresa",
      contact: "Contacto",
      followUs: "Síguenos",
      support: "Soporte comunitario vía Discord",
      rights: "Todos los derechos reservados.",
      builtWith: "Desarrollado con ❤️ por SrFilif",
      privacy: "Política de privacidad",
      terms: "Términos de uso",
      apps: "Aplicaciones",
      games: "Juegos",
      about: "Sobre nosotros",
    },
    common: {
      readMore: "Leer más",
      viewDetails: "Ver detalles",
      download: "Descargar",
      play: "Jugar",
      search: "Buscar",
      searchPlaceholder: "Buscar aplicaciones, juegos...",
      theme: "Tema",
      themeToDark: "Activar modo oscuro",
      themeToLight: "Activar modo claro",
      language: "Idioma",
      languageSwitch: "Cambiar idioma a inglés",
      noResults: "No se encontraron resultados",
      loading: "Cargando...",
      backHome: "Inicio",
      back: "Volver",
      close: "Cerrar",
    },
  },
  en: {
    nav: {
      home: "Home",
      apps: "Applications",
      games: "Games",
      why: "Why?",
      about: "About Us",
      menu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      title: "Lightweight software for your PC",
      subtitle:
        "Optimized applications and games for low-end computers. Direct, safe, and completely free downloads.",
      ctaApps: "Explore applications",
      ctaGames: "View games",
      badge: "Free and ad-free",
    },
    stats: {
      apps: "Optimized apps",
      games: "Browser games",
      free: "Free",
    },
    features: {
      directDownloads: {
        title: "Direct downloads",
        desc: "Direct links to MediaFire and GitHub without intermediaries.",
      },
      lightGames: {
        title: "Lightweight games",
        desc: "Games optimized to run on any PC.",
      },
      community: {
        title: "Active community",
        desc: "Support and updates through our Discord.",
      },
    },
    why: {
      title: "Why choose LighterTeam?",
      intro:
        "Not all software has to be heavy. We create tools that breathe on low-end systems without sacrificing functionality.",
      cta: "Discover our applications",
      learnMore: "Discover why",
      points: {
        optimized: {
          title: "Optimized for low resources",
          desc: "Our apps consume less RAM and CPU, ideal for old computers or limited hardware.",
        },
        free: {
          title: "100% Free",
          desc: "No subscriptions, no hidden fees. Download and use our tools freely.",
        },
        open: {
          title: "Open source and transparent",
          desc: "Many of our projects are on GitHub. You can review, collaborate, or suggest improvements.",
        },
        community: {
          title: "Made by the community",
          desc: "Developed and tested by real users looking to get the most out of their hardware.",
        },
      },
    },
    about: {
      title: "About Us",
      who: "Who are we?",
      desc1:
        "LighterTeamProjects is a website dedicated to optimizing Windows applications. Our goal is to make programs run faster, lighter, and more efficiently on low-end computers.",
      desc2:
        "We specialize in reducing resource consumption, improving load times, and removing unnecessary processes without affecting the original app functionality.",
      team: "Our team",
      teamSubtitle: "Team of developers and optimizers",
      discordTitle: "Contact",
      discordDesc: "Join our community on Discord",
    },
    whyPage: {
      badge: "Our purpose",
      title: "Why does LighterTeam exist?",
      subtitle:
        "Because not everyone can buy a top-of-the-line PC, and software should be within everyone's reach.",
      problemEyebrow: "The problem",
      problemTitle: "Not everyone has a new PC",
      problemLead:
        "Many game and app developers optimize only for powerful computers. They forget people with limited resources who cannot replace their computer every year.",
      problemDesc:
        "A low-end PC is not a useless PC. It only needs software built for it.",
      problemCards: {
        highReq: {
          title: "Higher requirements every time",
          desc: "New games and apps ask for more memory, better graphics cards and newer processors.",
        },
        expensive: {
          title: "Hardware out of reach",
          desc: "For many families, upgrading the PC is an expense that does not fit the budget.",
        },
        heavy: {
          title: "Heavy software",
          desc: "Programs that waste RAM and CPU for no reason slow down modest computers.",
        },
      },
      quote:
        "You do not need the most powerful PC to play, study or work. You need software that fits you.",
      responseEyebrow: "Our answer",
      responseTitle: "Lightweight software for real people",
      responseLead:
        "At LighterTeam we build and optimize lightweight tools so your PC runs better without spending money.",
      responseCards: {
        optimize: {
          title: "We really optimize",
          desc: "We cut resource usage and remove unnecessary processes without losing features.",
        },
        games: {
          title: "Games that actually run",
          desc: "We adapt games into lightweight versions so you can play on low-end computers.",
        },
        free: {
          title: "Always free",
          desc: "No subscriptions or hidden fees. Your budget does not decide what you can enjoy.",
        },
      },
      beliefsTitle: "What we believe",
      beliefs: {
        tech: {
          title: "Technology is for everyone",
          desc: "A modest PC should not leave you out of games or useful tools.",
        },
        respect: {
          title: "Respect for your hardware",
          desc: "Every megabyte and every CPU cycle counts when hardware is limited.",
        },
        community: {
          title: "Community first",
          desc: "We listen to real users and test on real computers, not only high-end machines.",
        },
        open: {
          title: "Transparency",
          desc: "We share direct links and source code on GitHub when possible.",
        },
      },
      ctaTitle: "Explore what we have for your PC",
      ctaDesc:
        "Apps, games and tools tested on low-end computers.",
      ctaApps: "View applications",
      ctaGames: "View games",
      ctaAbout: "Meet the team",
    },
    aboutPage: {
      eyebrow: "Project",
      subtitle: "Learn more about LighterTeamProjects and our team.",
    },
    appsPage: {
      eyebrow: "Catalog",
      subtitle: "All our applications optimized for your PC.",
      viewAll: "View all",
    },
    gamesPage: {
      eyebrow: "Lightweight games",
      subtitle:
        "Download and play lightweight games designed for low-end computers.",
    },
    appDetail: {
      notFoundTitle: "Application not found",
      notFoundDesc: "The application you are looking for does not exist or was moved.",
      backApps: "Back to applications",
      downloads: "Downloads",
      aboutApp: "Description",
      featured: "Featured",
      platform: "Platform",
      license: "License",
      free: "Free",
      downloadLinks: "Download links",
      version: "Version",
      updated: "Updated",
      size: "Size",
      screenshots: "Screenshots",
      screenshotsHint: "Click an image to enlarge it.",
      viewImage: "Enlarge screenshot",
      previousImage: "Previous screenshot",
      nextImage: "Next screenshot",
      changelog: "Changelog",
      features: "Features",
      requirements: "Requirements",
      details: "Details",
      tags: "Tags",
    },
    categories: {
      optimizador: "Optimizer",
      utilidad: "Utility",
      sistema: "System",
    },
    gameDetail: {
      passwordRequired: "Password required",
      browserGame: "Browser game",
    },
    frutas: {
      loading: "Loading game...",
      startTitle: "Click to Start",
      startButton: "Start Game",
      gameOver: "Game Over",
      score: "Score",
      credit: "Alpha 0.1 published By jcp2612",
      playAgain: "Play again",
    },
    search: {
      title: "Search",
      placeholder: "Search apps, games and pages...",
      hint: "Use ↑ ↓ to navigate, Enter to open and Esc to close.",
      shortcut: "Ctrl K",
      quickLinks: "Quick links",
      results: "results",
      noResults: "No results found",
      tryAnother: "Try another word or browse the site pages.",
      close: "Close search",
      open: "Open",
      external: "Opens in a new tab",
      types: {
        app: "App",
        game: "Game",
        page: "Page",
        link: "Link",
      },
    },
    notFound: {
      title: "Page not found",
      message: "The page you are looking for does not exist or was moved.",
      backHome: "Back to home",
    },
    footer: {
      tagline:
        "Free and optimized software for low-end equipment. Lightweight apps, fast games and useful tools for your PC.",
      company: "Company",
      contact: "Contact",
      followUs: "Follow us",
      rights: "All rights reserved.",
      builtWith: "Built with ❤️ by SrFilif",
      privacy: "Privacy policy",
      terms: "Terms of use",
      apps: "Applications",
      games: "Games",
      about: "About us",
    },
    common: {
      readMore: "Read more",
      viewDetails: "View details",
      download: "Download",
      play: "Play",
      search: "Search",
      searchPlaceholder: "Search applications, games...",
      theme: "Theme",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      language: "Language",
      languageSwitch: "Switch language to Spanish",
      noResults: "No results found",
      loading: "Loading...",
      backHome: "Home",
      back: "Back",
      close: "Close",
    },
  },
} as const;

export type TranslationFunction = (key: string) => string;

export function pick(value: Localized, locale: Locale): string {
  return value[locale] ?? value.es;
}

export function translate(locale: Locale, key: string): string {
  const keys = key.split(".");
  const read = (root: unknown): string | undefined => {
    let value: unknown = root;
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return undefined;
      }
    }
    return typeof value === "string" ? value : undefined;
  };
  return read(translations[locale]) ?? read(translations.es) ?? key;
}

export function useTranslation(locale: Locale): TranslationFunction {
  return (key: string) => translate(locale, key);
}

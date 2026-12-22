import type { Localized } from "@/lib/i18n";

export interface AppDownloadLink {
  label: string;
  url: string;
  icon: "mediafire" | "github" | "none" | "web";
}

export interface AppScreenshot {
  src: string;
  alt: Localized;
}

export interface AppChangelogEntry {
  version: string;
  date: string;
  changes: Localized[];
}

/**
 * Para añadir capturas:
 * 1. Copia las imágenes en `public/images/screenshots/<slug>/`.
 * 2. Agrega cada una a `screenshots`, por ejemplo:
 *    { src: "/images/screenshots/lighterpc/inicio.png", alt: { es: "Pantalla principal de LighterPC", en: "LighterPC main screen" } }
 */
export interface App {
  id: string;
  slug: string;
  name: string;
  tagline: Localized;
  description: Localized;
  longDescription: Localized;
  image: string;
  category: "optimizador" | "utilidad" | "sistema";
  version: string;
  releaseDate: string;
  size: string;
  platforms: string[];
  tags: Localized[];
  features: Localized[];
  requirements: Localized[];
  screenshots: AppScreenshot[];
  changelog: AppChangelogEntry[];
  downloadLinks: AppDownloadLink[];
  featured: boolean;
}

export const APPS: App[] = [
  {
    id: "lighterpc",
    slug: "lighterpc",
    name: "LighterPC",
    tagline: {
      es: "Limpiador de Basura",
      en: "Junk Cleaner",
    },
    description: {
      es: "Optimizador y limpiador de archivos basura para Windows. Libera espacio y mejora el rendimiento de tu PC de forma rápida y segura.",
      en: "Junk file cleaner and optimizer for Windows. Free up space and improve your PC performance quickly and safely.",
    },
    longDescription: {
      es: "LighterPC es una aplicación diseñada para escanear y eliminar archivos basura, temporales y registros innecesarios que acumula Windows con el uso diario. Al liberar espacio en disco y reducir la carga sobre el sistema, tu computadora funciona de forma más ágil, especialmente en equipos de bajos recursos.",
      en: "LighterPC is designed to scan and remove junk files, temporary files and unnecessary registry entries that Windows accumulates with daily use. By freeing disk space and reducing system load, your computer runs faster, especially on low-end hardware.",
    },
    image: "/images/lighter pc.png",
    category: "optimizador",
    version: "1.2.0",
    releaseDate: "2025-11-08",
    size: "3.4 MB",
    platforms: ["Windows 10", "Windows 11"],
    tags: [
      { es: "Limpieza", en: "Cleaning" },
      { es: "Rendimiento", en: "Performance" },
      { es: "Disco", en: "Disk" },
      { es: "Windows", en: "Windows" },
    ],
    features: [
      {
        es: "Escaneo rápido de archivos temporales y basura del sistema.",
        en: "Fast scan of temporary files and system junk.",
      },
      {
        es: "Resumen del espacio liberado al finalizar la limpieza.",
        en: "Summary of freed space when cleanup finishes.",
      },
      {
        es: "Protección contra la eliminación de archivos en uso.",
        en: "Protection against deleting files in use.",
      },
    ],
    requirements: [
      { es: "Windows 10 o superior", en: "Windows 10 or later" },
      { es: "50 MB de espacio libre", en: "50 MB of free space" },
      { es: "Permisos de administrador", en: "Administrator permissions" },
    ],
    screenshots: [],
    changelog: [
      {
        version: "1.2.0",
        date: "2025-11-08",
        changes: [
          {
            es: "Limpieza más rápida de archivos temporales.",
            en: "Faster cleanup of temporary files.",
          },
          {
            es: "Nuevo resumen de espacio liberado al terminar.",
            en: "New summary of freed space when finished.",
          },
          {
            es: "Correcciones menores de estabilidad.",
            en: "Minor stability fixes.",
          },
        ],
      },
      {
        version: "1.1.0",
        date: "2025-09-14",
        changes: [
          {
            es: "Modo de escaneo profundo para carpetas del sistema.",
            en: "Deep scan mode for system folders.",
          },
          {
            es: "Interfaz más ligera y accesible.",
            en: "Lighter and more accessible interface.",
          },
          {
            es: "Añadida protección contra eliminación de archivos en uso.",
            en: "Added protection against deleting files in use.",
          },
        ],
      },
      {
        version: "1.0.0",
        date: "2025-07-02",
        changes: [
          {
            es: "Lanzamiento inicial de LighterPC.",
            en: "Initial release of LighterPC.",
          },
          {
            es: "Escaneo y limpieza de archivos basura.",
            en: "Junk file scanning and cleanup.",
          },
        ],
      },
    ],
    downloadLinks: [
      {
        label: "MediaFire",
        url: "https://www.mediafire.com/file/eq2n0v5ekjreh3t/LighterPC.exe/file",
        icon: "mediafire",
      },
      {
        label: "GitHub",
        url: "https://github.com/LighterTeamProjects/LighterPC/releases/tag/lighterpc",
        icon: "github",
      },
    ],
    featured: true,
  },
  {
    id: "lighterclick",
    slug: "lighterclick",
    name: "LighterClickProject",
    tagline: {
      es: "Click Fusión",
      en: "Click Fusion",
    },
    description: {
      es: "Automatizador de clics para juegos y tareas repetitivas. Ahorra tiempo con clics precisos y configurables.",
      en: "Click automation tool for games and repetitive tasks. Save time with precise, configurable clicks.",
    },
    longDescription: {
      es: "Herramienta de automatización de clics y teclas ideal para juegos y tareas repetitivas. Configura intervalos, teclas y zonas de pantalla para ejecutar acciones automáticas sin intervención manual.",
      en: "Click and key automation tool ideal for games and repetitive tasks. Configure intervals, keys and screen zones to run automatic actions without manual input.",
    },
    image: "/images/LighterIcon.png",
    category: "utilidad",
    version: "1.1.0",
    releaseDate: "2025-10-21",
    size: "2.1 MB",
    platforms: ["Windows 10", "Windows 11"],
    tags: [
      { es: "Automatización", en: "Automation" },
      { es: "Clics", en: "Clicks" },
      { es: "Juegos", en: "Games" },
      { es: "Productividad", en: "Productivity" },
    ],
    features: [
      {
        es: "Intervalos configurables en milisegundos.",
        en: "Configurable intervals in milliseconds.",
      },
      {
        es: "Atajos de teclado para iniciar y detener la automatización.",
        en: "Keyboard shortcuts to start and stop automation.",
      },
      {
        es: "Perfiles guardados para distintas zonas de pantalla.",
        en: "Saved profiles for different screen zones.",
      },
    ],
    requirements: [
      { es: "Windows 10 o superior", en: "Windows 10 or later" },
      { es: "20 MB de espacio libre", en: "20 MB of free space" },
    ],
    screenshots: [],
    changelog: [
      {
        version: "1.1.0",
        date: "2025-10-21",
        changes: [
          {
            es: "Nuevos perfiles de clic guardados.",
            en: "New saved click profiles.",
          },
          {
            es: "Intervalos más precisos en milisegundos.",
            en: "More precise intervals in milliseconds.",
          },
          {
            es: "Corrección de atajos en segundo plano.",
            en: "Fixed shortcuts running in the background.",
          },
        ],
      },
      {
        version: "1.0.0",
        date: "2025-07-18",
        changes: [
          {
            es: "Lanzamiento inicial.",
            en: "Initial release.",
          },
          {
            es: "Automatización de clics y teclas.",
            en: "Click and key automation.",
          },
          {
            es: "Configuración de zonas de pantalla.",
            en: "Screen zone configuration.",
          },
        ],
      },
    ],
    downloadLinks: [
      {
        label: "MediaFire",
        url: "https://bit.ly/lighterclickproject",
        icon: "mediafire",
      },
    ],
    featured: false,
  },
  {
    id: "lighterobs",
    slug: "lighterobs",
    name: "LighterOBS",
    tagline: {
      es: "OBS Studio Lite",
      en: "OBS Studio Lite",
    },
    description: {
      es: "Versión ligera de OBS Studio optimizada para streaming y grabación en equipos de bajos recursos.",
      en: "Lightweight version of OBS Studio optimized for streaming and recording on low-end computers.",
    },
    longDescription: {
      es: "LighterOBS trae la potencia de OBS Studio a equipos modestos. Una versión optimizada que consume menos CPU y RAM, permitiendo hacer streaming y grabar tu pantalla sin sacrificar el rendimiento del sistema.",
      en: "LighterOBS brings the power of OBS Studio to modest computers. An optimized version that uses less CPU and RAM, letting you stream and record your screen without sacrificing system performance.",
    },
    image: "/images/OBS.png",
    category: "utilidad",
    version: "1.0.0",
    releaseDate: "2025-09-05",
    size: "48 MB",
    platforms: ["Windows 10", "Windows 11"],
    tags: [
      { es: "Streaming", en: "Streaming" },
      { es: "Grabación", en: "Recording" },
      { es: "Ligero", en: "Lightweight" },
      { es: "Vídeo", en: "Video" },
    ],
    features: [
      {
        es: "Menor consumo de CPU y RAM que OBS Studio estándar.",
        en: "Lower CPU and RAM usage than standard OBS Studio.",
      },
      {
        es: "Grabación de pantalla y transmisión en vivo.",
        en: "Screen recording and live streaming.",
      },
      {
        es: "Configuración rápida para equipos modestos.",
        en: "Quick setup for modest computers.",
      },
    ],
    requirements: [
      { es: "Windows 10 o superior", en: "Windows 10 or later" },
      { es: "4 GB de RAM recomendados", en: "4 GB of RAM recommended" },
    ],
    screenshots: [],
    changelog: [
      {
        version: "1.0.0",
        date: "2025-09-05",
        changes: [
          {
            es: "Versión ligera basada en OBS Studio.",
            en: "Lightweight version based on OBS Studio.",
          },
          {
            es: "Menor consumo de CPU y RAM.",
            en: "Lower CPU and RAM usage.",
          },
          {
            es: "Grabación y streaming listos para equipos modestos.",
            en: "Recording and streaming ready for modest computers.",
          },
        ],
      },
      {
        version: "0.9.0",
        date: "2025-08-01",
        changes: [
          {
            es: "Beta pública para pruebas.",
            en: "Public beta for testing.",
          },
          {
            es: "Ajustes de rendimiento y códecs.",
            en: "Performance and codec adjustments.",
          },
        ],
      },
    ],
    downloadLinks: [
      {
        label: "MediaFire",
        url: "https://bit.ly/lighterobs",
        icon: "mediafire",
      },
    ],
    featured: false,
  },
  {
    id: "lighterram",
    slug: "lighterram",
    name: "LighterRAM Assistant",
    tagline: {
      es: "Asistente de RAM",
      en: "RAM Assistant",
    },
    description: {
      es: "Gestor de memoria RAM que optimiza el uso de memoria en tiempo real para mejorar la fluidez del sistema.",
      en: "RAM manager that optimizes memory usage in real time to improve system responsiveness.",
    },
    longDescription: {
      es: "Monitoriza y libera memoria RAM no utilizada en segundo plano. Ideal para equipos con poca memoria que necesitan ejecutar aplicaciones más pesadas sin cortes ni ralentizaciones.",
      en: "Monitors and frees unused RAM in the background. Ideal for computers with little memory that need to run heavier apps without stutters or slowdowns.",
    },
    image: "/images/RAM.png",
    category: "sistema",
    version: "0.9.0-beta",
    releaseDate: "2025-10-12",
    size: "2.6 MB",
    platforms: ["Windows 10", "Windows 11"],
    tags: [
      { es: "Memoria", en: "Memory" },
      { es: "Rendimiento", en: "Performance" },
      { es: "Sistema", en: "System" },
    ],
    features: [
      {
        es: "Liberación automática de RAM en segundo plano.",
        en: "Automatic RAM release in the background.",
      },
      {
        es: "Monitor de memoria en tiempo real.",
        en: "Real-time memory monitor.",
      },
      {
        es: "Modo de bajo consumo para equipos limitados.",
        en: "Low-consumption mode for limited computers.",
      },
    ],
    requirements: [
      { es: "Windows 10 o superior", en: "Windows 10 or later" },
      { es: "2 GB de RAM o más", en: "2 GB of RAM or more" },
    ],
    screenshots: [],
    changelog: [
      {
        version: "0.9.0-beta",
        date: "2025-10-12",
        changes: [
          {
            es: "Liberación automática de RAM en segundo plano.",
            en: "Automatic RAM release in the background.",
          },
          {
            es: "Monitor de memoria en tiempo real.",
            en: "Real-time memory monitor.",
          },
          {
            es: "Nuevo modo de bajo consumo.",
            en: "New low-consumption mode.",
          },
        ],
      },
    ],
    downloadLinks: [
      {
        label: "MediaFire",
        url: "https://www.mediafire.com/file/cxy9jnjgvlofr3r/LighterRam+Assitant+By+LighterTeam.zip/file",
        icon: "mediafire",
      },
      {
        label: "GitHub",
        url: "https://github.com/LighterTeamProjects/LighterRAM-Assistant/releases/tag/beta",
        icon: "github",
      },
    ],
    featured: false,
  },
  {
    id: "lossless",
    slug: "lossless",
    name: "Lossless Scaling",
    tagline: {
      es: "Generador de Fotogramas",
      en: "Frame Generator",
    },
    description: {
      es: "Generador de fotogramas para mejorar la fluidez en juegos y aplicaciones compatibles.",
      en: "Frame generator to improve smoothness in compatible games and applications.",
    },
    longDescription: {
      es: "Tecnología de generación de fotogramas que aumenta la fluidez visual en juegos y aplicaciones. Compatible con una amplia gama de títulos y optimizado para no sobrecargar el hardware.",
      en: "Frame generation technology that increases visual smoothness in games and applications. Compatible with a wide range of titles and optimized to avoid overloading hardware.",
    },
    image: "/images/LossLess.png",
    category: "utilidad",
    version: "1.0.0",
    releaseDate: "2025-05-18",
    size: "14 MB",
    platforms: ["Windows 10", "Windows 11"],
    tags: [
      { es: "Juegos", en: "Games" },
      { es: "FPS", en: "FPS" },
      { es: "Gráficos", en: "Graphics" },
      { es: "Fluidez", en: "Smoothness" },
    ],
    features: [
      {
        es: "Generación de fotogramas para juegos compatibles.",
        en: "Frame generation for compatible games.",
      },
      {
        es: "Perfiles rápidos por juego.",
        en: "Quick per-game profiles.",
      },
      {
        es: "Bajo consumo de recursos.",
        en: "Low resource consumption.",
      },
    ],
    requirements: [
      { es: "Windows 10 u 11", en: "Windows 10 or 11" },
      { es: "GPU compatible con DirectX 11", en: "DirectX 11 compatible GPU" },
    ],
    screenshots: [],
    changelog: [
      {
        version: "1.0.0",
        date: "2025-05-18",
        changes: [
          {
            es: "Lanzamiento inicial en LighterTeam.",
            en: "Initial release on LighterTeam.",
          },
          {
            es: "Generación de fotogramas integrada.",
            en: "Built-in frame generation.",
          },
          {
            es: "Perfiles rápidos para juegos.",
            en: "Quick profiles for games.",
          },
        ],
      },
    ],
    downloadLinks: [
      {
        label: "MediaFire",
        url: "https://www.mediafire.com/file/sr9i09ljgzqkw0q/Lossless+Scaling+-++LighterTeam.rar/file",
        icon: "mediafire",
      },
    ],
    featured: false,
  },
];

export const FEATURED_APPS = APPS.filter((a) => a.featured);

export function getAppBySlug(slug: string) {
  return APPS.find((a) => a.slug === slug);
}

import type { Localized } from "@/lib/i18n";

export interface Game {
  id: string;
  slug: string;
  name: string;
  tagline: Localized;
  description: Localized;
  image: string;
  playUrl: string;
  storeUrl: string | null;
  storeLabel: string | null;
  storeIcon: "mediafire" | "web" | "none" | null;
  requiresPassword: boolean;
  featured: boolean;
}

export const GAMES: Game[] = [
  {
    id: "frutas",
    slug: "frutas",
    name: "Frutas Por Los Aires",
    tagline: {
      es: "by JCP. (WEB)",
      en: "by JCP. (WEB)",
    },
    description: {
      es: "Videojuego de navegador desarrollado por JCP2612. Corta frutas y alcanza la mayor puntuación posible.",
      en: "Browser game developed by JCP2612. Slice fruits and reach the highest possible score.",
    },
    image: "/images/logo.png",
    playUrl: "/juegos/frutas",
    storeUrl: "/juegos/frutas",
    storeLabel: "WEB",
    storeIcon: "web",
    requiresPassword: false,
    featured: true,
  },
  {
    id: "resident4",
    slug: "resident4",
    name: "Resident IV UHD",
    tagline: {
      es: "Versión 7GB",
      en: "7GB Version",
    },
    description: {
      es: "Versión optimizada y ligera de Resident Evil 4 en alta definición.",
      en: "Optimized, lightweight version of Resident Evil 4 in high definition.",
    },
    image: "/images/WEB.jpg",
    playUrl: "#",
    storeUrl: "https://bit.ly/44F5DKS",
    storeLabel: "MEDIAFIRE",
    storeIcon: "mediafire",
    requiresPassword: false,
    featured: false,
  },
  {
    id: "lightertheft3",
    slug: "lightertheft3",
    name: "Lighter Theft III",
    tagline: {
      es: "Versión 400MB",
      en: "400MB Version",
    },
    description: {
      es: "Versión comprimida de 400MB del juego Lighter Theft III, optimizada para descarga rápida.",
      en: "Compressed 400MB version of Lighter Theft III, optimized for fast download.",
    },
    image: "/images/III.png",
    playUrl: "#",
    storeUrl:
      "https://www.mediafire.com/file/2ombgnudb7t9vxm/Lighter_Theft_III_%2528400mb_ver%2529by_LighterTeam.rar/file",
    storeLabel: "MEDIAFIRE",
    storeIcon: "mediafire",
    requiresPassword: true,
    featured: false,
  },
];

export function getGameBySlug(slug: string) {
  return GAMES.find((g) => g.slug === slug);
}

export interface TeamMember {
  name: string;
  role: Localized;
  link?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "OctaviusDR",
    role: { es: "Optimizador", en: "Optimizer" },
  },
  {
    name: "JCP.",
    role: { es: "Programador, Optimizador", en: "Programmer, Optimizer" },
  },
  {
    name: "LRcompany",
    role: {
      es: "Diseño de la Web en sus Inicios",
      en: "Web Design in its Early Days",
    },
  },
  {
    name: "SrFilif",
    role: {
      es: "Programador de esta página web",
      en: "Developer of this website",
    },
    link: "https://www.srfilif.dev",
  },
];

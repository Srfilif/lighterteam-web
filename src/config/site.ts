export const SITE = {
  name: "LighterTeamProjects",
  shortName: "LighterTeam",
  description:
    "Software gratuito y optimizado para equipos de bajos recursos. Aplicaciones ligeras, juegos rápidos y herramientas útiles para tu PC.",
  url: "https://lighterteamprojects.pages.dev",
  ogImage: "/images/LighterIcon.png",
  author: "LighterTeam",
  keywords:
    "Lighter Team Projects, Apps Gratis, optimizadas, optimizado, optimización, juegos, Lighter, LighterTeam",
  email: "contacto@lighterteamprojects.com",
  discord: "https://discord.gg/Nbfk6w6umS",
  github: "https://github.com/LighterTeamProjects",
  adsenseClient: "ca-pub-9698623107334796",
  defaultLocale: "es",
  locales: ["es", "en"] as const,
} as const;

export const NAV_LINKS = [
  { key: "nav.home", href: "/" },
  { key: "nav.apps", href: "/apps" },
  { key: "nav.games", href: "/juegos" },
  { key: "nav.why", href: "/por-que" },
  { key: "nav.about", href: "/informacion" },
] as const;

export const SOCIAL_LINKS = [
  { name: "Discord", href: SITE.discord, icon: "discord" },
  { name: "GitHub", href: SITE.github, icon: "github" },
] as const;

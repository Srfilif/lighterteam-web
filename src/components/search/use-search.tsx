"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { APPS } from "@/data/apps";
import { GAMES } from "@/data/games";
import { SITE } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, translate, type Locale } from "@/lib/i18n";

export type SearchResultType = "app" | "game" | "page" | "link";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  href: string;
  external: boolean;
}

interface InternalResult extends SearchResult {
  keywords: string[];
}

const TYPE_ORDER: Record<SearchResultType, number> = {
  page: 0,
  app: 1,
  game: 2,
  link: 3,
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function toPublicResult(item: InternalResult): SearchResult {
  return {
    id: item.id,
    type: item.type,
    title: item.title,
    subtitle: item.subtitle,
    href: item.href,
    external: item.external,
  };
}

function buildIndex(locale: Locale): InternalResult[] {
  const t = (key: string) => translate(locale, key);

  const pages: InternalResult[] = [
    {
      id: "page-home",
      type: "page",
      title: t("nav.home"),
      subtitle: t("hero.title"),
      href: "/",
      external: false,
      keywords: [
        "inicio",
        "home",
        "principal",
        "software ligero",
        "lightweight",
        "lighterteam",
      ],
    },
    {
      id: "page-why",
      type: "page",
      title: t("why.title"),
      subtitle: t("why.intro"),
      href: "/#por-que",
      external: false,
      keywords: [
        "por que",
        "why",
        "ventajas",
        "beneficios",
        "features",
        "optimizado",
        "gratis",
        "free",
        "open source",
      ],
    },
    {
      id: "page-purpose",
      type: "page",
      title: t("nav.why"),
      subtitle: t("whyPage.subtitle"),
      href: "/por-que",
      external: false,
      keywords: [
        "por que",
        "proposito",
        "purpose",
        "why",
        "bajos recursos",
        "low end",
        "escasos recursos",
        "desarrolladores",
        "developers",
        "hardware",
      ],
    },
    {
      id: "page-apps",
      type: "page",
      title: t("nav.apps"),
      subtitle: t("appsPage.subtitle"),
      href: "/apps",
      external: false,
      keywords: ["apps", "aplicaciones", "applications", "descargas", "downloads"],
    },
    {
      id: "page-games",
      type: "page",
      title: t("nav.games"),
      subtitle: t("gamesPage.subtitle"),
      href: "/juegos",
      external: false,
      keywords: ["juegos", "games", "jugar", "play"],
    },
    {
      id: "page-about",
      type: "page",
      title: t("nav.about"),
      subtitle: t("aboutPage.subtitle"),
      href: "/informacion",
      external: false,
      keywords: [
        "sobre",
        "nosotros",
        "about",
        "us",
        "equipo",
        "team",
        "informacion",
        "information",
        "contacto",
        "contact",
      ],
    },
    {
      id: "link-discord",
      type: "link",
      title: "Discord",
      subtitle: t("about.discordDesc"),
      href: SITE.discord,
      external: true,
      keywords: ["discord", "comunidad", "community", "chat", "soporte", "support"],
    },
  ];

  const apps: InternalResult[] = APPS.map((app) => ({
    id: `app-${app.id}`,
    type: "app",
    title: `${app.name} · ${pick(app.tagline, locale)}`,
    subtitle: pick(app.description, locale),
    href: `/apps/${app.slug}`,
    external: false,
    keywords: [
      app.name,
      app.slug,
      app.category,
      app.version,
      app.tagline.es,
      app.tagline.en,
      app.description.es,
      app.description.en,
      app.longDescription.es,
      app.longDescription.en,
      ...app.tags.flatMap((tag) => [tag.es, tag.en]),
      ...app.features.flatMap((feature) => [feature.es, feature.en]),
    ],
  }));

  const games: InternalResult[] = GAMES.map((game) => {
    const playable = Boolean(game.playUrl && game.playUrl !== "#");
    const href = playable ? game.playUrl : (game.storeUrl ?? "#");
    const external = !playable && /^https?:\/\//.test(href);
    return {
      id: `game-${game.id}`,
      type: "game",
      title: `${game.name} · ${pick(game.tagline, locale)}`,
      subtitle: pick(game.description, locale),
      href,
      external,
      keywords: [
        game.name,
        game.slug,
        game.tagline.es,
        game.tagline.en,
        game.description.es,
        game.description.en,
        game.storeLabel ?? "",
      ],
    };
  });

  return [...pages, ...apps, ...games];
}

function scoreResult(item: InternalResult, query: string) {
  if (!query) return 1;
  const title = normalize(item.title);
  const subtitle = normalize(item.subtitle);
  const keywords = normalize(item.keywords.join(" "));
  const haystack = `${title} ${subtitle} ${keywords}`;

  if (title.startsWith(query)) return 5;
  if (title.includes(query)) return 4;
  if (subtitle.includes(query)) return 3;
  if (keywords.includes(query)) return 2;

  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length && tokens.every((token) => haystack.includes(token))) {
    return 1;
  }
  return 0;
}

interface SearchContextValue {
  query: string;
  setQuery: (query: string) => void;
  results: SearchResult[];
  open: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  locale: Locale;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const { locale } = useLanguage();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);
  const toggleSearch = useCallback(() => {
    setOpen((previous) => !previous);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen((previous) => !previous);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const index = buildIndex(locale);
    const term = normalize(query);

    if (!term) {
      return [...index]
        .sort((a, b) => TYPE_ORDER[a.type] - TYPE_ORDER[b.type])
        .slice(0, 12)
        .map(toPublicResult);
    }

    return index
      .map((item, position) => ({
        item,
        position,
        score: scoreResult(item, term),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.position - b.position)
      .slice(0, 10)
      .map((entry) => toPublicResult(entry.item));
  }, [locale, query]);

  const value = useMemo(
    () => ({
      query,
      setQuery,
      results,
      open,
      openSearch,
      closeSearch,
      toggleSearch,
      locale,
    }),
    [query, results, open, openSearch, closeSearch, toggleSearch, locale]
  );

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearch must be used within SearchProvider");
  }
  return ctx;
}

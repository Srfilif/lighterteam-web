"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  Box,
  Gamepad2,
  FileText,
  Link2,
  ExternalLink,
  CornerDownLeft,
} from "lucide-react";
import { useSearch, type SearchResultType } from "@/components/search/use-search";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const TYPE_ICONS: Record<SearchResultType, React.ElementType> = {
  app: Box,
  game: Gamepad2,
  page: FileText,
  link: Link2,
};

export function SearchModal() {
  const { query, setQuery, results, open, closeSearch, locale } = useSearch();
  const t = useTranslation(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const safeActive =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((safeActive + 1) % results.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((safeActive - 1 + results.length) % results.length);
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const link = linkRefs.current[safeActive];
      if (link) link.click();
      closeSearch();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm sm:pt-[15vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("search.title")}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search
                className="h-5 w-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                autoFocus
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-autocomplete="list"
                aria-label={t("search.title")}
                aria-activedescendant={
                  results.length > 0 ? `search-option-${safeActive}` : undefined
                }
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t("search.placeholder")}
                className="h-14 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
              />
              <kbd className="hidden shrink-0 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
                Esc
              </kbd>
              <button
                type="button"
                onClick={closeSearch}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label={t("search.close")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 py-10 text-center"
                >
                  <p className="font-medium text-foreground">
                    {t("search.noResults")}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("search.tryAnother")}
                  </p>
                </motion.div>
              ) : (
                <>
                  <p className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {query.trim()
                      ? `${results.length} ${t("search.results")}`
                      : t("search.quickLinks")}
                  </p>
                  <ul
                    id="search-results"
                    role="listbox"
                    aria-label={t("search.title")}
                    className="space-y-1"
                  >
                    <AnimatePresence initial={false} mode="popLayout">
                      {results.map((result, index) => {
                        const Icon = TYPE_ICONS[result.type];
                        const active = index === safeActive;
                        const itemClass = cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          active ? "bg-accent" : "hover:bg-accent/60"
                        );
                        const content = (
                          <>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1 text-left">
                              <span className="block truncate text-sm font-medium text-foreground">
                                {result.title}
                              </span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {result.subtitle}
                              </span>
                            </span>
                            <span className="shrink-0 rounded border border-border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                              {t(`search.types.${result.type}`)}
                            </span>
                            {result.external && (
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                              />
                            )}
                          </>
                        );

                        return (
                          <motion.li
                            key={result.id}
                            id={`search-option-${index}`}
                            role="option"
                            aria-selected={active}
                            layout
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16, delay: index * 0.015 }}
                          >
                            {result.external ? (
                              <a
                                ref={(element) => {
                                  linkRefs.current[index] = element;
                                }}
                                href={result.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={closeSearch}
                                className={itemClass}
                              >
                                {content}
                              </a>
                            ) : (
                              <Link
                                ref={(element) => {
                                  linkRefs.current[index] = element;
                                }}
                                href={result.href}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={closeSearch}
                                className={itemClass}
                              >
                                {content}
                              </Link>
                            )}
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border px-4 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {t("search.hint")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

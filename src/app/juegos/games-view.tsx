"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GameGrid } from "@/components/sections/game-grid";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

export function GamesView() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <div>
      <section className="border-b border-border pt-12 md:pt-16">
        <div className="page-container pb-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{t("gamesPage.eyebrow")}</p>
              <h1 className="mt-2 font-display text-4xl font-semibold uppercase tracking-tight text-foreground sm:text-5xl">
                {t("nav.games")}
              </h1>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                {t("gamesPage.subtitle")}
              </p>
            </div>
            <Link
              href="/"
              className="btn-ghost w-fit border-b border-transparent pb-0.5 hover:border-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t("common.backHome")}
            </Link>
          </div>
        </div>
      </section>
      <GameGrid />
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Download, Lock, Play } from "lucide-react";
import { GAMES } from "@/data/games";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, useTranslation } from "@/lib/i18n";

export function GameCard({ game }: { game: (typeof GAMES)[number] }) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const playable = Boolean(game.playUrl && game.playUrl !== "#");

  return (
    <Card
      id={`game-${game.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg p-0 shadow-none transition-colors hover:border-foreground/25"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <Image
          src={game.image}
          alt={game.name}
          loading="lazy"
          width={320}
          height={200}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {game.requiresPassword && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded bg-black/75 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {t("gameDetail.passwordRequired")}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {pick(game.tagline, locale)}
        </p>
        <h3 className="mt-1 text-lg font-semibold leading-tight text-foreground">
          {game.name}
        </h3>
        <p className="mb-5 mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pick(game.description, locale)}
        </p>
        <div className="mt-auto">
          {playable ? (
            <Link
              href={game.playUrl}
              className="flex h-9 w-full items-center justify-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {t("common.play")}
            </Link>
          ) : (
            <a
              href={game.storeUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-border px-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground/25 hover:bg-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t("common.download")} {game.storeLabel}
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

export function GameGrid() {
  return (
    <section className="pb-16 pt-8">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
}

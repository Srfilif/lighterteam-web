"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Gamepad2 } from "lucide-react";
import { APPS } from "@/data/apps";
import { GAMES } from "@/data/games";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, useTranslation } from "@/lib/i18n";

export function Hero() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const featured = [...APPS]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-70"
      />
      <div className="page-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 bg-foreground" aria-hidden="true" />
            {t("hero.badge")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-5 font-display text-4xl font-semibold uppercase leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/apps" className="btn-primary">
              {t("hero.ctaApps")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/juegos" className="btn-secondary">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              {t("hero.ctaGames")}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="panel overflow-hidden shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
            <span className="eyebrow">{t("appDetail.featured")}</span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {APPS.length} apps
            </span>
          </div>
          <ul className="divide-y divide-border">
            {featured.map((app) => (
              <li key={app.id}>
                <Link
                  href={`/apps/${app.slug}`}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-background p-1.5">
                    <Image
                      src={app.image}
                      alt=""
                      width={400}
                      height={300}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-foreground">
                      {app.name}
                    </span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {pick(app.tagline, locale)}
                    </span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-[11px] text-muted-foreground sm:block">
                    v{app.version}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-border px-5 py-3">
            <Link
              href="/apps"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              {t("appsPage.viewAll")}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Stats() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  const stats = [
    { key: "apps", value: String(APPS.length).padStart(2, "0"), label: t("stats.apps") },
    { key: "games", value: String(GAMES.length).padStart(2, "0"), label: t("stats.games") },
    { key: "free", value: "100%", label: t("stats.free") },
  ];

  return (
    <section className="border-b border-border">
      <div className="page-container grid grid-cols-3 divide-x divide-border">
        {stats.map((stat, index) => (
          <div
            key={stat.key}
            className={index === 0 ? "py-7 pr-4 sm:py-8" : "px-4 py-7 sm:px-8 sm:py-8"}
          >
            <p className="font-display text-3xl font-semibold uppercase leading-none tracking-tight text-foreground sm:text-4xl">
              {stat.value}
            </p>
            <p className="eyebrow mt-2 text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FeatureGrid() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  const features = [
    {
      titleKey: "features.directDownloads.title",
      descKey: "features.directDownloads.desc",
    },
    {
      titleKey: "features.lightGames.title",
      descKey: "features.lightGames.desc",
    },
    {
      titleKey: "features.community.title",
      descKey: "features.community.desc",
    },
  ];

  return (
    <section className="border-t border-border">
      <div className="page-container grid gap-8 py-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border md:py-14">
        {features.map((feature, index) => (
          <div
            key={feature.titleKey}
            className={
              index === 0
                ? "md:pr-8"
                : "md:px-8 md:last:pr-0"
            }
          >
            <span className="font-mono text-xs text-muted-foreground">
              0{index + 1}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-foreground">
              {t(feature.titleKey)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t(feature.descKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

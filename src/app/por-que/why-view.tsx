"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Gamepad2,
  Heart,
  Lightbulb,
  Monitor,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WhyView() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  const problemCards = [
    {
      icon: Cpu,
      titleKey: "whyPage.problemCards.highReq.title",
      descKey: "whyPage.problemCards.highReq.desc",
    },
    {
      icon: Wallet,
      titleKey: "whyPage.problemCards.expensive.title",
      descKey: "whyPage.problemCards.expensive.desc",
    },
    {
      icon: Monitor,
      titleKey: "whyPage.problemCards.heavy.title",
      descKey: "whyPage.problemCards.heavy.desc",
    },
  ];

  const responseCards = [
    {
      icon: Zap,
      titleKey: "whyPage.responseCards.optimize.title",
      descKey: "whyPage.responseCards.optimize.desc",
    },
    {
      icon: Gamepad2,
      titleKey: "whyPage.responseCards.games.title",
      descKey: "whyPage.responseCards.games.desc",
    },
    {
      icon: ShieldCheck,
      titleKey: "whyPage.responseCards.free.title",
      descKey: "whyPage.responseCards.free.desc",
    },
  ];

  const beliefs = [
    {
      icon: Users,
      titleKey: "whyPage.beliefs.tech.title",
      descKey: "whyPage.beliefs.tech.desc",
    },
    {
      icon: Monitor,
      titleKey: "whyPage.beliefs.respect.title",
      descKey: "whyPage.beliefs.respect.desc",
    },
    {
      icon: Heart,
      titleKey: "whyPage.beliefs.community.title",
      descKey: "whyPage.beliefs.community.desc",
    },
    {
      icon: Lightbulb,
      titleKey: "whyPage.beliefs.open.title",
      descKey: "whyPage.beliefs.open.desc",
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-70"
        />
        <div className="page-container py-16 sm:py-20 lg:py-24">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 bg-foreground" aria-hidden="true" />
            {t("whyPage.badge")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-5 max-w-3xl font-display text-4xl font-semibold uppercase leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {t("whyPage.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {t("whyPage.subtitle")}
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="page-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow flex items-center gap-2">
              <span className="font-mono text-[10px]">01</span>
              <span className="h-px w-5 bg-border" aria-hidden="true" />
              {t("whyPage.problemEyebrow")}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
              {t("whyPage.problemTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t("whyPage.problemLead")}
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground/80">
              {t("whyPage.problemDesc")}
            </p>
          </Reveal>

          <div className="border-t border-border">
            {problemCards.map((card, index) => (
              <Reveal key={card.titleKey} delay={index * 0.05}>
                <div className="flex gap-5 border-b border-border py-6">
                  <span className="w-6 shrink-0 pt-1 font-mono text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                  <card.icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t(card.titleKey)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t(card.descKey)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-16 md:py-20">
        <div className="page-container">
          <Reveal>
            <p className="eyebrow mb-5">— LighterTeam</p>
            <blockquote className="max-w-4xl font-display text-2xl font-medium uppercase leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              &ldquo;{t("whyPage.quote")}&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="page-container">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2">
              <span className="font-mono text-[10px]">02</span>
              <span className="h-px w-5 bg-border" aria-hidden="true" />
              {t("whyPage.responseEyebrow")}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
              {t("whyPage.responseTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("whyPage.responseLead")}
            </p>
          </Reveal>

          <div className="mt-10 grid border-t border-border md:grid-cols-3 md:divide-x md:divide-border">
            {responseCards.map((card, index) => (
              <Reveal key={card.titleKey} delay={index * 0.06}>
                <div className="border-b border-border py-8 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0">
                  <card.icon
                    className="h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {t(card.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(card.descKey)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="page-container">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-foreground sm:text-4xl">
              {t("whyPage.beliefsTitle")}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {beliefs.map((item, index) => (
              <Reveal key={item.titleKey} delay={index * 0.05}>
                <div className="flex gap-5 border-t border-border pt-5">
                  <span className="w-6 shrink-0 pt-1 font-mono text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
                      <item.icon
                        className="h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      {t(item.titleKey)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {t(item.descKey)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="page-container">
          <Reveal>
            <div className="rounded-lg border border-border bg-foreground p-8 text-background sm:p-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">
                LighterTeam
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl">
                {t("whyPage.ctaTitle")}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-background/70 sm:text-base">
                {t("whyPage.ctaDesc")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apps"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
                >
                  {t("whyPage.ctaApps")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/juegos"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-background/25 px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-background/10"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  {t("whyPage.ctaGames")}
                </Link>
                <Link
                  href="/informacion"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-background/25 px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-background/10"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {t("whyPage.ctaAbout")}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

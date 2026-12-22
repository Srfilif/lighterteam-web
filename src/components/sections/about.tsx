"use client";

import { motion } from "framer-motion";
import { Users, ArrowUpRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/games";
import { SITE } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, useTranslation } from "@/lib/i18n";

export function AboutSection() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div>
        <p className="eyebrow flex items-center gap-2">
          <span className="font-mono text-[10px]">01</span>
          <span className="h-px w-5 bg-border" aria-hidden="true" />
          {t("about.title")}
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
          {t("about.who")}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {t("about.desc1")}
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {t("about.desc2")}
        </p>
        <div className="mt-8 flex items-center gap-3 border-t border-border pt-5">
          <Users className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">
            {t("about.teamSubtitle")}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
            <h3 className="eyebrow">{t("about.team")}</h3>
            <span className="font-mono text-[11px] text-muted-foreground">
              {String(TEAM_MEMBERS.length).padStart(2, "0")}
            </span>
          </div>
          <div className="divide-y divide-border">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="flex items-center gap-4 px-5 py-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-display text-base font-semibold text-foreground">
                  {member.name.charAt(0)}
                </div>
                <div>
                  {member.link ? (
                    <a
                      href={member.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-muted-foreground"
                    >
                      {member.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="text-sm font-semibold text-foreground">
                      {member.name}
                    </div>
                  )}
                  <div className="text-xs text-muted-foreground">
                    {pick(member.role, locale)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="panel flex items-start justify-between gap-4 p-5">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              {t("about.discordTitle")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("about.discordDesc")}
            </p>
          </div>
          <a
            href={SITE.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary shrink-0 px-4 py-2 text-xs"
          >
            Discord
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

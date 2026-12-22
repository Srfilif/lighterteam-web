"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, ShieldCheck, Zap, Users } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

interface WhyPoint {
  titleKey: string;
  descKey: string;
  icon: React.ElementType;
}

const POINTS: WhyPoint[] = [
  {
    titleKey: "why.points.optimized.title",
    descKey: "why.points.optimized.desc",
    icon: Zap,
  },
  {
    titleKey: "why.points.free.title",
    descKey: "why.points.free.desc",
    icon: ShieldCheck,
  },
  {
    titleKey: "why.points.open.title",
    descKey: "why.points.open.desc",
    icon: Lightbulb,
  },
  {
    titleKey: "why.points.community.title",
    descKey: "why.points.community.desc",
    icon: Users,
  },
];

export function WhySection() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <section id="por-que" className="scroll-mt-20 border-y border-border py-16 md:py-24">
      <div className="page-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow flex items-center gap-2">
            <span className="font-mono text-[10px]">02</span>
            <span className="h-px w-5 bg-border" aria-hidden="true" />
            {t("nav.why")}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
            {t("why.title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t("why.intro")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/apps" className="btn-primary">
              {t("why.cta")}
            </Link>
            <Link
              href="/por-que"
              className="group inline-flex items-center gap-1.5 border-b border-border pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              {t("why.learnMore")}
            </Link>
          </div>
        </div>

        <div className="border-t border-border">
          {POINTS.map((point, index) => (
            <motion.div
              key={point.titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group flex gap-5 border-b border-border py-6"
            >
              <span className="w-6 shrink-0 pt-1 font-mono text-xs text-muted-foreground">
                0{index + 1}
              </span>
              <point.icon
                className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {t(point.titleKey)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(point.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

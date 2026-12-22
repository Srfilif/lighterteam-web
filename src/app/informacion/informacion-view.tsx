"use client";

import { AboutSection } from "@/components/sections/about";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

export function InformacionView() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <section className="pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="page-container">
        <div className="mb-12 border-b border-border pb-8">
          <p className="eyebrow">{t("aboutPage.eyebrow")}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold uppercase tracking-tight text-foreground sm:text-5xl">
            {t("nav.about")}
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground">
            {t("aboutPage.subtitle")}
          </p>
        </div>
        <AboutSection />
      </div>
    </section>
  );
}

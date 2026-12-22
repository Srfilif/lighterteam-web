"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

export default function NotFound() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <section className="page-container flex min-h-[65vh] flex-col justify-center py-16">
      <p className="eyebrow">Error 404</p>
      <p className="mt-3 font-display text-7xl font-semibold uppercase leading-none tracking-tight text-foreground sm:text-8xl">
        404
      </p>
      <h1 className="mt-5 text-2xl font-semibold text-foreground">
        {t("notFound.title")}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {t("notFound.message")}
      </p>
      <Link href="/" className="btn-primary mt-8 w-fit">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t("notFound.backHome")}
      </Link>
    </section>
  );
}

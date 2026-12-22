"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

export default function Loading() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
      <div
        className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-foreground"
        aria-hidden="true"
      />
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {t("common.loading")}
      </p>
    </div>
  );
}

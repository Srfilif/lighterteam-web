"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, Download } from "lucide-react";
import { APPS } from "@/data/apps";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, useTranslation } from "@/lib/i18n";

function DownloadIcon({ icon }: { icon: string }) {
  if (icon === "mediafire") {
    return (
      <Download className="h-4 w-4" aria-hidden="true" />
    );
  }
  if (icon === "github") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z"/></svg>
    );
  }
  return <Globe className="h-4 w-4" aria-hidden="true" />;
}

export function AppCard({
  app,
  index = 0,
}: {
  app: (typeof APPS)[number];
  index?: number;
}) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const links = app.downloadLinks.filter(
    (link) => link.url && link.url !== "#"
  );

  return (
    <Card
      id={`app-${app.slug}`}
      style={{ animationDelay: `${index * 60}ms` }}
      className="group relative flex h-full animate-fade-in flex-col overflow-hidden rounded-lg p-0 shadow-none transition-colors hover:border-foreground/25"
    >
      <div className="relative flex h-40 items-center justify-center border-b border-border bg-muted/40 p-6">
        <span className="absolute left-4 top-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t(`categories.${app.category}`)}
        </span>
        <span className="absolute right-4 top-4 font-mono text-[10px] text-muted-foreground">
          v{app.version}
        </span>
        <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-border bg-background p-2.5 transition-transform duration-500 group-hover:scale-105">
          <Image
            src={app.image}
            alt=""
            loading="lazy"
            width={80}
            height={80}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-tight text-foreground">
          {app.name}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {pick(app.tagline, locale)}
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pick(app.description, locale)}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground/80">
          {app.tags.slice(0, 3).map((tag) => (
            <span key={tag.es}>#{pick(tag, locale)}</span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            href={`/apps/${app.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-muted-foreground"
          >
            {t("common.viewDetails")}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-1.5">
            {links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.url.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={`${t("common.download")} ${link.label}`}
                title={`${t("common.download")} ${link.label}`}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-transparent transition-colors hover:border-foreground/25 hover:bg-accent"
              >
                <DownloadIcon icon={link.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

export function AppGrid({ withHeader = false }: { withHeader?: boolean }) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  return (
    <section className={withHeader ? "py-16 md:py-24" : "pb-16 pt-8"}>
      <div className="page-container">
        {withHeader && (
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <span className="font-mono text-[10px]">01</span>
                <span className="h-px w-5 bg-border" aria-hidden="true" />
                {t("appsPage.eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-foreground sm:text-4xl">
                {t("nav.apps")}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t("appsPage.subtitle")}
              </p>
            </div>
            <Link href="/apps" className="btn-secondary w-fit">
              {t("appsPage.viewAll")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app, index) => (
            <AppCard key={app.id} app={app} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

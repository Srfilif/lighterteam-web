"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Globe,
  X,
  ZoomIn,
} from "lucide-react";
import type { App } from "@/data/apps";
import { useLanguage } from "@/components/providers/language-provider";
import { pick, useTranslation, type Locale } from "@/lib/i18n";

function LinkIcon({ icon }: { icon: string }) {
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

function formatDate(value: string, locale: Locale) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function ScreenshotLightbox({
  app,
  index,
  onChange,
  onClose,
}: {
  app: App;
  index: number;
  onChange: (next: number) => void;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const shots = app.screenshots;
  const shot = shots[index];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index - 1 + shots.length) % shots.length);
      if (event.key === "ArrowRight") onChange((index + 1) % shots.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, onChange, onClose, shots.length]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  if (!shot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t("appDetail.screenshots")} ${app.name}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("common.close")}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {shots.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onChange((index - 1 + shots.length) % shots.length);
          }}
          aria-label={t("appDetail.previousImage")}
          className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <figure
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={shot.src}
          alt={pick(shot.alt, locale)}
          width={1200}
          height={900}
          className="max-h-[78vh] w-auto max-w-full rounded-md border border-white/10 object-contain shadow-2xl"
        />
        <figcaption className="mt-4 flex flex-col items-center gap-1 text-center">
          <span className="text-sm text-white/90">{pick(shot.alt, locale)}</span>
          <span className="font-mono text-xs text-white/60">
            {index + 1} / {shots.length}
          </span>
        </figcaption>
      </figure>

      {shots.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onChange((index + 1) % shots.length);
          }}
          aria-label={t("appDetail.nextImage")}
          className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function AppDetailView({ app }: { app: App }) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const [activeShot, setActiveShot] = useState<number | null>(null);
  const links = app.downloadLinks.filter(
    (link) => link.url && link.url !== "#"
  );
  const [primaryLink, ...secondaryLinks] = links;

  return (
    <section className="py-10 md:py-14">
      <div className="page-container">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            {t("nav.home")}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link href="/apps" className="transition-colors hover:text-foreground">
            {t("nav.apps")}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="truncate text-foreground">{app.name}</span>
        </nav>

        <div className="panel overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-[340px_1fr]">
            <div className="flex min-h-[260px] items-center justify-center border-b border-border bg-muted/40 p-10 lg:border-b-0 lg:border-r">
              <div className="flex h-36 w-36 items-center justify-center rounded-xl border border-border bg-background p-4">
                <Image
                  src={app.image}
                  alt={app.name}
                  width={144}
                  height={144}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{t(`categories.${app.category}`)}</span>
                <span aria-hidden="true">/</span>
                <span className="font-mono text-[11px] tracking-normal">
                  v{app.version}
                </span>
                {app.featured && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{t("appDetail.featured")}</span>
                  </>
                )}
              </div>

              <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-[0.98] tracking-tight text-foreground sm:text-5xl">
                {app.name}
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                {pick(app.tagline, locale)}
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-foreground/80">
                {pick(app.description, locale)}
              </p>

              {app.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {app.tags.map((tag) => (
                    <span key={tag.es} className="tag">
                      {pick(tag, locale)}
                    </span>
                  ))}
                </div>
              )}

              {links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {primaryLink && (
                    <a
                      href={primaryLink.url}
                      target={
                        primaryLink.url.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        primaryLink.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="btn-primary"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {t("common.download")} {primaryLink.label}
                    </a>
                  )}
                  {secondaryLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target={link.url.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="btn-secondary"
                    >
                      <LinkIcon icon={link.icon} />
                      {link.label}
                    </a>
                  ))}
                </div>
              )}

              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-border pt-5 sm:grid-cols-4">
                <div>
                  <dt className="eyebrow text-[10px]">
                    {t("appDetail.version")}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    v{app.version}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">
                    {t("appDetail.updated")}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {formatDate(app.releaseDate, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">
                    {t("appDetail.platform")}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {app.platforms.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">
                    {t("appDetail.license")}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {t("appDetail.free")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="flex flex-col gap-10">
            {app.screenshots.length > 0 && (
              <section>
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-semibold text-foreground">
                    {t("appDetail.screenshots")}
                  </h2>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(app.screenshots.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mb-5 text-sm text-muted-foreground">
                  {t("appDetail.screenshotsHint")}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {app.screenshots.map((shot, index) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShot(index)}
                      aria-label={`${t("appDetail.viewImage")}: ${pick(shot.alt, locale)}`}
                      className="group relative aspect-video overflow-hidden rounded-lg border border-border bg-muted"
                    >
                      <Image
                        src={shot.src}
                        alt={pick(shot.alt, locale)}
                        loading="lazy"
                        width={800}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/35">
                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <article className="border-t border-border pt-8">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                {t("appDetail.aboutApp")}
              </h2>
              <p className="text-[15px] leading-relaxed text-foreground/80">
                {pick(app.longDescription, locale)}
              </p>

              {app.features.length > 0 && (
                <div className="mt-8">
                  <h3 className="eyebrow mb-4">{t("appDetail.features")}</h3>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {app.features.map((feature) => (
                      <li
                        key={feature.es}
                        className="flex items-start gap-2.5 border-t border-border pt-3 text-sm leading-relaxed text-foreground/80"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-foreground/60"
                          aria-hidden="true"
                        />
                        {pick(feature, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>

            {app.changelog.length > 0 && (
              <section className="border-t border-border pt-8">
                <h2 className="mb-6 text-xl font-semibold text-foreground">
                  {t("appDetail.changelog")}
                </h2>
                <ol className="flex flex-col gap-7">
                  {app.changelog.map((entry, index) => (
                    <li
                      key={`${entry.version}-${entry.date}`}
                      className="grid gap-3 sm:grid-cols-[150px_1fr] sm:gap-6"
                    >
                      <div>
                        <span className="inline-flex rounded border border-border px-2 py-0.5 font-mono text-xs font-medium text-foreground">
                          v{entry.version}
                        </span>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {formatDate(entry.date, locale)}
                        </p>
                      </div>
                      <ul
                        className={`flex flex-col gap-1.5 border-l border-border pl-5 ${
                          index === 0 ? "" : "opacity-80"
                        }`}
                      >
                        {entry.changes.map((change) => (
                          <li
                            key={change.es}
                            className="text-sm leading-relaxed text-foreground/80"
                          >
                            {pick(change, locale)}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside className="flex h-fit flex-col gap-5 lg:sticky lg:top-24">
            <div className="panel p-5">
              <h2 className="eyebrow mb-3">{t("appDetail.downloads")}</h2>
              <div className="flex flex-col divide-y divide-border border-y border-border">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkIcon icon={link.icon} />
                      {link.label}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
              <Link href="/apps" className="btn-ghost mt-4">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t("appDetail.backApps")}
              </Link>
            </div>

            <div className="panel p-5">
              <h2 className="eyebrow mb-3">{t("appDetail.details")}</h2>
              <dl className="flex flex-col text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-border py-2.5">
                  <dt className="text-muted-foreground">
                    {t("appDetail.version")}
                  </dt>
                  <dd className="font-medium text-foreground">v{app.version}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border py-2.5">
                  <dt className="text-muted-foreground">
                    {t("appDetail.updated")}
                  </dt>
                  <dd className="font-medium text-foreground">
                    {formatDate(app.releaseDate, locale)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border py-2.5">
                  <dt className="text-muted-foreground">
                    {t("appDetail.size")}
                  </dt>
                  <dd className="font-medium text-foreground">{app.size}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-muted-foreground">
                    {t("appDetail.platform")}
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    {app.platforms.join(", ")}
                  </dd>
                </div>
              </dl>

              {app.requirements.length > 0 && (
                <div className="mt-5 border-t border-border pt-4">
                  <h3 className="eyebrow mb-3">
                    {t("appDetail.requirements")}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {app.requirements.map((requirement) => (
                      <li
                        key={requirement.es}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/50"
                          aria-hidden="true"
                        />
                        {pick(requirement, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {activeShot !== null && app.screenshots[activeShot] && (
        <ScreenshotLightbox
          app={app}
          index={activeShot}
          onChange={setActiveShot}
          onClose={() => setActiveShot(null)}
        />
      )}
    </section>
  );
}

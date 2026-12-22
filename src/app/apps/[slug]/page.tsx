import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPS, getAppBySlug } from "@/data/apps";
import { buildMetadata } from "@/lib/metadata";
import { AppDetailView } from "./app-detail-view";

export function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    return { title: "Aplicación no encontrada" };
  }

  return buildMetadata({
    title: app.name,
    description: app.description.es,
    path: `/apps/${app.slug}`,
    image: app.image,
  });
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) notFound();

  return <AppDetailView app={app} />;
}

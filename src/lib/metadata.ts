import type { Metadata } from "next";
import { SITE } from "@/config/site";

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image = SITE.ogImage,
}: MetadataOptions): Metadata {
  const url = `${SITE.url}${path === "/" ? "/" : path}`;
  const imageUrl = `${SITE.url}${image}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      siteName: SITE.name,
      type: "website",
      locale: "es_ES",
      url,
      title,
      description,
      images: [{ url: imageUrl, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

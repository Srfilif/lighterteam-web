import type { Metadata } from "next";
import { Hero, Stats, FeatureGrid } from "@/components/sections/hero";
import { AppGrid } from "@/components/sections/app-grid";
import { WhySection } from "@/components/sections/why";
import { SITE } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: `${SITE.name} - Apps y juegos gratis optimizados`,
  description: SITE.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Stats />
      <AppGrid withHeader />
      <WhySection />
      <FeatureGrid />
    </div>
  );
}

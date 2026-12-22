import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { InformacionView } from "./informacion-view";

export const metadata: Metadata = buildMetadata({
  title: "Sobre Nosotros",
  description:
    "Conoce LighterTeamProjects: aplicaciones y juegos optimizados, gratuitos y pensados para computadoras de bajos recursos.",
  path: "/informacion",
});

export default function InformacionPage() {
  return <InformacionView />;
}

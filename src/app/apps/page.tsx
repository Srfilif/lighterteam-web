import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { AppsView } from "./apps-view";

export const metadata: Metadata = buildMetadata({
  title: "Aplicaciones",
  description:
    "Aplicaciones gratuitas y optimizadas para PC: limpiadores, utilidades y herramientas ligeras para equipos de bajos recursos.",
  path: "/apps",
});

export default function AppsPage() {
  return <AppsView />;
}

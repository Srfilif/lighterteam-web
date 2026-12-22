import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { TerminosView } from "./terminos-view";

export const metadata: Metadata = buildMetadata({
  title: "Términos de uso",
  description:
    "Términos de uso de LighterTeamProjects: condiciones de uso, descargas de software y limitación de responsabilidad.",
  path: "/terminos",
});

export default function TerminosPage() {
  return <TerminosView />;
}

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PrivacidadView } from "./privacidad-view";

export const metadata: Metadata = buildMetadata({
  title: "Política de privacidad",
  description:
    "Política de privacidad de LighterTeamProjects: cookies, publicidad de Google AdSense y derechos de los usuarios.",
  path: "/privacidad",
});

export default function PrivacidadPage() {
  return <PrivacidadView />;
}

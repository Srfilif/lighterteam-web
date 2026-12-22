import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { GamesView } from "./games-view";

export const metadata: Metadata = buildMetadata({
  title: "Juegos",
  description:
    "Juegos ligeros y gratuitos para navegador y PC, optimizados para equipos de bajos recursos.",
  path: "/juegos",
});

export default function JuegosPage() {
  return <GamesView />;
}

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { FrutasGame } from "./game";

export const metadata: Metadata = buildMetadata({
  title: "Frutas Por Los Aires",
  description:
    "Frutas Por Los Aires: juego de navegador desarrollado por JCP2612. Corta frutas y consigue la mayor puntuación.",
  path: "/juegos/frutas",
  image: "/images/logo.png",
});

export default function FrutasPage() {
  return <FrutasGame />;
}

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { WhyView } from "./why-view";

export const metadata: Metadata = buildMetadata({
  title: "¿Por qué?",
  description:
    "Muchos juegos y programas se optimizan solo para equipos potentes. En LighterTeam creamos software ligero para personas con recursos limitados.",
  path: "/por-que",
});

export default function WhyPage() {
  return <WhyView />;
}

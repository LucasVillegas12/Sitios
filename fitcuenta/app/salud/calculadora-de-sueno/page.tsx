import type { Metadata } from "next";
import Sueno from "@/components/Sueno";
import ToolPage from "@/components/ToolPage";
const path = "/salud/calculadora-de-sueno/";
export const metadata: Metadata = { title: "Calculadora de sueño: a qué hora dormir", description: "Calculá a qué hora acostarte o despertarte para completar ciclos de sueño de 90 minutos, con las horas recomendadas para tu edad.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de sueño" crumb="Calculadora de sueño" path={path} updated="2026-12-08" lede="A qué hora acostarte o despertarte para terminar un ciclo de sueño."><Sueno /></ToolPage>;
}

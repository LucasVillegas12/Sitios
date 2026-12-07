import type { Metadata } from "next";
import Ritmo from "@/components/Ritmo";
import ToolPage from "@/components/ToolPage";
const path = "/cardio/calculadora-ritmo-carrera/";
export const metadata: Metadata = { title: "Calculadora de ritmo de carrera (min/km)", description: "Calculá tu ritmo por kilómetro o tu tiempo final, con parciales y tu tiempo estimado en 5K, 10K, media maratón y maratón.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de ritmo de carrera" crumb="Ritmo de carrera" path={path} updated="2026-12-06" lede="Tu ritmo por kilómetro, tus parciales y tu tiempo estimado en otras distancias."><Ritmo /></ToolPage>;
}

import type { Metadata } from "next";
import Cooper from "@/components/Cooper";
import ToolPage from "@/components/ToolPage";
const path = "/cardio/test-de-cooper/";
export const metadata: Metadata = { title: "Test de Cooper: calculadora de VO2 máx.", description: "Poné los metros que recorriste en 12 minutos y obtené tu VO2 máx. estimado, tu ritmo y cuánto correr para mejorar.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Test de Cooper" crumb="Test de Cooper" path={path} updated="2026-12-06" lede="Tu VO2 máx. estimado a partir de la distancia que recorrés en 12 minutos."><Cooper /></ToolPage>;
}

import type { Metadata } from "next";
import Ffmi from "@/components/Ffmi";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-ffmi/";
export const metadata: Metadata = { title: "Calculadora de FFMI y masa magra", description: "Calculá tu masa magra y tu índice de masa libre de grasa (FFMI) normalizado, con o sin tu porcentaje de grasa.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de FFMI y masa magra" crumb="Calculadora de FFMI" path={path} updated="2026-12-06" lede="Cuánto de tu peso es masa magra y tu índice de masa libre de grasa."><Ffmi /></ToolPage>;
}

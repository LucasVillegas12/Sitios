import type { Metadata } from "next";
import Cintura from "@/components/Cintura";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/indice-cintura-cadera/";
export const metadata: Metadata = { title: "Índice cintura-cadera y cintura-altura", description: "Calculá tu índice cintura-cadera y cintura-altura y compará tu cintura con los cortes de riesgo de la OMS y NICE.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Índice cintura-cadera y cintura-altura" crumb="Índice cintura-cadera" path={path} updated="2026-12-07" lede="Cuánto riesgo marca la grasa de tu abdomen, con tres medidas y sus cortes."><Cintura /></ToolPage>;
}

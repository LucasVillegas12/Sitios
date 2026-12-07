import type { Metadata } from "next";
import Pasos from "@/components/Pasos";
import ToolPage from "@/components/ToolPage";
const path = "/cardio/calorias-por-pasos/";
export const metadata: Metadata = { title: "Calorías por pasos: cuánto quemás caminando", description: "Pasá tus pasos a kilómetros y calorías con tu peso y el largo de tu paso. Tabla de 2.000 a 20.000 pasos y fórmula del ACSM.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calorías por pasos" crumb="Calorías por pasos" path={path} lede="Cuántos kilómetros y calorías son tus pasos del día."><Pasos /></ToolPage>;
}

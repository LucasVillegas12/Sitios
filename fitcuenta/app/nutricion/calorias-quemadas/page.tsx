import type { Metadata } from "next";
import Quemadas from "@/components/Quemadas";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calorias-quemadas/";
export const metadata: Metadata = { title: "Calculadora de calorías quemadas por actividad", description: "Calculá cuántas calorías quemás caminando, corriendo, en bici, nadando o con pesas según tu peso y el tiempo, con valores MET citados.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calorías quemadas" crumb="Calorías quemadas" path={path} lede="Cuántas calorías gastás en cada actividad según tu peso y el tiempo."><Quemadas /></ToolPage>;
}

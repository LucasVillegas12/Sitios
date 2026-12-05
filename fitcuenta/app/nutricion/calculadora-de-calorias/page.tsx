import type { Metadata } from "next";
import Calorias from "@/components/Calorias";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-de-calorias/";
export const metadata: Metadata = { title: "Calculadora de calorías diarias", description: "Calculá cuántas calorías gastás por día y cuántas comer para bajar, mantener o subir de peso, con tus macros.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de calorías" crumb="Calculadora de calorías" path={path} lede="Cuántas calorías gastás por día y cuántas comer para tu objetivo, con tus macros."><Calorias /></ToolPage>;
}

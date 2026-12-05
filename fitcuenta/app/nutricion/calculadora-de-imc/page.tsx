import type { Metadata } from "next";
import Imc from "@/components/Imc";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-de-imc/";
export const metadata: Metadata = { title: "Calculadora de IMC", description: "Calculá tu índice de masa corporal, tu categoría según la OMS y el peso saludable para tu altura.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de IMC" crumb="Calculadora de IMC" path={path} lede="Tu índice de masa corporal, tu categoría según la OMS y el rango de peso saludable para tu altura."><Imc /></ToolPage>;
}

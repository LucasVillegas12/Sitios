import type { Metadata } from "next";
import PesoIdeal from "@/components/PesoIdeal";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-peso-ideal/";
export const metadata: Metadata = { title: "Calculadora de peso ideal según altura y sexo", description: "Calculá tu peso ideal con las fórmulas de Devine, Robinson, Miller y Hamwi, y compáralo con el rango saludable por IMC.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de peso ideal" crumb="Calculadora de peso ideal" path={path} lede="Tu peso ideal según cuatro fórmulas y el rango saludable por IMC."><PesoIdeal /></ToolPage>;
}

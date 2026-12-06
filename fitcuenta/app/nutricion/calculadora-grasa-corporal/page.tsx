import type { Metadata } from "next";
import Grasa from "@/components/Grasa";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-grasa-corporal/";
export const metadata: Metadata = { title: "Calculadora de grasa corporal (método US Navy)", description: "Estimá tu porcentaje de grasa corporal con cinta métrica: cuello, cintura y cadera. Kilos de grasa, masa magra y categoría.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de grasa corporal" crumb="Calculadora de grasa corporal" path={path} lede="Tu porcentaje de grasa con una cinta métrica, por el método de la Marina de Estados Unidos."><Grasa /></ToolPage>;
}

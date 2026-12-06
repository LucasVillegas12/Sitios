import type { Metadata } from "next";
import Proteinas from "@/components/Proteinas";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-de-proteinas/";
export const metadata: Metadata = { title: "Calculadora de proteínas: cuántas necesito al día", description: "Calculá cuántos gramos de proteína necesitás por día y por comida según tu peso, edad y cuánto entrenás.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de proteínas" crumb="Calculadora de proteínas" path={path} lede="Cuántos gramos de proteína necesitás por día y por comida."><Proteinas /></ToolPage>;
}

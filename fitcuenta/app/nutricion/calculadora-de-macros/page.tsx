import type { Metadata } from "next";
import Macros from "@/components/Macros";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-de-macros/";
export const metadata: Metadata = { title: "Calculadora de macros: proteínas, grasas y carbos", description: "Calculá cuántos gramos de proteína, grasa y carbohidratos comer por día y por comida según tu peso, actividad y objetivo.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de macros" crumb="Calculadora de macros" path={path} lede="Tus gramos de proteína, grasa y carbohidratos por día y por comida."><Macros /></ToolPage>;
}

import type { Metadata } from "next";
import Rm from "@/components/Rm";
import ToolPage from "@/components/ToolPage";
const path = "/fuerza/calculadora-1rm/";
export const metadata: Metadata = { title: "Calculadora de 1RM", description: "Estimá tu repetición máxima con tres fórmulas y mirá cuánto cargar para cada rango de repeticiones.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de 1RM" crumb="Calculadora de 1RM" path={path} lede="Tu repetición máxima estimada a partir de una serie, y cuánto cargar para cada rango de repeticiones."><Rm /></ToolPage>;
}

import type { Metadata } from "next";
import Tmb from "@/components/Tmb";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-tmb/";
export const metadata: Metadata = { title: "Calculadora de TMB: tu metabolismo basal", description: "Calculá tu tasa metabólica basal con Mifflin-St Jeor, Harris-Benedict y Katch-McArdle, y tu gasto diario según la actividad.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de TMB" crumb="Calculadora de TMB" path={path} updated="2026-12-06" lede="Cuántas calorías gasta tu cuerpo en reposo, con tres fórmulas comparadas."><Tmb /></ToolPage>;
}

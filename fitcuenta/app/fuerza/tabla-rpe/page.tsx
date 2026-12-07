import type { Metadata } from "next";
import Rpe from "@/components/Rpe";
import ToolPage from "@/components/ToolPage";
const path = "/fuerza/tabla-rpe/";
export const metadata: Metadata = { title: "Tabla RPE y RIR: % del 1RM y calculadora", description: "Qué porcentaje del 1RM corresponde a cada RPE y repeticiones, cuánto cargar en tu serie y tu 1RM estimado con RPE.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Tabla RPE" crumb="Tabla RPE" path={path} lede="Cuánto cargar según las repeticiones y el RPE, y tu 1RM estimado a partir de una serie."><Rpe /></ToolPage>;
}

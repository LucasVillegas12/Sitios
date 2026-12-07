import type { Metadata } from "next";
import Zonas from "@/components/Zonas";
import ToolPage from "@/components/ToolPage";
const path = "/cardio/zonas-frecuencia-cardiaca/";
export const metadata: Metadata = { title: "Zonas de frecuencia cardíaca: calculadora", description: "Tu frecuencia cardíaca máxima y tus cinco zonas de entrenamiento en latidos por minuto, con el método de Karvonen.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Zonas de frecuencia cardíaca" crumb="Zonas de frecuencia cardíaca" path={path} updated="2026-12-06" lede="Tu frecuencia cardíaca máxima y los latidos de cada zona de entrenamiento."><Zonas /></ToolPage>;
}

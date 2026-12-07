import type { Metadata } from "next";
import Volumen from "@/components/Volumen";
import ToolPage from "@/components/ToolPage";
const path = "/fuerza/volumen-de-entrenamiento/";
export const metadata: Metadata = { title: "Calculadora de volumen de entrenamiento semanal", description: "Calculá cuántas series por semana hacés de cada músculo y si te alcanzan para ganar masa muscular, según la evidencia.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Volumen de entrenamiento semanal" crumb="Volumen semanal" path={path} updated="2026-12-08" lede="Cuántas series por semana hacés de cada músculo y si alcanzan para crecer."><Volumen /></ToolPage>;
}

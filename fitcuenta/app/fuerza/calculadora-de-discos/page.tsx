import type { Metadata } from "next";
import Discos from "@/components/Discos";
import ToolPage from "@/components/ToolPage";
const path = "/fuerza/calculadora-de-discos/";
export const metadata: Metadata = { title: "Calculadora de discos para la barra", description: "Poné el peso total y te decimos qué discos cargar de cada lado de la barra, en kilos o libras, con o sin trabas.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de discos" crumb="Calculadora de discos" path={path} lede="Qué discos poner de cada lado de la barra para llegar al peso que querés."><Discos /></ToolPage>;
}

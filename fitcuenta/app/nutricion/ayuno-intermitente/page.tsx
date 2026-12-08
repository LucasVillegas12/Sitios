import type { Metadata } from "next";
import Ayuno from "@/components/Ayuno";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/ayuno-intermitente/";
export const metadata: Metadata = { title: "Calculadora de ayuno intermitente 16/8, 18/6, 20/4", description: "Calculá tu ventana para comer y la hora en que termina el ayuno con los protocolos 12/12, 14/10, 16/8, 18/6 y 20/4.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de ayuno intermitente" crumb="Ayuno intermitente" path={path} updated="2026-12-08" lede="Tu ventana para comer según el protocolo y tus horarios."><Ayuno /></ToolPage>;
}

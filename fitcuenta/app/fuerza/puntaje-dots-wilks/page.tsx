import type { Metadata } from "next";
import Powerlifting from "@/components/Powerlifting";
import ToolPage from "@/components/ToolPage";
const path = "/fuerza/puntaje-dots-wilks/";
export const metadata: Metadata = { title: "Calculadora DOTS y Wilks de powerlifting", description: "Calculá tus puntos DOTS y Wilks con tu total y tu peso corporal, y cuánto total necesitás para llegar a 300, 400 o 500 puntos.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Puntaje DOTS y Wilks" crumb="DOTS y Wilks" path={path} lede="Qué tan fuerte sos en relación a tu peso, con las fórmulas del powerlifting."><Powerlifting /></ToolPage>;
}

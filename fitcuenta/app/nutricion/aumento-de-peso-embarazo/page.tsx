import type { Metadata } from "next";
import Embarazo from "@/components/Embarazo";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/aumento-de-peso-embarazo/";
export const metadata: Metadata = { title: "Aumento de peso en el embarazo: calculadora", description: "Cuántos kilos se recomienda aumentar en el embarazo según tu IMC previo y cuánto corresponde a tu semana, con las pautas del IOM 2009.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Aumento de peso en el embarazo" crumb="Aumento de peso en el embarazo" path={path} updated="2026-12-07" lede="Cuánto se recomienda aumentar según tu peso antes del embarazo."><Embarazo /></ToolPage>;
}

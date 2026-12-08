import type { Metadata } from "next";
import Superavit from "@/components/Superavit";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-superavit-calorico/";
export const metadata: Metadata = { title: "Calculadora de superávit calórico para ganar músculo", description: "Calculá cuántas calorías comer para ganar masa muscular según tu peso y experiencia, cuántos kilos por semana y cuándo llegás a tu meta.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de superávit calórico" crumb="Calculadora de superávit calórico" path={path} lede="Cuántas calorías comer para ganar músculo sin sumar grasa de más."><Superavit /></ToolPage>;
}

import type { Metadata } from "next";
import Deficit from "@/components/Deficit";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-deficit-calorico/";
export const metadata: Metadata = { title: "Calculadora de déficit calórico: cuánto tardo", description: "Calculá cuántas semanas tardás en bajar de peso con tu déficit, o qué déficit necesitás para llegar a tu meta en un plazo.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de déficit calórico" crumb="Calculadora de déficit calórico" path={path} lede="Cuánto tardás en llegar a tu peso meta y cuánto comer por día para lograrlo."><Deficit /></ToolPage>;
}

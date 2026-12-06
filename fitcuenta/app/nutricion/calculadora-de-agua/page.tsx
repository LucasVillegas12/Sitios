import type { Metadata } from "next";
import Agua from "@/components/Agua";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/calculadora-de-agua/";
export const metadata: Metadata = { title: "Calculadora de agua: cuánta agua tomar por día", description: "Calculá cuántos litros y vasos de agua tomar por día según tu sexo, ejercicio, embarazo o lactancia, con valores de referencia de la EFSA.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Calculadora de agua por día" crumb="Calculadora de agua" path={path} lede="Cuánta agua tomar por día según tu sexo y tu ejercicio."><Agua /></ToolPage>;
}

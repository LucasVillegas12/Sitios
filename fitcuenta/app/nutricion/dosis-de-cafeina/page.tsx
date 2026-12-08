import type { Metadata } from "next";
import Cafeina from "@/components/Cafeina";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/dosis-de-cafeina/";
export const metadata: Metadata = { title: "Dosis de cafeína por peso y tope diario", description: "Calculá cuánta cafeína tomar antes de entrenar según tu peso (ISSN) y cuál es el máximo seguro por día según la Autoridad Europea de Seguridad Alimentaria.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Dosis de cafeína por peso" crumb="Dosis de cafeína" path={path} lede="Cuánta cafeína tomar antes de entrenar y cuánta es demasiado."><Cafeina /></ToolPage>;
}

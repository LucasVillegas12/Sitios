import type { Metadata } from "next";
import Creatina from "@/components/Creatina";
import ToolPage from "@/components/ToolPage";
const path = "/nutricion/dosis-de-creatina/";
export const metadata: Metadata = { title: "Dosis de creatina por peso: carga y mantenimiento", description: "Calculá cuánta creatina tomar según tu peso, con o sin fase de carga, siguiendo la postura de la Sociedad Internacional de Nutrición Deportiva.", alternates: { canonical: path } };
export default function Page() {
  return <ToolPage title="Dosis de creatina por peso" crumb="Dosis de creatina" path={path} lede="Cuánta creatina tomar por día según tu peso."><Creatina /></ToolPage>;
}

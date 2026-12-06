import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "FitCuenta · Calculadoras de nutrición y entrenamiento", template: "%s · FitCuenta" },
  description: "Calculadoras gratis de calorías, IMC, 1RM y más. Rápidas, precisas y con la fórmula explicada.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="top band"><div className="wrap"><a className="logo" href="/">FitCuenta</a>
          <nav><a href="/nutricion/calculadora-de-calorias/">Calorías</a><a href="/nutricion/calculadora-de-imc/">IMC</a><a href="/fuerza/calculadora-1rm/">1RM</a></nav></div></header>
        <main>{children}</main>
        <footer className="band"><div className="wrap"><span>FitCuenta · Nutrición, fuerza y running</span><span><a href="/sobre-el-proyecto/">Sobre el proyecto</a> · <a href="/privacidad/">Privacidad</a></span></div></footer>
      </body>
    </html>
  );
}

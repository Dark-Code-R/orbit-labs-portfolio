import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbit Labs — Tu idea merece hacerse realidad",
  description: "Software a medida, automatización, IA y experiencias web para recuperar tiempo, conectar con tus clientes y hacer crecer tus ideas. Descubre Orbit Labs y cotiza tu proyecto.",
  keywords: ["Orbit Labs", "software a medida", "automatización de negocios", "asistentes con IA", "control de ventas", "control de préstamos", "desarrollo web", "herramientas para creadores"],
  openGraph: {
    title: "Orbit Labs — No hay ideas demasiado pequeñas",
    description: "Menos rutina. Más posibilidades. Convertimos tus ideas en software, automatización e IA con un plan claro y una solución hecha para ti.",
    siteName: "Orbit Labs",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1a2726", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><head><link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body>{children}<noscript><style>{".page-loader{display:none}.reveal-ready{opacity:1;transform:none}"}</style></noscript></body></html>;
}

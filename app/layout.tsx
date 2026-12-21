import type { Metadata } from "next";
import { Baloo_2, Poppins } from "next/font/google";
import "./globals.css";
import { SITE_URL, shareMeta } from "@/lib/seo";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const TITLE = "Helô - IA de Performance Para Clínicas";
const DESCRIPTION =
  "A Helô atende, qualifica e deixa o paciente pronto pra fechar, 24 horas por dia, direto no WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  ...shareMeta({ title: TITLE, description: DESCRIPTION, path: "/" }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${baloo.variable} ${poppins.variable}`}>
      <body className="bg-helo-cream font-body text-helo-green-dark">
        {children}
      </body>
    </html>
  );
}

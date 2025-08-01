import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dra. Mariana Dalmolin - Dermatologia Clínica & Estética",
  description:
    "Médica dermatologista (RQE 34184), membro da Sociedade Brasileira de Dermatologia. Profissionalismo, responsabilidade e compromisso com a verdade.",
  keywords: "dermatologia, dermatologista, pele, tratamento, estética, clínica",
  authors: [{ name: "Dra. Mariana Dalmolin" }],
  openGraph: {
    title: "Dra. Mariana Dalmolin - Dermatologia Clínica & Estética",
    description:
      "Médica dermatologista (RQE 34184), membro da Sociedade Brasileira de Dermatologia.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-sans bg-background text-foreground`}
      >
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}

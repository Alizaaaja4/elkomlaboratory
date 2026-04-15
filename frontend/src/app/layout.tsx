import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import ParticlesBackground from "@/components/ParticlesBackground";

export const metadata: Metadata = {
  title: {
    default: "Elkom Lab | TelU",
    template: "%s | Elkom Lab",
  },
  description:
    "Elkom Lab — Laboratorium Elektronika Komunikasi Telkom University. Lab riset dan praktikum di Jurusan Teknik Telekomunikasi. #RANGERS #AmplifyTheFuture",
  keywords: [
    "Elkom",
    "Laboratorium Elektronika Komunikasi",
    "Teknik Telekomunikasi",
    "LPWAN",
    "Metasurface",
    "Praktikum",
    "Riset",
  ],
  openGraph: {
    type: "website",
    siteName: "Elkom Lab",
    title: "Laboratorium Elektronika Komunikasi",
    description:
      "Lab riset dan praktikum di Jurusan Teknik Telekomunikasi #AmplifyTheFuture",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
          <ParticlesBackground />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

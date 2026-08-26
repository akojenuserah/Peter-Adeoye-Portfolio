import type { Metadata } from "next";
import { Instrument_Sans, Manrope, PT_Serif } from "next/font/google";
import { Toaster } from "sonner";

import { GlobalAlertDialog } from "@/components/admin/GlobalAlertDialog";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Peter Adeoye | Renewable Energy Portfolio",
  description:
    "Peter Adeoye is a renewable energy professional focused on solar PV design, hybrid energy systems, and sustainable project delivery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${manrope.variable} ${ptSerif.variable}`}
    >
      <body className="min-h-screen antialiased">
        {children}
        <Toaster position="top-right" richColors />
        <GlobalAlertDialog />
      </body>
    </html>
  );
}

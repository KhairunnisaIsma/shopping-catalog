import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import ReduxProvider from "@/components/providers/ReduxProvider";
import Navbar from "@/components/layout/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ShopCatalog",
  description: "Modern Shopping Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans bg-white text-[#1f2937]`}>
        <QueryProvider>
          <ReduxProvider>
            <Navbar />
            <main className="min-h-[calc(100vh-64px)] bg-white">{children}</main>
          </ReduxProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

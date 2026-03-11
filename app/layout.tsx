import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter font ko configure karna
const interFont = Inter({ subsets: ["latin"] });

// Website ki Metadata (Title aur Description)
export const metadata: Metadata = {
  title: "Welcome | Itz Fizz",
  description: "Scroll-Driven Hero Section Animation powered by GSAP",
};

/**
 * RootLayout Component
 * Yeh main shell hai jo hamare app ke har page ko wrap karta hai.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interFont.className} antialiased`}>
        {/* Saara page ka content yahan aayega */}
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Food Hunter Egypt - رعد",
  description: "الموقع الرسمي لمنصة Food Hunter Egypt - رعد",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} scroll-smooth`}>
      <body className={`font-sans bg-cinema-black text-white antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}

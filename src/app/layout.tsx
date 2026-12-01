import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import CustomCursor from "@/components/public/CustomCursor";
import SmoothScrollProvider from "@/components/public/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
  description: "Portfolio of Aerupilli Bhaskara Rao. Google Cloud Certified Professional Data Engineer specializing in SQL, Python, Machine Learning recommendation engines, and scalable data solutions.",
  keywords: [
    "Aerupilli Bhaskara Rao",
    "Data Engineer",
    "Google Cloud Certified",
    "Python",
    "SQL",
    "Machine Learning",
    "PowerBI",
    "Data Analytics",
    "Django",
    "Hyderabad"
  ],
  openGraph: {
    title: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
    description: "Google Cloud Certified Professional Data Engineer with strong skills in SQL, Python, Data Analytics, and Machine Learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-blue-600 selection:text-white min-h-screen">
        <SmoothScrollProvider>
          <CustomCursor />
          <Toaster position="top-right" theme="dark" richColors />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

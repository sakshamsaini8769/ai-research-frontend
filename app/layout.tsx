import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "AI Research Assistant",
  description:
    "AI-powered research assistant built with Next.js, FastAPI, Groq, Tavily and Firecrawl.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-slate-950 text-white antialiased transition-colors duration-300">

        <ThemeProvider>

          <Navbar />

          <Toaster
            position="top-right"
            reverseOrder={false}
            toastOptions={{
              duration: 3000,
              style: {
                background: "#0f172a",
                color: "#ffffff",
                border: "1px solid #334155",
                borderRadius: "12px",
              },
            }}
          />

          <main className="min-h-screen">
            {children}
          </main>

          <Footer />

        </ThemeProvider>

      </body>
    </html>
  );
}
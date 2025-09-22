import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aurora",
  description: "Colorful and vibrant UI design",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 text-gray-900 min-h-screen">
        <header className="bg-white/70 backdrop-blur-md border-b border-white/30 shadow-sm">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5 text-base">
            <h1 className="font-extrabold text-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Aurora
            </h1>
            <div className="flex gap-8 font-medium">
              <Link href="/" className="hover:text-purple-600">Home</Link>
              <Link href="/about" className="hover:text-purple-600">About</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

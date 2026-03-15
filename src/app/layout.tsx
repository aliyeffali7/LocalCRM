import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Local CRM",
  description: "CRM tətbiqi layihələr və lidlər üçün",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white border-b border-gray-200 shadow-sm">
            <div className="px-4">
              <div className="flex items-center h-14">
                <a href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">CRM</span>
                  </div>
                  <span className="font-semibold text-gray-900 text-lg">
                    Local CRM
                  </span>
                </a>
              </div>
            </div>
          </header>
          <main className="px-4 py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

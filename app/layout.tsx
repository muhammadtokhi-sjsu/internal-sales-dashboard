import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dashboard",
  description: "SaaS-style internal sales dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="h-full bg-gray-50 text-slate-900">
        <div className="flex h-screen">
          <aside className="w-64 bg-white/90 dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 p-6">
            <div className="mb-6 text-lg font-semibold">My Company</div>
            <nav className="flex flex-col gap-2">
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800" href="#">
                <span className="w-6 h-6 flex items-center justify-center text-sky-600">🏠</span>
                Dashboard
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800" href="#">
                <span className="w-6 h-6 flex items-center justify-center text-sky-600">👥</span>
                Customers
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800" href="#">
                <span className="w-6 h-6 flex items-center justify-center text-sky-600">📦</span>
                Orders
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800" href="#">
                <span className="w-6 h-6 flex items-center justify-center text-sky-600">📊</span>
                Analytics
              </a>
            </nav>
          </aside>

          <div className="flex-1 flex flex-col">
            <header className="h-14 px-6 flex items-center justify-between border-b bg-white/60 dark:bg-slate-900/60 border-gray-200 dark:border-slate-800">
              <div className="text-lg font-semibold">Dashboard</div>
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">hello@company.com</div>
                <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">JD</div>
              </div>
            </header>

            <main className="p-6 overflow-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}

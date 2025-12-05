import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";

export const metadata: Metadata = {
  title: "Employee Shift Board",
  description: "Shift board frontend with Next.js + Django JWT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <header className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
              <h1 className="font-semibold text-lg">Employee Shift Board</h1>
            </header>
            <main className="flex-1 px-4 md:px-6 py-6 max-w-6xl mx-auto w-full">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

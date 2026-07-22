import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robobites",
  description: "Robot-powered food delivery for busy neighborhoods"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="shell">
          <nav className="nav">
            <a className="brand" href="/">Robobites</a>
            <a className="pill" href="/checkout">Order now</a>
          </nav>
          {children}
        </main>
      </body>
    </html>
  );
}

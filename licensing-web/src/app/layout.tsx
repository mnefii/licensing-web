import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Licensing Portal",
  description: "Customer activations & admin dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar">
      <body>
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  );
}

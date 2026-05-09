import type { Metadata } from "next";
import "./globals.css";
import "./app.css";
import "./animations.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import ReduxProvider from "@/components/ReduxProvider";
import AppShell from "@/components/AppShell";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "GBooks Healthcare",
  description: "Healthcare Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ReduxProvider>
          <Suspense fallback={null}>
            <AppShell>
              {children}
            </AppShell>
          </Suspense>
        </ReduxProvider>
      </body>
    </html>
  );
}

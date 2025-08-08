import "./globals.css";

import { Inter } from "next/font/google";
import { Suspense } from "react";

import { LoadingPage } from "@/components/loading-page";
import { metadata, viewport } from "@/seo/metadata";

import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export { metadata };
export { viewport };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${inter.className} dark`}
      suppressHydrationWarning
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-screen antialiased">
        <Suspense fallback={<LoadingPage />}>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}

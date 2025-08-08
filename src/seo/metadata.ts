import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#18181b",
  initialScale: 1,
  width: "device-width",
  height: "device-height",
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: "Checkout Seguro • Curso de Marketing Digital 2025 | DEMO",
  description:
    "Finalize sua compra do Curso de Marketing Digital 2025 em ambiente de demonstração/teste. Nenhuma transação real será efetuada nesta plataforma.",
  openGraph: {
    title: "Checkout Seguro (DEMO)",
    description:
      "Simulação de checkout de curso digital – ambiente de demonstração para avaliação técnica, sem cobranças reais.",
    url: "https://seu-site.com/checkout",
    siteName: "Cakto Checkout DEMO",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Checkout de teste - Curso de Marketing Digital",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

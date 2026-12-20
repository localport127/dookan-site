import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "DOOKAN INC | Canadian Import & Export | International Trade",
  description:
    "Dookan Inc connects food buyers and suppliers in Toronto and worldwide for food imports into Canada, Canadian exports and wholesale distribution.",

  metadataBase: new URL("https://dookan.ca"),

  alternates: {"canonical":"https://dookan.ca/","languages":{"en-CA":"https://dookan.ca/","fr-CA":"https://dookan.ca/fr/","x-default":"https://dookan.ca/"}},

  keywords: [
    "DOOKAN INC",
    "food importer Canada",
    "Toronto food importer",
    "fresh vegetable importer Canada",
    "fish and seafood importer Canada",
    "Bangladeshi food importer Canada",
    "grocery wholesale supplier Toronto",
    "restaurant food supplier Canada",
    "export to Canada",
    "export from Canada",
    "Canadian import export company",
  ],

  openGraph: {
    title: "DOOKAN INC | Canadian Import & Export",
    description:
      "Dookan Inc connects food buyers and suppliers in Toronto and worldwide for food imports into Canada, Canadian exports and wholesale distribution.",
    url: "https://dookan.ca",
    siteName: "DOOKAN INC",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "DOOKAN INC - Food Importer in Canada",
      },
    ],
    locale: "en_CA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "DOOKAN INC | Canadian Import & Export",
    description:
      "Dookan Inc connects food buyers and suppliers in Toronto and worldwide for food imports into Canada, Canadian exports and wholesale distribution.",
    images: ["/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body style={{margin:0,fontFamily:"Arial, sans-serif"}}>
        {children}
        <footer style={{padding:24,textAlign:"center"}}><nav aria-label="Trade services"><a href="/food-import-canada/">Food imports</a> | <a href="/export-to-canada/">Export to Canada</a> | <a href="/canadian-exporters/">Export from Canada</a></nav></footer>
      </body>
    </html>
  );
}

import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Paisa Vasool",
  description: "Paisa Vasool - Shop Chey, Scratch Chey, Money Geluchuko!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon-192.png" />
        <meta name="theme-color" content="#0B3D2E" />
        <meta name="cuelinks-verification" content="VERIFY-CL-OTKNYL4X" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
        {children}
       </body> 
    </html>
  );
}
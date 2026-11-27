import "./globals.css";

export const metadata = {
  title: "For Santhosh 💛 — Thank You, Nanba",
  description: "A little card for the friend who stood by me through my hardest days.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff4d8d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Dancing+Script:wght@600;700&family=Noto+Sans+Tamil:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

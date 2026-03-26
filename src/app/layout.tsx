import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dragoon Base Demo — 2nd Cavalry Association on Kinship",
  description: "Connecting the Troopers of today with the Veterans of yesterday. A Kinship Agents prototype for the 2nd Cavalry Association.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}

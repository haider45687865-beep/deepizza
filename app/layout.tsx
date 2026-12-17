import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepizza | A Little More Delicious",
  description:
    "Discover Deepizza in Central Park, Lahore. Explore signature pizza favourites, sides and refreshing drinks.",
  metadataBase: new URL("https://deepizza.example"),
  openGraph: {
    title: "Deepizza | A Little More Delicious",
    description: "Pizza, sides and good times in Central Park, Lahore.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

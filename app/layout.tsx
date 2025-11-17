import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movie Mania Chat - AI Movie Assistant",
  description: "Get personalized movie recommendations and information powered by AI",
  keywords: ["movies", "recommendations", "AI", "chatbot", "TMDB"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

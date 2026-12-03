import type { Metadata } from "next";
import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  title: "NextBites | Discover Delicious Recipes",
  description: "Discover delicious recipes for every mood.",
};

export default function RootLayout({ children, }: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="logo">
            🍴 NextBites
          </div>
          <div className="nav-links">
            <a href="/">Home</a>
            <a href="#recipes">Recipes</a>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}

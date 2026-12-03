import type { Metadata } from "next";
import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  title: "NextBites | Discover Delicious Recipes",
  description: "Explore delicious recipes, discover new flavors, and find inspiration for your next meal with NextBites.",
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

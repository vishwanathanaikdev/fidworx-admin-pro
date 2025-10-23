// src/app/layout.js

import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Property",
  description: "App with sidebar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* The body should not contain the sidebar/header structure here */}
      <body className="bg-gray-100">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";

import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

import { AuthProvider } from "@/hooks/useAuth";

import { Toaster } from "react-hot-toast";

config.autoAddCss = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Sentail AI 360",
  description: "AI Surveillance Platform for Multi-Tenant Environments",
  icons: {
    icon: "https://cdn-icons-png.flaticon.com/512/2709/2709353.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}

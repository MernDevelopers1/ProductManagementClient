import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import Nav from "@/component/admin/Nav";
import Sidebar from "@/component/admin/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Admin dashboard for product management system",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Static sidebar open
  const isSidebarOpen = true;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex">
          <Sidebar />
          <div
            className="flex flex-col transition-all duration-300 w-full"
            style={{
              width: "calc(100% - 240px)",
            }}
          >
            <Nav />
            <div className="p-4">{children}</div>
          </div>
        </div>
      </body>
    </html>
  );
}

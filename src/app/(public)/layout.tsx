import "../globals.css";
import { Toaster } from "react-hot-toast";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { ourFileRouter } from "../api/uploadthing/core";
import { extractRouterConfig } from "uploadthing/server";
import { ClerkProvider } from "@clerk/nextjs";
import ConditionalNavbar from "../ConditionalNavbar";
import Navbar from "@/components/Home/Navbar";

export const metadata = {
  title: "Learning Platform",
  description: "A modern platform to learn, grow, and connect.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
          <Navbar/>
          <main className="min-h-[80vh] px-6 md:px-12 py-10">{children}</main>
          <Toaster position="top-right" />
        </body>
      </html>
    </ClerkProvider>
  );
}

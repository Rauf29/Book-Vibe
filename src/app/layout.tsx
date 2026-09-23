import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import BooksProvider from "@/context/BooksContext";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Book Vibe — Find your next great read",
  description:
    "Book Vibe is a learning project built with Next.js: browse books, save your wishlist, and track what you have read.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-theme="light"
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <BooksProvider>
        <body className="min-h-full flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ToastContainer position="top-center" autoClose={2000} />
        </body>
      </BooksProvider>

    </html>
  );
}

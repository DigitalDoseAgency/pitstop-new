"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/footer";
import Loader from ".././loader"; 
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  // Initial loader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // When route changes
  useEffect(() => {
    if (!loading) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
        if (typeof window !== "undefined") {
          window.scrollTo(0, 0);
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <html lang="en">
      <body
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          margin: 0,
        }}
      >
        <Navbar />
        <main style={{ flex: 1 }}>
          {loading ? <Loader /> : children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

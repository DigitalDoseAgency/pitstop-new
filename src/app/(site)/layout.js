"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/footer";
import Loader from ".././loader";
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const initialLoadedRef = useRef(false); // tracks whether initial loader finished

  // Initial loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      initialLoadedRef.current = true; // initial load finished
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // When route changes (run only when pathname changes)
  useEffect(() => {
    // only run the transition if the initial loader already finished
    if (!initialLoadedRef.current) return;

    // show loader on route change
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
      }
    }, 800);

    return () => clearTimeout(timer);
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
        <main style={{ flex: 1 }}>{loading ? <Loader /> : children}</main>
        <Footer />
      </body>
    </html>
  );
}

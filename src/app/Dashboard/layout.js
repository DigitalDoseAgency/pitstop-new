"use client";

export default function DashboardLayout({ children }) {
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
        <main style={{ flex: 1, background: "#f9f9f9" }}>
          {children}
        </main>
      </body>
    </html>
  );
}

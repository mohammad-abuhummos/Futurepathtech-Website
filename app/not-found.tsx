import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#163300",
          color: "#ffffff",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: 720, margin: "0 auto", padding: "96px 24px" }}>
          <h1 style={{ fontSize: 56, lineHeight: 1.05, letterSpacing: "-0.04em", margin: 0 }}>
            This page is not on the path.
          </h1>
          <p style={{ fontSize: 18, color: "#E2F6D5", lineHeight: 1.6 }}>
            The link may be out of date. Head back home and pick up from there.
          </p>
          <Link
            href="/en"
            style={{
              display: "inline-flex",
              minHeight: 44,
              alignItems: "center",
              borderRadius: 999,
              background: "#9FE870",
              color: "#163300",
              fontWeight: 600,
              padding: "12px 22px",
              textDecoration: "none",
            }}
          >
            Back home
          </Link>
        </main>
      </body>
    </html>
  );
}

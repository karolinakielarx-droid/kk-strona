"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "Manrope, system-ui, sans-serif",
          background: "#F5F5F3",
          color: "#121212",
          padding: 24,
          textAlign: "center",
        }}
      >
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 14, color: "#5F5C59" }}>
            Something went wrong
          </p>
          <h1 style={{ margin: "0 0 20px", fontSize: 28, fontWeight: 600 }}>
            Please try again
          </h1>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              height: 48,
              padding: "0 24px",
              borderRadius: 99,
              border: 0,
              background: "#121212",
              color: "#fff",
              font: "inherit",
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}

/**
 * SplashScreen — Zait Pay
 * Design: Deep Navy Premium — logo com glow animado, gradiente de fundo
 */
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [phase, setPhase] = useState<"enter" | "glow" | "exit">("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("glow"), 400);
    const t2 = setTimeout(() => setPhase("exit"), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{
        background: "linear-gradient(160deg, #0A0F1E 0%, #0F172A 50%, #0A0F1E 100%)",
        transition: "opacity 400ms ease-out",
        opacity: phase === "exit" ? 0 : 1,
      }}
    >
      {/* Background ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,86,219,0.15) 0%, transparent 70%)",
          transition: "all 600ms ease-out",
          opacity: phase === "glow" ? 1 : 0,
          scale: phase === "glow" ? "1" : "0.5",
        }}
      />

      {/* Logo container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          transition: "all 500ms cubic-bezier(0.23, 1, 0.32, 1)",
          opacity: phase === "enter" ? 0 : 1,
          transform: phase === "enter" ? "translateY(20px) scale(0.9)" : "translateY(0) scale(1)",
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            width: "88px",
            height: "88px",
            borderRadius: "24px",
            background: "linear-gradient(135deg, #1A56DB, #0EA5E9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: phase === "glow"
              ? "0 0 40px rgba(26,86,219,0.6), 0 0 80px rgba(14,165,233,0.3)"
              : "0 0 20px rgba(26,86,219,0.3)",
            transition: "box-shadow 600ms ease-out",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path
              d="M8 12h24l-16 24h24"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M28 8l8 8-8 8"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Brand name */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "32px",
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #FFFFFF, #94A3B8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Zait Pay
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "rgba(148,163,184,0.8)",
              marginTop: "4px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Sua carteira digital
          </div>
        </div>
      </div>

      {/* Loading dots */}
      <div
        style={{
          position: "absolute",
          bottom: "60px",
          display: "flex",
          gap: "8px",
          transition: "opacity 300ms ease-out",
          opacity: phase === "glow" ? 1 : 0,
        }}
      >
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#1A56DB",
              animation: `dotPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes dotPulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}

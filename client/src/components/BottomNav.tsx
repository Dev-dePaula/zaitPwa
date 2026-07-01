/**
 * BottomNav — Zait Pay
 * Design: Deep Navy Premium — navegação inferior com glassmorphism
 * 5 abas: Home, PIX, Extrato, QR Code, Perfil
 */
import { useApp } from "@/contexts/AppContext";
import { Home, Send, List, QrCode, User, type LucideProps } from "lucide-react";

type NavPage = "home" | "pix-send" | "extract" | "qrcode" | "profile";

const NAV_ITEMS: { id: NavPage; label: string; icon: React.ComponentType<LucideProps> }[] = [
  { id: "home", label: "Início", icon: Home },
  { id: "pix-send", label: "PIX", icon: Send },
  { id: "extract", label: "Extrato", icon: List },
  { id: "qrcode", label: "QR Code", icon: QrCode },
  { id: "profile", label: "Perfil", icon: User },
];

export default function BottomNav() {
  const { currentPage, setCurrentPage } = useApp();

  const isActive = (id: NavPage) => currentPage === id;

  return (
    <nav className="bottom-nav">
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "8px 8px 4px",
      }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = isActive(id);
          return (
            <button
              key={id}
              onClick={() => setCurrentPage(id as Parameters<typeof setCurrentPage>[0])}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                padding: "8px 12px",
                borderRadius: "12px",
                background: active ? "rgba(26,86,219,0.15)" : "transparent",
                border: "none",
                transition: "all 150ms cubic-bezier(0.23, 1, 0.32, 1)",
                minWidth: "56px",
                position: "relative",
              }}
            >
              {/* Active indicator dot */}
              {active && (
                <div style={{
                  position: "absolute",
                  top: "4px",
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #1A56DB, #0EA5E9)",
                  boxShadow: "0 0 6px rgba(26,86,219,0.8)",
                }} />
              )}

              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 1.8}
                color={active ? "#0EA5E9" : "#475569"}
                style={{ transition: "color 150ms ease-out", filter: active ? "drop-shadow(0 0 6px rgba(14,165,233,0.5))" : "none" }}
              />
              <span style={{
                fontSize: "10px",
                fontFamily: "'Inter', sans-serif",
                fontWeight: active ? 600 : 400,
                color: active ? "#0EA5E9" : "#475569",
                transition: "color 150ms ease-out",
                letterSpacing: "0.02em",
              }}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

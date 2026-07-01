/**
 * ProfilePage — Zait Pay
 * Design: Deep Navy Premium — perfil com configurações e logout
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import {
  ArrowLeft, User, Shield, Bell, HelpCircle, LogOut,
  ChevronRight, Copy, CheckCircle2, Star, Smartphone,
  Lock, CreditCard
} from "lucide-react";
import { toast } from "sonner";

export default function ProfilePage() {
  const { user, logout, setCurrentPage } = useApp();
  const [copiedKey, setCopiedKey] = useState(false);

  const handleCopyKey = async () => {
    await navigator.clipboard.writeText(user?.pixKey || "");
    setCopiedKey(true);
    toast.success("Chave PIX copiada!");
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleLogout = () => {
    logout();
    toast.success("Até logo!");
  };

  const menuSections = [
    {
      title: "Conta",
      items: [
        { icon: User, label: "Dados pessoais", action: () => toast.info("Em breve") },
        { icon: CreditCard, label: "Chaves PIX", action: () => toast.info("Em breve") },
        { icon: Lock, label: "Segurança", action: () => toast.info("Em breve") },
      ]
    },
    {
      title: "Preferências",
      items: [
        { icon: Bell, label: "Notificações", action: () => toast.info("Em breve") },
        { icon: Smartphone, label: "Dispositivos", action: () => toast.info("Em breve") },
      ]
    },
    {
      title: "Suporte",
      items: [
        { icon: HelpCircle, label: "Central de ajuda", action: () => toast.info("Em breve") },
        { icon: Star, label: "Avaliar o app", action: () => toast.info("Em breve") },
        { icon: Shield, label: "Termos e privacidade", action: () => toast.info("Em breve") },
      ]
    },
  ];

  return (
    <div className="page-enter" style={{
      minHeight: "100dvh", paddingBottom: "90px",
      background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
    }}>
      {/* Header */}
      <div style={{ padding: "52px 20px 0", display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
        <button
          onClick={() => setCurrentPage("home")}
          style={{
            width: "40px", height: "40px", borderRadius: "50%",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8",
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
          Perfil
        </h1>
      </div>

      {/* Profile card */}
      <div style={{ padding: "0 20px 20px" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(26,86,219,0.15) 0%, rgba(14,165,233,0.08) 100%)",
          border: "1px solid rgba(26,86,219,0.2)",
          borderRadius: "20px", padding: "24px",
          position: "relative", overflow: "hidden",
        }}>
          {/* Top shimmer */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)",
          }} />

          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
            {/* Avatar */}
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: "linear-gradient(135deg, #1A56DB, #0EA5E9)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "24px", fontWeight: 700, color: "white",
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: "0 4px 20px rgba(26,86,219,0.4)",
              flexShrink: 0,
            }}>
              {user?.name.charAt(0)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
                fontSize: "18px", color: "#F8FAFC", marginBottom: "4px",
              }}>
                {user?.name}
              </h2>
              <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
                {user?.email}
              </p>
              <span style={{
                display: "inline-block", marginTop: "6px",
                padding: "3px 10px", borderRadius: "20px",
                background: user?.profile === "gerente" ? "rgba(239,68,68,0.15)" : "rgba(26,86,219,0.15)",
                border: `1px solid ${user?.profile === "gerente" ? "rgba(239,68,68,0.3)" : "rgba(26,86,219,0.3)"}`,
                color: user?.profile === "gerente" ? "#EF4444" : "#0EA5E9",
                fontSize: "11px", fontFamily: "'Inter', sans-serif", fontWeight: 600,
                textTransform: "capitalize",
              }}>
                {user?.profile === "gerente" ? "Gerente" : "Cliente"}
              </span>
            </div>
          </div>

          {/* CPF */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "10px",
            marginBottom: "10px",
          }}>
            <div>
              <p style={{ color: "#475569", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "2px" }}>CPF</p>
              <p style={{ color: "#94A3B8", fontSize: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{user?.cpf}</p>
            </div>
          </div>

          {/* PIX Key */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "10px",
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: "#475569", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "2px" }}>Chave PIX</p>
              <p style={{ color: "#94A3B8", fontSize: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user?.pixKey}
              </p>
            </div>
            <button
              onClick={handleCopyKey}
              style={{
                width: "36px", height: "36px", borderRadius: "50%",
                background: copiedKey ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.08)",
                border: `1px solid ${copiedKey ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.12)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: copiedKey ? "#10B981" : "#64748B",
                flexShrink: 0, marginLeft: "12px",
                transition: "all 200ms ease-out",
              }}
            >
              {copiedKey ? <CheckCircle2 size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div style={{ padding: "0 20px" }}>
        {menuSections.map(section => (
          <div key={section.title} style={{ marginBottom: "20px" }}>
            <p style={{
              color: "#475569", fontSize: "11px", fontFamily: "'Inter', sans-serif",
              fontWeight: 500, marginBottom: "8px", letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}>
              {section.title}
            </p>
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px", overflow: "hidden",
            }}>
              {section.items.map((item, idx) => (
                <div key={item.label}>
                  <button
                    onClick={item.action}
                    style={{
                      display: "flex", alignItems: "center", gap: "14px",
                      width: "100%", padding: "14px 16px",
                      background: "transparent", border: "none", textAlign: "left",
                      transition: "background 150ms ease-out",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "10px",
                      background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <item.icon size={18} color="#64748B" />
                    </div>
                    <span style={{ flex: 1, color: "#E2E8F0", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
                      {item.label}
                    </span>
                    <ChevronRight size={16} color="#334155" />
                  </button>
                  {idx < section.items.length - 1 && (
                    <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", margin: "0 16px" }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            display: "flex", alignItems: "center", gap: "14px",
            width: "100%", padding: "14px 16px", marginBottom: "20px",
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)",
            borderRadius: "16px", textAlign: "left",
            transition: "all 150ms ease-out",
          }}
        >
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <LogOut size={18} color="#EF4444" />
          </div>
          <span style={{ color: "#EF4444", fontSize: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
            Sair da conta
          </span>
        </button>

        {/* Version */}
        <p style={{ textAlign: "center", color: "#334155", fontSize: "12px", fontFamily: "'Inter', sans-serif", paddingBottom: "8px" }}>
          Zait Pay v1.0.0 · Feito com ❤️
        </p>
      </div>
    </div>
  );
}

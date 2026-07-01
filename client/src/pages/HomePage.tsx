/**
 * HomePage — Zait Pay Dashboard
 * Design: Deep Navy Premium — saldo com glow, ações rápidas, transações recentes
 * Fontes: Space Grotesk (números), Inter (texto)
 */
import { useState, useEffect } from "react";
import { useApp } from "@/contexts/AppContext";
import { Eye, EyeOff, RefreshCw, Send, Download, QrCode, ArrowUpRight, ArrowDownLeft, ChevronRight, Bell, Zap } from "lucide-react";
import { toast } from "sonner";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Hoje";
  if (days === 1) return "Ontem";
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

export default function HomePage() {
  const { user, balance, balanceVisible, transactions, toggleBalanceVisibility, setCurrentPage, refreshBalance } = useApp();
  const [animatedBalance, setAnimatedBalance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  // Animate balance counter on mount
  useEffect(() => {
    if (!balanceVisible) return;
    const duration = 800;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedBalance(balance * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [balance, balanceVisible]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshBalance();
    setRefreshing(false);
    toast.success("Saldo atualizado");
  };

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div
      className="page-enter"
      style={{
        minHeight: "100dvh",
        paddingBottom: "90px",
        background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
      }}
    >
      {/* Header */}
      <div style={{
        background: "linear-gradient(160deg, #0D1526 0%, #0A0F1E 100%)",
        padding: "52px 20px 28px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background glow */}
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: "250px", height: "250px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,86,219,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Avatar */}
            <div style={{
              width: "42px", height: "42px", borderRadius: "50%",
              background: "linear-gradient(135deg, #1A56DB, #0EA5E9)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "16px", fontWeight: 700, color: "white",
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: "0 4px 12px rgba(26,86,219,0.3)",
            }}>
              {user?.name.charAt(0)}
            </div>
            <div>
              <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif" }}>Olá,</p>
              <p style={{ color: "#F8FAFC", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
                {user?.name.split(" ")[0]}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => toast.info("Notificações em breve")}
              style={{
                width: "40px", height: "40px", borderRadius: "50%",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#94A3B8", transition: "all 150ms ease-out",
              }}
            >
              <Bell size={18} />
            </button>
          </div>
        </div>

        {/* Balance card */}
        <div
          className="glow-pulse"
          style={{
            background: "linear-gradient(135deg, rgba(26,86,219,0.15) 0%, rgba(14,165,233,0.08) 100%)",
            border: "1px solid rgba(26,86,219,0.25)",
            borderRadius: "20px",
            padding: "24px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Card shimmer */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)",
          }} />

          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif", marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Saldo disponível
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                {balanceVisible ? (
                  <p className="number-display" style={{ fontSize: "32px", color: "#F8FAFC", lineHeight: 1 }}>
                    {formatCurrency(animatedBalance)}
                  </p>
                ) : (
                  <div style={{ display: "flex", gap: "6px", alignItems: "center", height: "38px" }}>
                    {[...Array(5)].map((_, i) => (
                      <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#334155" }} />
                    ))}
                  </div>
                )}
              </div>
              <p style={{ color: "#475569", fontSize: "12px", marginTop: "6px", fontFamily: "'Inter', sans-serif" }}>
                Conta corrente
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={toggleBalanceVisibility}
                style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#94A3B8", transition: "all 150ms ease-out",
                }}
              >
                {balanceVisible ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                onClick={handleRefresh}
                style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#94A3B8", transition: "all 150ms ease-out",
                }}
              >
                <RefreshCw size={16} style={{ animation: refreshing ? "spin 1s linear infinite" : "none" }} />
              </button>
            </div>
          </div>

          {/* PIX key badge */}
          <div style={{
            marginTop: "16px", display: "flex", alignItems: "center", gap: "6px",
            padding: "6px 10px", background: "rgba(26,86,219,0.15)",
            borderRadius: "8px", width: "fit-content",
            border: "1px solid rgba(26,86,219,0.2)",
          }}>
            <Zap size={12} color="#0EA5E9" />
            <span style={{ color: "#0EA5E9", fontSize: "11px", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Chave PIX: {user?.pixKey}
            </span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: "20px 20px 0" }}>
        <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif", marginBottom: "14px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Ações rápidas
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "space-between" }}>
          {[
            { label: "Enviar", icon: Send, action: () => setCurrentPage("pix-send"), color: "#1A56DB" },
            { label: "Receber", icon: Download, action: () => setCurrentPage("pix-receive" as any), color: "#10B981" },
            { label: "QR Code", icon: QrCode, action: () => setCurrentPage("qrcode"), color: "#0EA5E9" },
            { label: "Extrato", icon: ArrowUpRight, action: () => setCurrentPage("extract"), color: "#8B5CF6" },
          ].map(({ label, icon: Icon, action, color }) => (
            <button key={label} className="quick-action" onClick={action} style={{ flex: 1 }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "14px",
                background: `${color}20`,
                border: `1px solid ${color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon size={20} color={color} />
              </div>
              <span style={{ color: "#94A3B8", fontSize: "11px", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent transactions */}
      <div style={{ padding: "24px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
          <p style={{ color: "#F8FAFC", fontSize: "16px", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
            Transações recentes
          </p>
          <button
            onClick={() => setCurrentPage("extract")}
            style={{
              display: "flex", alignItems: "center", gap: "4px",
              background: "none", border: "none", color: "#1A56DB",
              fontSize: "13px", fontFamily: "'Inter', sans-serif", fontWeight: 500,
            }}
          >
            Ver todas <ChevronRight size={14} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {recentTransactions.map((tx, idx) => (
            <div
              key={tx.id}
              className="transaction-item"
              style={{
                animation: `pageEnter 250ms cubic-bezier(0.23,1,0.32,1) ${idx * 60}ms both`,
              }}
            >
              {/* Icon */}
              <div style={{
                width: "44px", height: "44px", borderRadius: "14px", flexShrink: 0,
                background: tx.type === "credit" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
                border: `1px solid ${tx.type === "credit" ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {tx.type === "credit"
                  ? <ArrowDownLeft size={20} color="#10B981" />
                  : <ArrowUpRight size={20} color="#EF4444" />
                }
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ color: "#F8FAFC", fontSize: "14px", fontWeight: 500, fontFamily: "'Inter', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {tx.counterpart || tx.description}
                </p>
                <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif" }}>
                  {tx.description} · {formatDate(tx.date)}
                </p>
              </div>

              {/* Amount */}
              <p className="number-display" style={{
                fontSize: "15px",
                color: tx.type === "credit" ? "#10B981" : "#EF4444",
                flexShrink: 0,
              }}>
                {tx.type === "credit" ? "+" : "-"}{formatCurrency(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pageEnter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

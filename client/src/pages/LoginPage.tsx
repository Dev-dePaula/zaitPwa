/**
 * LoginPage — Zait Pay
 * Design: Deep Navy Premium — formulário de login com glassmorphism
 * Fontes: Space Grotesk (título), Inter (corpo)
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, User, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const { login, isLoading } = useApp();
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const formatCPF = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpf || !password) {
      toast.error("Preencha todos os campos");
      return;
    }
    const ok = await login(cpf, password);
    if (!ok) {
      toast.error("CPF ou senha incorretos");
    }
  };

  return (
    <div
      className="page-enter"
      style={{
        minHeight: "100dvh",
        background: "linear-gradient(160deg, #0A0F1E 0%, #0F172A 60%, #0A0F1E 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glows */}
      <div style={{
        position: "absolute", top: "-100px", right: "-100px",
        width: "350px", height: "350px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(26,86,219,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-80px", left: "-80px",
        width: "280px", height: "280px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <div style={{
          width: "72px", height: "72px", borderRadius: "20px",
          background: "linear-gradient(135deg, #1A56DB, #0EA5E9)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 16px",
          boxShadow: "0 8px 32px rgba(26,86,219,0.4)",
        }}>
          <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
            <path d="M8 12h24l-16 24h24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 8l8 8-8 8" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700, fontSize: "28px",
          color: "#F8FAFC", letterSpacing: "-0.02em",
          marginBottom: "6px",
        }}>
          Bem-vindo de volta
        </h1>
        <p style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
          Entre na sua conta Zait Pay
        </p>
      </div>

      {/* Form card */}
      <div style={{
        width: "100%", maxWidth: "380px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px",
        padding: "28px 24px",
      }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* CPF field */}
          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              CPF
            </label>
            <div style={{ position: "relative" }}>
              <User size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
              <input
                className="zait-input"
                style={{ paddingLeft: "42px" }}
                type="text"
                inputMode="numeric"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={e => setCpf(formatCPF(e.target.value))}
                autoComplete="username"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Senha
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
              <input
                className="zait-input"
                style={{ paddingLeft: "42px", paddingRight: "44px" }}
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute", right: "14px", top: "50%",
                  transform: "translateY(-50%)", background: "none",
                  border: "none", color: "#475569", padding: "4px",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div style={{ textAlign: "right" }}>
            <button
              type="button"
              onClick={() => toast.info("Recuperação de senha em breve")}
              style={{ background: "none", border: "none", color: "#1A56DB", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}
            >
              Esqueci minha senha
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary-gradient"
            style={{
              width: "100%", padding: "14px",
              borderRadius: "12px", fontSize: "15px",
              fontWeight: 600, fontFamily: "'Inter', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px", marginTop: "4px",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? (
              <><Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> Entrando...</>
            ) : (
              <>Entrar <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div style={{
          marginTop: "20px", padding: "12px",
          background: "rgba(26,86,219,0.1)",
          border: "1px solid rgba(26,86,219,0.2)",
          borderRadius: "10px", textAlign: "center",
        }}>
          <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif" }}>
            Demo: qualquer CPF + senha com 4+ dígitos
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

/**
 * PixSendPage — Zait Pay
 * Design: Deep Navy Premium — fluxo passo a passo para envio de PIX
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { ArrowLeft, Send, CheckCircle2, Loader2, ChevronRight, User, DollarSign, FileText } from "lucide-react";
import { toast } from "sonner";

type Step = "key" | "amount" | "confirm" | "success";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export default function PixSendPage() {
  const { balance, sendPix, isLoading, setCurrentPage } = useApp();
  const [step, setStep] = useState<Step>("key");
  const [pixKey, setPixKey] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const parsedAmount = parseFloat(amount.replace(",", ".")) || 0;

  const handleKeyNext = () => {
    if (!pixKey.trim()) { toast.error("Informe a chave PIX"); return; }
    setStep("amount");
  };

  const handleAmountNext = () => {
    if (parsedAmount <= 0) { toast.error("Informe um valor válido"); return; }
    if (parsedAmount > balance) { toast.error("Saldo insuficiente"); return; }
    setStep("confirm");
  };

  const handleConfirm = async () => {
    if (!pixKey.trim()) {
      toast.error("Informe a chave PIX");
      return;
    }
    if (parsedAmount <= 0) {
      toast.error("Informe um valor válido");
      return;
    }
    if (parsedAmount > balance) {
      toast.error("Saldo insuficiente");
      return;
    }
    
    const ok = await sendPix(pixKey, parsedAmount, description || "PIX enviado");
    if (ok) {
      setStep("success");
      toast.success("PIX enviado com sucesso!");
    } else {
      toast.error("Erro ao enviar PIX. Verifique a chave e tente novamente.");
    }
  };

  const STEPS = ["key", "amount", "confirm"];
  const stepIndex = STEPS.indexOf(step);

  if (step === "success") {
    return (
      <div className="page-enter" style={{
        minHeight: "100dvh", background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "24px", textAlign: "center",
      }}>
        <div style={{
          width: "80px", height: "80px", borderRadius: "50%",
          background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "24px",
          boxShadow: "0 0 40px rgba(16,185,129,0.3)",
          animation: "successPop 400ms cubic-bezier(0.23,1,0.32,1) forwards",
        }}>
          <CheckCircle2 size={40} color="#10B981" />
        </div>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "24px", color: "#F8FAFC", marginBottom: "8px" }}>
          PIX enviado!
        </h2>
        <p style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif", marginBottom: "8px" }}>
          Transferência realizada com sucesso
        </p>
        <p className="number-display" style={{ fontSize: "28px", color: "#10B981", marginBottom: "32px" }}>
          {formatCurrency(parsedAmount)}
        </p>
        <div style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px", padding: "16px 20px", width: "100%", maxWidth: "320px",
          marginBottom: "32px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ color: "#64748B", fontSize: "13px" }}>Para</span>
            <span style={{ color: "#F8FAFC", fontSize: "13px", fontWeight: 500 }}>{pixKey}</span>
          </div>
          {description && (
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#64748B", fontSize: "13px" }}>Descrição</span>
              <span style={{ color: "#F8FAFC", fontSize: "13px", fontWeight: 500 }}>{description}</span>
            </div>
          )}
        </div>
        <button
          className="btn-primary-gradient"
          onClick={() => setCurrentPage("home")}
          style={{ padding: "14px 32px", borderRadius: "12px", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}
        >
          Voltar ao início
        </button>
        <style>{`
          @keyframes successPop {
            from { transform: scale(0.5); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{
      minHeight: "100dvh", paddingBottom: "90px",
      background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
    }}>
      {/* Header */}
      <div style={{ padding: "52px 20px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
        <button
          onClick={() => step === "key" ? setCurrentPage("home") : setStep(STEPS[stepIndex - 1] as Step)}
          style={{
            width: "40px", height: "40px", borderRadius: "50%",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#94A3B8",
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
            Enviar PIX
          </h1>
          <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
            Passo {stepIndex + 1} de 3
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ padding: "0 20px 24px" }}>
        <div style={{ height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: "2px",
            background: "linear-gradient(90deg, #1A56DB, #0EA5E9)",
            width: `${((stepIndex + 1) / 3) * 100}%`,
            transition: "width 300ms cubic-bezier(0.23,1,0.32,1)",
          }} />
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {/* Step 1: PIX Key */}
        {step === "key" && (
          <div className="page-enter">
            <div style={{
              width: "56px", height: "56px", borderRadius: "16px",
              background: "rgba(26,86,219,0.15)", border: "1px solid rgba(26,86,219,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "20px",
            }}>
              <User size={24} color="#1A56DB" />
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "22px", color: "#F8FAFC", marginBottom: "8px" }}>
              Chave PIX
            </h2>
            <p style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif", marginBottom: "24px" }}>
              Informe o CPF, e-mail, telefone ou chave aleatória
            </p>
            <input
              className="zait-input"
              type="text"
              placeholder="Ex: email@exemplo.com"
              value={pixKey}
              onChange={e => setPixKey(e.target.value)}
              autoFocus
            />
            {/* Quick keys */}
            <p style={{ color: "#64748B", fontSize: "12px", marginTop: "16px", marginBottom: "10px", fontFamily: "'Inter', sans-serif" }}>
              Recentes
            </p>
            {["joao@email.com", "11987654321", "123.456.789-00"].map(key => (
              <button
                key={key}
                onClick={() => setPixKey(key)}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  width: "100%", padding: "12px 14px", marginBottom: "8px",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#94A3B8", fontSize: "14px",
                  fontFamily: "'Inter', sans-serif", textAlign: "left",
                  transition: "all 150ms ease-out",
                }}
              >
                <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(26,86,219,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <User size={14} color="#1A56DB" />
                </div>
                {key}
              </button>
            ))}
            <button
              className="btn-primary-gradient"
              onClick={handleKeyNext}
              style={{ width: "100%", padding: "14px", borderRadius: "12px", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif", marginTop: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
            >
              Continuar <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Step 2: Amount */}
        {step === "amount" && (
          <div className="page-enter">
            <div style={{
              width: "56px", height: "56px", borderRadius: "16px",
              background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "20px",
            }}>
              <DollarSign size={24} color="#10B981" />
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "22px", color: "#F8FAFC", marginBottom: "4px" }}>
              Qual o valor?
            </h2>
            <p style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif", marginBottom: "8px" }}>
              Para: <span style={{ color: "#94A3B8", fontWeight: 500 }}>{pixKey}</span>
            </p>
            <p style={{ color: "#475569", fontSize: "13px", fontFamily: "'Inter', sans-serif", marginBottom: "24px" }}>
              Saldo disponível: <span style={{ color: "#10B981" }}>{formatCurrency(balance)}</span>
            </p>

            {/* Big amount input */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "24px", color: "#64748B" }}>R$</span>
                <input
                  type="number"
                  placeholder="0,00"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  autoFocus
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
                    fontSize: "40px", color: "#F8FAFC", background: "transparent",
                    border: "none", outline: "none", width: "200px",
                    textAlign: "center",
                  }}
                />
              </div>
              <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #1A56DB, transparent)", marginTop: "8px" }} />
            </div>

            {/* Quick amounts */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
              {[50, 100, 200, 500].map(v => (
                <button
                  key={v}
                  onClick={() => setAmount(String(v))}
                  style={{
                    padding: "8px 16px", borderRadius: "20px",
                    background: parsedAmount === v ? "rgba(26,86,219,0.2)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${parsedAmount === v ? "rgba(26,86,219,0.4)" : "rgba(255,255,255,0.1)"}`,
                    color: parsedAmount === v ? "#0EA5E9" : "#64748B",
                    fontSize: "13px", fontFamily: "'Inter', sans-serif",
                    transition: "all 150ms ease-out",
                  }}
                >
                  R$ {v}
                </button>
              ))}
            </div>

            <input
              className="zait-input"
              type="text"
              placeholder="Descrição (opcional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ marginBottom: "16px" }}
            />

            <button
              className="btn-primary-gradient"
              onClick={handleAmountNext}
              style={{ width: "100%", padding: "14px", borderRadius: "12px", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
            >
              Continuar <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === "confirm" && (
          <div className="page-enter">
            <div style={{
              width: "56px", height: "56px", borderRadius: "16px",
              background: "rgba(14,165,233,0.12)", border: "1px solid rgba(14,165,233,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "20px",
            }}>
              <FileText size={24} color="#0EA5E9" />
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "22px", color: "#F8FAFC", marginBottom: "20px" }}>
              Confirmar envio
            </h2>

            {/* Summary card */}
            <div style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "16px", padding: "20px", marginBottom: "20px",
            }}>
              <div style={{ textAlign: "center", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif", marginBottom: "8px" }}>Você está enviando</p>
                <p className="number-display" style={{ fontSize: "36px", color: "#F8FAFC" }}>
                  {formatCurrency(parsedAmount)}
                </p>
              </div>
              {[
                { label: "Para", value: pixKey },
                { label: "Tipo de chave", value: "Chave PIX" },
                { label: "Descrição", value: description || "—" },
                { label: "Data", value: new Date().toLocaleDateString("pt-BR") },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>{label}</span>
                  <span style={{ color: "#F8FAFC", fontSize: "13px", fontWeight: 500, fontFamily: "'Inter', sans-serif", maxWidth: "200px", textAlign: "right", wordBreak: "break-all" }}>{value}</span>
                </div>
              ))}
            </div>

            <button
              className="btn-primary-gradient"
              onClick={handleConfirm}
              disabled={isLoading}
              style={{ width: "100%", padding: "14px", borderRadius: "12px", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? <><Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> Enviando...</> : <><Send size={18} /> Confirmar envio</>}
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

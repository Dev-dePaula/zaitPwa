/**
 * PixReceivePage — Zait Pay
 * Design: Deep Navy Premium — QR Code para recebimento de PIX
 */
import { useState, useEffect, useRef } from "react";
import { useApp } from "@/contexts/AppContext";
import { ArrowLeft, Copy, Share2, CheckCircle2, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import PixService from "@/lib/pix";

declare const QRCode: any;

export default function PixReceivePage() {
  const { user, setCurrentPage, isLoading } = useApp();
  const [amount, setAmount] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pixKey = user?.pixKey || "";
  const parsedAmount = parseFloat(amount.replace(",", ".")) || 0;

  const pixPayload = parsedAmount > 0
    ? `00020126360014BR.GOV.BCB.PIX0114${pixKey}5204000053039865406${parsedAmount.toFixed(2)}5802BR5913${user?.name?.slice(0, 13) || "ZAIT PAY"}6008BRASILIA62070503***6304ABCD`
    : pixKey;

  useEffect(() => {
    const generateQR = async () => {
      if (!amount || parseFloat(amount) <= 0) {
        // Sem valor, gerar QR estático
        const qr = PixService.generateQRCodeImage(pixKey, 220);
        setQrDataUrl(qr);
        return;
      }

      setGenerating(true);
      try {
        // Tentar gerar QR Code via API
        const parsedAmount = parseFloat(amount.replace(",", "."));
        const response = await PixService.generateQRCode(parsedAmount, "Recebimento PIX");
        
        // Se a API retornar um QR Code, usar
        if (response.qrCode) {
          setQrDataUrl(response.qrCode);
        } else {
          // Fallback: gerar QR Code localmente
          const qr = PixService.generateQRCodeImage(pixPayload, 220);
          setQrDataUrl(qr);
        }
      } catch (error) {
        console.warn("Erro ao gerar QR Code via API, usando local:", error);
        // Fallback: gerar QR Code localmente
        const qr = PixService.generateQRCodeImage(pixPayload, 220);
        setQrDataUrl(qr);
      } finally {
        setGenerating(false);
      }
    };

    generateQR();
  }, [pixPayload, amount]);

  const handleCopy = async () => {
    const textToCopy = amount && parseFloat(amount) > 0 ? pixPayload : pixKey;
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast.success(amount && parseFloat(amount) > 0 ? "QR Code copiado!" : "Chave PIX copiada!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareText = amount && parseFloat(amount) > 0 
      ? `Cobrança de ${parseFloat(amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} via PIX`
      : `Minha chave PIX: ${pixKey}`;
    
    if (navigator.share) {
      await navigator.share({ title: "Zait Pay", text: shareText });
    } else {
      await handleCopy();
    }
  };

  const handleGenerateQR = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Informe um valor para gerar o QR Code");
      return;
    }
    // O useEffect já vai gerar automaticamente
  };

  return (
    <div className="page-enter" style={{
      minHeight: "100dvh", paddingBottom: "90px",
      background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
    }}>
      {/* Header */}
      <div style={{ padding: "52px 20px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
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
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
            Receber PIX
          </h1>
          <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
            Compartilhe sua chave ou QR Code
          </p>
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {/* Amount input */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", color: "#94A3B8", fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase", fontFamily: "'Inter', sans-serif" }}>
            Valor (opcional)
          </label>
          <input
            className="zait-input"
            type="number"
            placeholder="R$ 0,00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>

        {/* QR Code card */}
        <div style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "20px", padding: "24px", textAlign: "center", marginBottom: "20px",
        }}>
          <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif", marginBottom: "16px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            QR Code PIX
          </p>

          {/* QR Code display */}
          <div style={{
            display: "inline-block", padding: "16px",
            background: "white", borderRadius: "16px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            marginBottom: "16px",
          }}>
            <canvas ref={canvasRef} style={{ display: "block", width: "180px", height: "180px" }} />
          </div>

          {parsedAmount > 0 && (
            <p className="number-display" style={{ fontSize: "22px", color: "#10B981", marginBottom: "8px" }}>
              {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(parsedAmount)}
            </p>
          )}

          <p style={{ color: "#94A3B8", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
            {user?.name}
          </p>
        </div>

        {/* PIX key display */}
        <div style={{
          background: "rgba(26,86,219,0.08)", border: "1px solid rgba(26,86,219,0.2)",
          borderRadius: "14px", padding: "16px", marginBottom: "16px",
        }}>
          <p style={{ color: "#64748B", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "6px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Chave PIX
          </p>
          <p style={{ color: "#F8FAFC", fontSize: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 500, wordBreak: "break-all" }}>
            {pixKey}
          </p>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={handleCopy}
            style={{
              flex: 1, padding: "14px", borderRadius: "12px",
              background: copied ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.06)",
              border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.1)"}`,
              color: copied ? "#10B981" : "#94A3B8",
              fontSize: "14px", fontWeight: 600, fontFamily: "'Inter', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              transition: "all 200ms ease-out",
            }}
          >
            {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
            {copied ? "Copiado!" : "Copiar chave"}
          </button>
          <button
            onClick={handleShare}
            className="btn-primary-gradient"
            style={{
              flex: 1, padding: "14px", borderRadius: "12px",
              fontSize: "14px", fontWeight: 600, fontFamily: "'Inter', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}
          >
            <Share2 size={18} /> Compartilhar
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * QRCodePage — Zait Pay
 * Design: Deep Navy Premium — leitor de QR Code com câmera
 */
import { useState, useRef, useEffect } from "react";
import { useApp } from "@/contexts/AppContext";
import { ArrowLeft, Camera, QrCode, Zap, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function QRCodePage() {
  const { setCurrentPage } = useApp();
  const [mode, setMode] = useState<"scan" | "generate">("scan");
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setScanning(true);

      // Simulate QR scan after 3s for demo
      setTimeout(() => {
        setScannedData("00020126360014BR.GOV.BCB.PIX0114joao@email.com5204000053039865406100.005802BR5904JOAO6008BRASILIA62070503***6304ABCD");
        stopCamera();
      }, 3000);
    } catch (err) {
      toast.error("Permissão de câmera negada. Verifique as configurações.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => () => stopCamera(), []);

  const handleUseScanned = () => {
    setCurrentPage("pix-send");
    toast.success("Dados do QR Code carregados!");
  };

  return (
    <div className="page-enter" style={{
      minHeight: "100dvh", paddingBottom: "90px",
      background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
    }}>
      {/* Header */}
      <div style={{ padding: "52px 20px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
        <button
          onClick={() => { stopCamera(); setCurrentPage("home"); }}
          style={{
            width: "40px", height: "40px", borderRadius: "50%",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8",
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
          QR Code
        </h1>
      </div>

      {/* Mode tabs */}
      <div style={{ padding: "0 20px 20px" }}>
        <div style={{
          display: "flex", background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "4px",
        }}>
          {[
            { id: "scan", label: "Escanear", icon: Camera },
            { id: "generate", label: "Meu QR Code", icon: QrCode },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setMode(id as any); if (id !== "scan") stopCamera(); }}
              style={{
                flex: 1, padding: "10px", borderRadius: "10px",
                background: mode === id ? "rgba(26,86,219,0.25)" : "transparent",
                border: mode === id ? "1px solid rgba(26,86,219,0.35)" : "1px solid transparent",
                color: mode === id ? "#0EA5E9" : "#64748B",
                fontSize: "13px", fontWeight: mode === id ? 600 : 400,
                fontFamily: "'Inter', sans-serif",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                transition: "all 150ms ease-out",
              }}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {mode === "scan" && (
          <div>
            {!scanning && !scannedData && (
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: "240px", height: "240px", borderRadius: "20px",
                  background: "rgba(255,255,255,0.03)", border: "2px dashed rgba(255,255,255,0.1)",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 24px",
                  gap: "12px",
                }}>
                  <QrCode size={48} color="#334155" />
                  <p style={{ color: "#475569", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
                    Câmera inativa
                  </p>
                </div>
                <button
                  className="btn-primary-gradient"
                  onClick={startCamera}
                  style={{
                    padding: "14px 32px", borderRadius: "12px",
                    fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif",
                    display: "inline-flex", alignItems: "center", gap: "8px",
                  }}
                >
                  <Camera size={18} /> Abrir câmera
                </button>
              </div>
            )}

            {scanning && (
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: "100%", maxWidth: "300px", aspectRatio: "1",
                  borderRadius: "20px", overflow: "hidden",
                  margin: "0 auto 16px", position: "relative",
                  boxShadow: "0 0 0 2px rgba(26,86,219,0.4), 0 0 40px rgba(26,86,219,0.2)",
                }}>
                  <video ref={videoRef} style={{ width: "100%", height: "100%", objectFit: "cover" }} playsInline muted />
                  {/* Scan line */}
                  <div style={{
                    position: "absolute", left: "10%", right: "10%", height: "2px",
                    background: "linear-gradient(90deg, transparent, #0EA5E9, transparent)",
                    animation: "scanLine 2s ease-in-out infinite",
                  }} />
                  {/* Corner markers */}
                  {[["0","0"], ["0","auto"], ["auto","0"], ["auto","auto"]].map(([t, b], i) => (
                    <div key={i} style={{
                      position: "absolute",
                      top: t === "0" ? "12px" : "auto", bottom: b === "auto" ? "12px" : "auto",
                      left: i % 2 === 0 ? "12px" : "auto", right: i % 2 === 1 ? "12px" : "auto",
                      width: "24px", height: "24px",
                      borderTop: t === "0" ? "3px solid #0EA5E9" : "none",
                      borderBottom: b === "auto" ? "3px solid #0EA5E9" : "none",
                      borderLeft: i % 2 === 0 ? "3px solid #0EA5E9" : "none",
                      borderRight: i % 2 === 1 ? "3px solid #0EA5E9" : "none",
                    }} />
                  ))}
                </div>
                <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif", marginBottom: "16px" }}>
                  Aponte para o QR Code PIX
                </p>
                <button
                  onClick={stopCamera}
                  style={{
                    padding: "10px 24px", borderRadius: "10px",
                    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
                    color: "#EF4444", fontSize: "14px", fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Cancelar
                </button>
              </div>
            )}

            {scannedData && (
              <div className="page-enter" style={{ textAlign: "center" }}>
                <div style={{
                  width: "72px", height: "72px", borderRadius: "50%",
                  background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px",
                  boxShadow: "0 0 30px rgba(16,185,129,0.3)",
                }}>
                  <CheckCircle2 size={36} color="#10B981" />
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC", marginBottom: "8px" }}>
                  QR Code lido!
                </h3>
                <p style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif", marginBottom: "20px" }}>
                  Dados do pagamento identificados
                </p>
                <div style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "14px", padding: "16px", marginBottom: "20px", textAlign: "left",
                }}>
                  <p style={{ color: "#64748B", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "6px" }}>DADOS DO QR CODE</p>
                  <p style={{ color: "#94A3B8", fontSize: "12px", fontFamily: "'Inter', sans-serif", wordBreak: "break-all", lineHeight: 1.5 }}>
                    {scannedData.slice(0, 80)}...
                  </p>
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    onClick={() => { setScannedData(null); }}
                    style={{
                      flex: 1, padding: "14px", borderRadius: "12px",
                      background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "#94A3B8", fontSize: "14px", fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Escanear outro
                  </button>
                  <button
                    className="btn-primary-gradient"
                    onClick={handleUseScanned}
                    style={{
                      flex: 1, padding: "14px", borderRadius: "12px",
                      fontSize: "14px", fontWeight: 600, fontFamily: "'Inter', sans-serif",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                    }}
                  >
                    <Zap size={16} /> Pagar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {mode === "generate" && (
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif", marginBottom: "16px" }}>
              Use a aba "Receber" para gerar seu QR Code com valor
            </p>
            <button
              className="btn-primary-gradient"
              onClick={() => setCurrentPage("pix-receive" as any)}
              style={{
                padding: "14px 32px", borderRadius: "12px",
                fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif",
                display: "inline-flex", alignItems: "center", gap: "8px",
              }}
            >
              <QrCode size={18} /> Gerar QR Code PIX
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scanLine {
          0% { top: 10%; }
          50% { top: 85%; }
          100% { top: 10%; }
        }
      `}</style>
    </div>
  );
}

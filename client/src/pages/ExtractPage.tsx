/**
 * ExtractPage — Zait Pay
 * Design: Deep Navy Premium — extrato com filtros e paginação
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, Search, Filter } from "lucide-react";

type Filter = "all" | "credit" | "debit";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function formatDateTime(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) +
    " · " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function groupByDate(transactions: any[]) {
  const groups: Record<string, any[]> = {};
  transactions.forEach(tx => {
    const d = new Date(tx.date);
    const key = d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  });
  return groups;
}

export default function ExtractPage() {
  const { transactions, setCurrentPage } = useApp();
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = transactions.filter(tx => {
    if (filter !== "all" && tx.type !== filter) return false;
    if (search && !tx.description.toLowerCase().includes(search.toLowerCase()) &&
        !(tx.counterpart || "").toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const grouped = groupByDate(paginated);

  const totalCredit = filtered.filter(t => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const totalDebit = filtered.filter(t => t.type === "debit").reduce((s, t) => s + t.amount, 0);

  return (
    <div className="page-enter" style={{
      minHeight: "100dvh", paddingBottom: "90px",
      background: "linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)",
    }}>
      {/* Header */}
      <div style={{ padding: "52px 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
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
            Extrato
          </h1>
        </div>

        {/* Summary cards */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
          <div style={{
            flex: 1, padding: "14px", borderRadius: "14px",
            background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)",
          }}>
            <p style={{ color: "#64748B", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "4px" }}>Entradas</p>
            <p className="number-display" style={{ fontSize: "16px", color: "#10B981" }}>+{formatCurrency(totalCredit)}</p>
          </div>
          <div style={{
            flex: 1, padding: "14px", borderRadius: "14px",
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
          }}>
            <p style={{ color: "#64748B", fontSize: "11px", fontFamily: "'Inter', sans-serif", marginBottom: "4px" }}>Saídas</p>
            <p className="number-display" style={{ fontSize: "16px", color: "#EF4444" }}>-{formatCurrency(totalDebit)}</p>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: "12px" }}>
          <Search size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
          <input
            className="zait-input"
            style={{ paddingLeft: "42px" }}
            type="text"
            placeholder="Buscar transações..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "8px" }}>
          {[
            { id: "all", label: "Todas" },
            { id: "credit", label: "Entradas" },
            { id: "debit", label: "Saídas" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => { setFilter(f.id as Filter); setPage(1); }}
              style={{
                padding: "8px 16px", borderRadius: "20px",
                background: filter === f.id ? "rgba(26,86,219,0.2)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${filter === f.id ? "rgba(26,86,219,0.4)" : "rgba(255,255,255,0.1)"}`,
                color: filter === f.id ? "#0EA5E9" : "#64748B",
                fontSize: "13px", fontFamily: "'Inter', sans-serif", fontWeight: filter === f.id ? 600 : 400,
                transition: "all 150ms ease-out",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions list */}
      <div style={{ padding: "0 20px" }}>
        {Object.keys(grouped).length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <p style={{ color: "#475569", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
              Nenhuma transação encontrada
            </p>
          </div>
        ) : (
          Object.entries(grouped).map(([date, txs]) => (
            <div key={date} style={{ marginBottom: "20px" }}>
              <p style={{
                color: "#475569", fontSize: "12px", fontFamily: "'Inter', sans-serif",
                fontWeight: 500, marginBottom: "8px", letterSpacing: "0.03em",
                textTransform: "capitalize",
              }}>
                {date}
              </p>
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px", overflow: "hidden",
              }}>
                {txs.map((tx, idx) => (
                  <div key={tx.id}>
                    <div className="transaction-item" style={{ padding: "14px 16px" }}>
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
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ color: "#F8FAFC", fontSize: "14px", fontWeight: 500, fontFamily: "'Inter', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {tx.counterpart || tx.description}
                        </p>
                        <p style={{ color: "#64748B", fontSize: "12px", fontFamily: "'Inter', sans-serif" }}>
                          {tx.description} · {new Date(tx.date).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p className="number-display" style={{ fontSize: "14px", color: tx.type === "credit" ? "#10B981" : "#EF4444" }}>
                          {tx.type === "credit" ? "+" : "-"}{formatCurrency(tx.amount)}
                        </p>
                        <span style={{
                          fontSize: "11px", fontFamily: "'Inter', sans-serif",
                          color: tx.status === "completed" ? "#10B981" : "#F59E0B",
                          background: tx.status === "completed" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                          padding: "2px 6px", borderRadius: "4px",
                        }}>
                          {tx.status === "completed" ? "Concluído" : "Pendente"}
                        </span>
                      </div>
                    </div>
                    {idx < txs.length - 1 && (
                      <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", margin: "0 16px" }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px 0" }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: "8px 16px", borderRadius: "8px",
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: page === 1 ? "#334155" : "#94A3B8",
                fontSize: "13px", fontFamily: "'Inter', sans-serif",
              }}
            >
              Anterior
            </button>
            <span style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
              {page} / {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: "8px 16px", borderRadius: "8px",
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: page === totalPages ? "#334155" : "#94A3B8",
                fontSize: "13px", fontFamily: "'Inter', sans-serif",
              }}
            >
              Próxima
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

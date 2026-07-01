/**
 * AppContext — Zait Pay
 * Gerencia estado global: autenticação, saldo, transações, navegação
 * Design: Deep Navy Premium — dados financeiros centralizados
 * Integração: API Backend Real
 */
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { api, tokenManager } from "@/lib/api";

export type UserProfile = "cliente" | "gerente";

export interface User {
  id: string;
  name: string;
  cpf: string;
  email: string;
  profile: UserProfile;
  pixKey: string;
  avatar?: string;
}

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  description: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "failed";
  counterpart?: string;
}

interface AppState {
  user: User | null;
  balance: number;
  balanceVisible: boolean;
  transactions: Transaction[];
  isLoading: boolean;
  currentPage: "splash" | "login" | "home" | "pix-send" | "pix-receive" | "extract" | "qrcode" | "profile" | "notifications";
}

interface AppContextType extends AppState {
  login: (cpf: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleBalanceVisibility: () => void;
  setCurrentPage: (page: AppState["currentPage"]) => void;
  refreshBalance: () => Promise<void>;
  sendPix: (key: string, amount: number, description: string) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | null>(null);

// Mock data — fallback se API não estiver disponível
const MOCK_USER: User = {
  id: "usr_001",
  name: "Carlos Mendes",
  cpf: "123.456.789-00",
  email: "carlos@email.com",
  profile: "cliente",
  pixKey: "carlos@email.com",
};

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1", type: "credit", description: "PIX recebido", amount: 1500.00, date: "2025-07-01T10:30:00Z", status: "completed", counterpart: "Ana Lima" },
  { id: "t2", type: "debit", description: "PIX enviado", amount: 250.00, date: "2025-07-01T09:15:00Z", status: "completed", counterpart: "Mercado Central" },
  { id: "t3", type: "credit", description: "PIX recebido", amount: 800.00, date: "2025-06-30T18:45:00Z", status: "completed", counterpart: "João Silva" },
  { id: "t4", type: "debit", description: "PIX enviado", amount: 120.50, date: "2025-06-30T14:20:00Z", status: "completed", counterpart: "Netflix" },
  { id: "t5", type: "debit", description: "PIX enviado", amount: 45.90, date: "2025-06-29T20:10:00Z", status: "completed", counterpart: "iFood" },
  { id: "t6", type: "credit", description: "PIX recebido", amount: 2200.00, date: "2025-06-29T08:00:00Z", status: "completed", counterpart: "Salário" },
  { id: "t7", type: "debit", description: "PIX enviado", amount: 350.00, date: "2025-06-28T16:30:00Z", status: "completed", counterpart: "Aluguel" },
  { id: "t8", type: "credit", description: "PIX recebido", amount: 150.00, date: "2025-06-28T11:00:00Z", status: "completed", counterpart: "Maria Costa" },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    user: null,
    balance: 0,
    balanceVisible: true,
    transactions: [],
    isLoading: false,
    currentPage: "splash",
  });

  // Splash screen auto-transition + verificar autenticação
  useEffect(() => {
    const checkAuth = async () => {
      const token = tokenManager.getToken();
      if (token) {
        try {
          const response = await api.getMe();
          if (response.user) {
            // Carregar dados reais do usuário
            const user: User = {
              id: response.user.id,
              name: response.user.name,
              email: response.user.email,
              cpf: response.user.document || "",
              pixKey: response.user.email,
              profile: response.user.role === "MANAGER" ? "gerente" : "cliente",
            };

            // Carregar saldo
            let balance = 0;
            try {
              const balanceData = await api.getBalance();
              balance = balanceData.balance || balanceData.saldo_disponivel || 0;
            } catch (e) {
              console.warn("Erro ao carregar saldo:", e);
            }

            // Carregar transações
            let transactions: Transaction[] = [];
            try {
              const txData = await api.getStatement(50);
              transactions = (txData || []).map((tx: any) => ({
                id: tx.id,
                type: (tx.direction === "IN" ? "credit" : "debit") as "credit" | "debit",
                description: tx.description || (tx.direction === "IN" ? "PIX recebido" : "PIX enviado"),
                amount: (tx.amountCents || 0) / 100,
                date: tx.createdAt || new Date().toISOString(),
                status: (tx.status === "COMPLETED" ? "completed" : "pending") as "completed" | "pending" | "failed",
                counterpart: tx.metadata?.name || "",
              }));
            } catch (e) {
              console.warn("Erro ao carregar transações:", e);
            }

            setState(s => ({
              ...s,
              user,
              balance,
              transactions,
              currentPage: "home",
            }));
            return;
          }
        } catch (error) {
          console.warn("Auth check failed:", error);
          tokenManager.clearToken();
        }
      }

      // Se não tiver token, ir para login após splash
      const timer = setTimeout(() => {
        setState(s => ({ ...s, currentPage: "login" }));
      }, 2500);
      return () => clearTimeout(timer);
    };

    checkAuth();
  }, []);

  const login = useCallback(async (cpf: string, password: string): Promise<boolean> => {
    setState(s => ({ ...s, isLoading: true }));

    try {
      // A API espera email, então tentamos o CPF como email também
      const emailOrCpf = cpf.includes("@") ? cpf : cpf;

      const response = await api.login(emailOrCpf, password);

      if (response.user) {
        // Carregar dados adicionais
        let balance = 0;
        let transactions: Transaction[] = [];

        try {
          const balanceData = await api.getBalance();
          balance = balanceData.balance || balanceData.saldo_disponivel || 0;
        } catch (e) {
          console.warn("Erro ao carregar saldo:", e);
        }

        try {
          const txData = await api.getStatement(50);
          transactions = (txData || []).map((tx: any) => ({
            id: tx.id,
            type: (tx.direction === "IN" ? "credit" : "debit") as "credit" | "debit",
            description: tx.description || (tx.direction === "IN" ? "PIX recebido" : "PIX enviado"),
            amount: (tx.amountCents || 0) / 100,
            date: tx.createdAt || new Date().toISOString(),
            status: (tx.status === "COMPLETED" ? "completed" : "pending") as "completed" | "pending" | "failed",
            counterpart: tx.metadata?.name || "",
          }));
        } catch (e) {
          console.warn("Erro ao carregar transações:", e);
        }

        const user: User = {
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
          cpf: response.user.document || cpf,
          pixKey: response.user.email,
          profile: response.user.role === "MANAGER" ? "gerente" : "cliente",
        };

        setState(s => ({
          ...s,
          isLoading: false,
          user,
          balance,
          transactions,
          currentPage: "home",
        }));
        return true;
      }

      setState(s => ({ ...s, isLoading: false }));
      return false;
    } catch (error) {
      console.error("Login error:", error);
      setState(s => ({ ...s, isLoading: false }));
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    tokenManager.clearToken();
    setState(s => ({
      ...s,
      user: null,
      balance: 0,
      transactions: [],
      currentPage: "login",
    }));
  }, []);

  const toggleBalanceVisibility = useCallback(() => {
    setState(s => ({ ...s, balanceVisible: !s.balanceVisible }));
  }, []);

  const setCurrentPage = useCallback((page: AppState["currentPage"]) => {
    setState(s => ({ ...s, currentPage: page }));
  }, []);

  const refreshBalance = useCallback(async () => {
    setState(s => ({ ...s, isLoading: true }));

    try {
      const balanceData = await api.getBalance();
      const balance = balanceData.balance || balanceData.saldo_disponivel || 0;

      const txData = await api.getStatement(50);
      const transactions = (txData || []).map((tx: any) => ({
        id: tx.id,
        type: (tx.direction === "IN" ? "credit" : "debit") as "credit" | "debit",
        description: tx.description || (tx.direction === "IN" ? "PIX recebido" : "PIX enviado"),
        amount: (tx.amountCents || 0) / 100,
        date: tx.createdAt || new Date().toISOString(),
        status: (tx.status === "COMPLETED" ? "completed" : "pending") as "completed" | "pending" | "failed",
        counterpart: tx.metadata?.name || "",
      }));

      setState(s => ({
        ...s,
        isLoading: false,
        balance,
        transactions,
      }));
    } catch (error) {
      console.error("Refresh balance error:", error);
      setState(s => ({ ...s, isLoading: false }));
    }
  }, []);

  const sendPix = useCallback(async (key: string, amount: number, description: string): Promise<boolean> => {
    setState(s => ({ ...s, isLoading: true }));

    try {
      const response = await api.sendPix(key, amount, description);

      if (response.success) {
        const newTransaction: Transaction = {
          id: response.id,
          type: "debit",
          description: description || "PIX enviado",
          amount,
          date: new Date().toISOString(),
          status: response.status === "COMPLETED" ? "completed" : "pending",
          counterpart: key,
        };

        setState(s => ({
          ...s,
          isLoading: false,
          balance: response.saldo_novo !== undefined ? response.saldo_novo : s.balance - amount,
          transactions: [newTransaction, ...s.transactions],
        }));
        return true;
      }

      setState(s => ({ ...s, isLoading: false }));
      return false;
    } catch (error) {
      console.error("Send PIX error:", error);
      setState(s => ({ ...s, isLoading: false }));
      return false;
    }
  }, []);

  return (
    <AppContext.Provider value={{
      ...state,
      login,
      logout,
      toggleBalanceVisibility,
      setCurrentPage,
      refreshBalance,
      sendPix,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

/**
 * API Service — Zait Pay
 * Gerencia requisições para a API backend com autenticação JWT
 */

const API_BASE_URL = "https://api.zaitpay.com.br";

// Tipos de resposta
export interface LoginResponse {
  token: string;
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    document?: string;
    role: string;
    active: boolean;
  };
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  document?: string;
  role: string;
  active: boolean;
}

export interface Account {
  id: string;
  userId: string;
  core: string;
  balance: number;
  saldo_disponivel?: number;
  status: string;
  type: string;
  branchNumber?: string;
  accountNumber?: string;
  accountDigit?: string;
  metadata?: any;
}

export interface Transaction {
  id: string;
  accountId: string;
  direction: "IN" | "OUT";
  status: string;
  amountCents: number;
  description?: string;
  createdAt: string;
  metadata?: any;
}

export interface PixCharge {
  id: string;
  txid: string;
  brCode: string;
  copyPaste: string;
  qrCode: string;
  valor: number;
  status: string;
}

// Gerenciador de token
class TokenManager {
  private tokenKey = "zait_pay_token";

  setToken(token: string) {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.tokenKey, token);
    }
  }

  getToken(): string | null {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  clearToken() {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(this.tokenKey);
    }
  }

  hasToken(): boolean {
    return !!this.getToken();
  }
}

const tokenManager = new TokenManager();

// Classe API
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private getHeaders(includeAuth = true): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = tokenManager.getToken();
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const includeAuth = options.method !== "POST" || !endpoint.includes("/auth/");

    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getHeaders(includeAuth),
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `API Error: ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  // ===== AUTENTICAÇÃO =====
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await this.request<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (response.token || response.access_token) {
      tokenManager.setToken(response.token || response.access_token);
    }

    return response;
  }

  async logout() {
    tokenManager.clearToken();
  }

  async getMe(): Promise<{ user: UserData; accounts: Account[] }> {
    return this.request("/api/auth/me", { method: "GET" });
  }

  // ===== CONTAS =====
  async getAccounts(): Promise<Account[]> {
    const response = await this.request<Account[]>("/api/accounts", {
      method: "GET",
    });
    return Array.isArray(response) ? response : [];
  }

  async getBalance(): Promise<{ balance: number; saldo_disponivel: number }> {
    return this.request("/api/accounts/balance", { method: "GET" });
  }

  // ===== EXTRATO =====
  async getStatement(limit = 50): Promise<Transaction[]> {
    const response = await this.request<{
      entries?: Transaction[];
      transacoes?: Transaction[];
      data?: Transaction[];
    }>(`/api/accounts/statement?limit=${limit}`, {
      method: "GET",
    });

    // Tenta diferentes formatos de resposta
    return response.entries || response.transacoes || response.data || [];
  }

  // ===== PIX =====
  async createPixCharge(
    amount: number,
    description?: string
  ): Promise<PixCharge> {
    const response = await this.request<{
      data?: PixCharge;
      id?: string;
      txid?: string;
      brCode?: string;
      copyPaste?: string;
      qrCode?: string;
      valor?: number;
      status?: string;
    }>("/api/pix/receive", {
      method: "POST",
      body: JSON.stringify({
        valor: amount,
        amount,
        description,
      }),
    });

    // Normaliza resposta
    const data = response.data || response;
    return {
      id: data.id || "",
      txid: data.txid || "",
      brCode: data.brCode || "",
      copyPaste: data.copyPaste || "",
      qrCode: data.qrCode || "",
      valor: data.valor || amount,
      status: data.status || "PENDING",
    };
  }

  async sendPix(
    pixKey: string,
    amount: number,
    description?: string
  ): Promise<{
    success: boolean;
    id: string;
    status: string;
    saldo_novo?: number;
  }> {
    return this.request("/api/pix/send", {
      method: "POST",
      body: JSON.stringify({
        key: pixKey,
        chave: pixKey,
        pixKey,
        valor: amount,
        amount,
        description,
      }),
    });
  }

  async validatePixKey(key: string): Promise<{ valid: boolean; name?: string }> {
    return this.request("/api/pix/keys/validate", {
      method: "POST",
      body: JSON.stringify({ key }),
    });
  }

  async getPixKeys(): Promise<any[]> {
    return this.request("/api/pix/keys", { method: "GET" });
  }
}

// Exportar instância única
export const api = new ApiClient();
export { tokenManager };

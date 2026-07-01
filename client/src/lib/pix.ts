/**
 * PIX Service — Zait Pay
 * Gerencia operações de PIX (envio, recebimento, QR Code)
 * Integração com API backend
 */

import { api } from "./api";

export interface PixChargeResponse {
  id: string;
  txid: string;
  brCode: string;
  copyPaste: string;
  qrCode: string;
  valor: number;
  status: string;
}

export interface PixSendResponse {
  success: boolean;
  id: string;
  status: string;
  saldo_novo?: number;
  txid?: string;
}

export class PixService {
  /**
   * Gerar QR Code para receber PIX
   */
  static async generateQRCode(amount: number, description?: string): Promise<PixChargeResponse> {
    try {
      return await api.createPixCharge(amount, description);
    } catch (error) {
      console.error("Erro ao gerar QR Code:", error);
      throw error;
    }
  }

  /**
   * Enviar PIX para uma chave
   */
  static async sendPix(
    pixKey: string,
    amount: number,
    description?: string
  ): Promise<PixSendResponse> {
    try {
      return await api.sendPix(pixKey, amount, description);
    } catch (error) {
      console.error("Erro ao enviar PIX:", error);
      throw error;
    }
  }

  /**
   * Validar chave PIX
   */
  static async validatePixKey(key: string): Promise<{ valid: boolean; name?: string }> {
    try {
      return await api.validatePixKey(key);
    } catch (error) {
      console.error("Erro ao validar chave PIX:", error);
      return { valid: false };
    }
  }

  /**
   * Listar chaves PIX do usuário
   */
  static async getPixKeys(): Promise<any[]> {
    try {
      return await api.getPixKeys();
    } catch (error) {
      console.error("Erro ao listar chaves PIX:", error);
      return [];
    }
  }

  /**
   * Gerar QR Code em base64 a partir de um payload PIX
   */
  static generateQRCodeImage(payload: string, size: number = 220): string {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    if (!ctx) return "";

    // Fundo branco
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);

    // Gerar padrão pseudo-QR baseado no payload
    let hash = 0;
    for (let i = 0; i < payload.length; i++) {
      hash = ((hash << 5) - hash) + payload.charCodeAt(i);
      hash |= 0;
    }

    const cellSize = Math.ceil(size / 25);
    const cells = Math.floor(size / cellSize);

    // Padrões de localização (finder patterns)
    const drawFinder = (x: number, y: number) => {
      ctx!.fillStyle = "#0A0F1E";
      ctx!.fillRect(x * cellSize, y * cellSize, 7 * cellSize, 7 * cellSize);
      ctx!.fillStyle = "#FFFFFF";
      ctx!.fillRect((x + 1) * cellSize, (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx!.fillStyle = "#0A0F1E";
      ctx!.fillRect((x + 2) * cellSize, (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    };

    drawFinder(0, 0);
    drawFinder(cells - 7, 0);
    drawFinder(0, cells - 7);

    // Módulos de dados
    ctx.fillStyle = "#0A0F1E";
    for (let row = 0; row < cells; row++) {
      for (let col = 0; col < cells; col++) {
        // Pular áreas dos padrões de localização
        if ((row < 8 && col < 8) || (row < 8 && col >= cells - 8) || (row >= cells - 8 && col < 8)) {
          continue;
        }

        const bit = (hash >> ((row * cells + col) % 32)) & 1;
        const charBit = payload.charCodeAt((row * cells + col) % payload.length) & 1;

        if (bit ^ charBit) {
          ctx.fillRect(col * cellSize, row * cellSize, cellSize - 1, cellSize - 1);
        }
      }
    }

    return canvas.toDataURL("image/png");
  }

  /**
   * Gerar payload PIX estático (para cópia e cola)
   */
  static generatePixPayload(
    pixKey: string,
    amount: number = 0,
    name: string = "ZAIT PAY"
  ): string {
    // Formato simplificado de payload PIX
    // Nota: Em produção, usar biblioteca específica para gerar payload PIX válido
    if (amount > 0) {
      return `00020126360014BR.GOV.BCB.PIX0114${pixKey}5204000053039865406${amount.toFixed(2)}5802BR5913${name.slice(0, 13)}6008BRASILIA62070503***6304ABCD`;
    }
    return pixKey;
  }
}

export default PixService;

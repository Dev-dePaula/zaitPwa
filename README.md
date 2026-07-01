# Zait Pay PWA

Progressive Web App da Zait Pay — funciona no celular como app nativo.

## Como rodar

```bash
npm install
npm start
```

## Como instalar no celular

### Android (Chrome)
1. Acesse a URL no Chrome
2. Toque nos 3 pontinhos → "Adicionar à tela inicial"

### iPhone (Safari)
1. Acesse a URL no Safari
2. Toque em "Compartilhar" → "Adicionar à Tela de Início"

## Como fazer build para produção

```bash
npm run build
```

Coloque a pasta `build/` no seu servidor (Vercel, Netlify, ou o mesmo servidor do backend).

## Funcionalidades

- ✅ Splash screen com logo e glow animado
- ✅ Login conectado à API
- ✅ Dashboard com saldo em tempo real
- ✅ Ocultar/exibir saldo
- ✅ Enviar PIX (passo a passo)
- ✅ Receber PIX com QR Code real
- ✅ Copiar e compartilhar código copia e cola
- ✅ Leitor de QR Code pela câmera
- ✅ Extrato com paginação
- ✅ Perfil com logout
- ✅ Barra de navegação inferior
- ✅ Instalável como app (PWA)
- ✅ Cores por perfil: Cliente (azul) / Gerente (vermelho)

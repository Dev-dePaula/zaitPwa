# Zait Pay — Design Ideas

## Três Abordagens

### 1. Neo-Banking Dark Glass
**Intro:** Interface escura com glassmorphism, gradientes profundos em azul/índigo e elementos translúcidos. Inspira confiança e modernidade como apps de banco digital premium (Nubank, Revolut).
**Probabilidade:** 0.07

### 2. Clean White Fintech
**Intro:** Fundo branco imaculado com acentos em azul-royal e verde-esmeralda para confirmações. Tipografia pesada e cards com sombras suaves. Estilo corporativo-moderno.
**Probabilidade:** 0.02

### 3. Deep Navy Premium ← ESCOLHIDO
**Intro:** Fundo em azul-marinho profundo com gradientes de azul-elétrico para ciano. Cards com bordas luminosas sutis, tipografia display bold. Transmite solidez financeira com sofisticação digital.
**Probabilidade:** 0.09

---

## Abordagem Escolhida: Deep Navy Premium

### Design Movement
**Fintech Dark Premium** — inspirado em apps como Revolut, Wise e N26. Interface escura com acentos neon controlados, transmitindo segurança e modernidade.

### Core Principles
1. **Hierarquia visual clara** — saldo em destaque máximo, ações secundárias recuadas
2. **Profundidade através de camadas** — fundo escuro → cards semi-transparentes → elementos ativos brilhantes
3. **Feedback imediato** — cada toque tem resposta visual (scale, glow, ripple)
4. **Densidade informacional controlada** — dados financeiros organizados sem poluição visual

### Color Philosophy
- **Fundo base:** `#0A0F1E` (azul-marinho quase preto) — transmite seriedade e profundidade
- **Gradiente primário:** `#1A56DB` → `#0EA5E9` (azul-royal para ciano) — energia e confiança
- **Acento verde:** `#10B981` — confirmações, saldo positivo, sucesso
- **Acento vermelho:** `#EF4444` — débitos, erros, alertas
- **Texto primário:** `#F8FAFC` — máxima legibilidade
- **Texto secundário:** `#94A3B8` — informações de suporte

### Layout Paradigm
- **Mobile-first absoluto** — max-width 430px, centralizado em desktop
- **Bottom navigation** com 5 abas: Home, PIX, Extrato, QR, Perfil
- **Cards flutuantes** com backdrop-blur e borda luminosa sutil
- **Scroll vertical** dentro de cada tela, sem tabs horizontais

### Signature Elements
1. **Glow ring no saldo** — halo azul-ciano pulsante ao redor do valor principal
2. **Gradient cards** — cards com gradiente sutil de borda (border-image gradient)
3. **Frosted glass panels** — painéis com `backdrop-filter: blur(20px)` e fundo semi-transparente

### Interaction Philosophy
- Botões com `scale(0.96)` no press + transição 150ms ease-out
- Transições de página com slide horizontal (200ms)
- Skeleton loaders com shimmer animado
- Toast notifications com ícone colorido e animação de entrada

### Animation
- Entrada de tela: fade + translateY(8px) → 0 em 250ms
- Saldo: contador animado ao carregar
- Cards: stagger de 60ms entre itens da lista
- Botões: scale 0.96 no active, glow no hover

### Typography System
- **Display/Saldo:** `Space Grotesk` Bold 700 — números financeiros imponentes
- **UI/Corpo:** `Inter` 400/500/600 — legibilidade máxima em interfaces
- **Hierarquia:** 32px saldo → 18px títulos → 14px corpo → 12px labels

### Brand Essence
**Zait Pay** — carteira digital para quem não tem tempo a perder. Rápida, segura, sem complicação.
Personalidade: **Confiável · Ágil · Moderno**

### Brand Voice
- "Seu dinheiro, na velocidade que você precisa."
- "PIX enviado. Simples assim."
- Sem jargão bancário. Direto ao ponto.

### Wordmark & Logo
Símbolo: **Z estilizado** com raio diagonal — letra Z com um traço de velocidade/pagamento. Fundo gradiente azul-ciano, bordas arredondadas.

### Signature Brand Color
**Azul-elétrico `#1A56DB`** — inconfundível, confiante, digital.

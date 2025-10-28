# 🌟 NEONPULSE - Futuristic Data Control Interface

> **"Where Data Meets the Future"**

Uma dashboard de dados cyberpunk futurista inspirada em **Cyberpunk 2077**, **Ghost in the Shell** e **Blade Runner 2049**. Interface holográfica imersiva com animações cinematográficas e experiência visual ultra moderna.

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3+-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10+-FF0055?style=for-the-badge&logo=framer&logoColor=white)

## ✨ Características

### 🎨 Visual Design
- **Tema Cyberpunk** com paleta neon (azul, roxo, rosa, amarelo)
- **Glassmorphism** para interface translúcida
- **Efeitos de brilho** (glow) em bordas e textos
- **Background atmosférico** com partículas flutuantes
- **Animações cinematográficas** suaves e responsivas

### 🧩 Seções Disponíveis

#### 📊 Overview / Analytics
- **Overview Cards** com contagem animada (Usuários, Tráfego, Eficiência)
- **Gráficos dinâmicos** (Linha, Barra, Pizza) com Recharts
- **Painel de controle** interativo com ripple effects
- **Logs em tempo real** com atualização a cada 5s

#### 🖥️ Systems
- **Monitoramento de subsistemas** (AI Core, Energy Grid, Security Net, etc.)
- **Cards com mini gráficos** de integridade
- **Modal detalhado** ao clicar em cada sistema
- **Botão de restart** com animação de energia
- **Atualização automática** de dados a cada 5s

#### ⚙️ Control
- **Sliders animados** para controle de parâmetros:
  - Energy Flow
  - CPU Overclock
  - Cooling System
  - Shield Modulation
- **Barras de plasma** reativas ao valor
- **Botão "Stabilize System"** - retorna tudo para 70%
- **Feedback visual** em tempo real
- **Sistema de warnings** para parâmetros críticos

#### 📜 Logs
- **Terminal futurista** com scroll automático
- **Logs gerados automaticamente** a cada 3s
- **Código de cores** por tipo (info/warning/alert)
- **Botões funcionais**:
  - Clear Logs
  - Download Logs (.txt)
  - Pause/Resume
- **Estatísticas** de logs por tipo

#### ⚡ Power Core
- **Núcleo energético visual** com animações 3D/CSS
- **Esferas rotacionando** e camadas pulsantes
- **Anéis orbitais** com glow
- **Core clicável** com efeito pulse
- **Indicadores laterais**:
  - Core Temperature
  - Energy Output
  - Sync Rate
- **Botão "Overdrive Mode"** com animações intensas
- **Estados dinâmicos** (Stable/Overcharged/Rebooting/Overdrive)

#### 🎞️ Animações
- Entrada suave dos componentes (fade + slide)
- Hover magnético nos botões
- Pulse/glow contínuo em elementos chave
- Partículas de fundo em movimento
- Transições fluidas entre estados

## 🚀 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📦 Stack Tecnológica

- **⚛️ React 18+** - Framework principal
- **⚡ Vite** - Build tool ultra-rápida
- **🎨 TailwindCSS** - Estilização com tema customizado
- **🎞️ Framer Motion** - Animações e transições
- **📊 Recharts** - Gráficos interativos
- **🧠 Lucide React** - Ícones vetoriais modernos

## 🎯 Estrutura do Projeto

```
src/
├── components/
│   ├── Sidebar.jsx           # Navegação lateral com seções
│   ├── Header.jsx            # Cabeçalho com status
│   ├── OverviewCard.jsx      # Cards de estatísticas
│   ├── ChartCard.jsx         # Componentes de gráficos
│   ├── LogsPanel.jsx         # Painel de logs (dashboard)
│   ├── ControlPanel.jsx      # Painel de controle (dashboard)
│   ├── SystemsPanel.jsx      # Seção Systems completa
│   ├── ControlPanelPage.jsx  # Seção Control completa
│   ├── LogsPanelPage.jsx     # Seção Logs completa
│   ├── PowerCore.jsx         # Seção Power Core completa
│   └── Background.jsx        # Fundo atmosférico
├── pages/
│   └── Dashboard.jsx         # Gerenciador de navegação
├── data/
│   └── mockData.js           # Dados mock expandidos
├── styles/
│   └── globals.css           # Estilos globais + sliders
├── App.jsx
└── main.jsx
```

## 🎨 Paleta de Cores

```css
--cyber-dark: #0A0A0F      /* Fundo principal */
--cyber-blue: #00FFFF      /* Azul neon */
--cyber-purple: #8A2BE2    /* Roxo neon */
--cyber-pink: #FF00CC      /* Rosa neon */
--cyber-yellow: #FFD700    /* Amarelo cibernético */
--cyber-silver: #C0C0C0    /* Cinza metálico */
```

## 🎭 Fontes

- **Orbitron** - Títulos e elementos principais
- **Rajdhani** - Corpo de texto e interfaces

## 🌟 Features Principais

### 📈 Visualização de Dados
- Gráficos de linha para performance semanal
- Gráficos de barra para uso de recursos
- Gráficos de pizza para distribuição de energia
- Tooltips personalizados com tema neon

### ⚡ Interatividade
- Contadores animados nas estatísticas
- Logs atualizados automaticamente a cada 5s
- Botões de controle com feedback visual
- Efeitos de hover e click responsivos

### 🎨 Experiência Visual
- Partículas flutuantes no fundo
- Efeito de scanlines sutil
- Vignette para profundidade
- Flash ocasional de energia
- Glow pulsante em elementos ativos

## 📱 Responsividade

Interface totalmente responsiva:
- **Desktop**: Layout completo com sidebar expandida
- **Tablet**: Sidebar com ícones + grid adaptativo
- **Mobile**: Sidebar compacta + layout vertical

## 🎮 Controles Disponíveis

1. **Ativar Protocolo** - Ativa protocolo do sistema
2. **Scan Network** - Inicia varredura de rede
3. **Reiniciar Núcleo** - Reinicia núcleo central
4. **Liberar Energia** - Ativa modo boost de energia

## 🔮 Próximas Features (Opcional)

- [ ] Integração com Three.js para efeitos 3D
- [ ] Som ambiente synthwave
- [ ] Modo escuro/claro (variações de neon)
- [ ] Tela de loading animada
- [ ] Configurações customizáveis
- [ ] Exportação de dados
- [ ] Multi-idioma

## 📄 Licença

MIT License - Sinta-se livre para usar em seus projetos!

## 🎉 Créditos

Desenvolvido com 💙 inspirado no universo cyberpunk e nas obras:
- **Cyberpunk 2077** (CD Projekt Red)
- **Ghost in the Shell** (Masamune Shirow)
- **Blade Runner 2049** (Denis Villeneuve)

---

**NEONPULSE** - *Where Data Meets the Future* ⚡

<div align="center">

<img src="public/logo.svg" alt="FalaBaixo Logo" width="340" />

<p><strong>Seu fone não te avisa. Ele sim.</strong><br>
<em>Your headset won't warn you. This will.</em></p>

<p>
  <a href="https://github.com/jhonatacbarros/falabaixo/releases"><img src="https://img.shields.io/github/v/release/jhonatacbarros/falabaixo?color=22c55e&style=for-the-badge&logo=github" alt="Release" /></a>
  <a href="https://github.com/jhonatacbarros/falabaixo/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/jhonatacbarros/falabaixo/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white" alt="CI Status" /></a>
  <a href="https://v2.tauri.app"><img src="https://img.shields.io/badge/Tauri_2.0-Rust_%2B_React-FFC131?style=for-the-badge&logo=tauri&logoColor=black" alt="Tauri 2.0" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-Welcome-purple?style=for-the-badge" alt="PRs Welcome" /></a>
</p>

<p>
  <a href="#-instalação--download">Download</a> •
  <a href="#-recursos-principais">Recursos</a> •
  <a href="#-modelos-de-alerta-visual">Modelos Visuais</a> •
  <a href="#-desenvolvimento-local">Desenvolvimento</a> •
  <a href="CONTRIBUTING.md">Contribuir</a> •
  <a href="ARCHITECTURE.md">Arquitetura</a>
</p>

</div>

---

## 🎙️ O que é o FalaBaixo?

O **FalaBaixo** é um monitor de volume de voz inteligente para desktop, projetado para quem joga de fone fechado ou participa de chamadas no Discord e não percebe quando começa a falar alto ou gritar de madrugada.

Ele escuta o microfone em tempo real de forma **100% local**, analisa a energia acústica através de ponderação A (*A-weighting* RMS) e dispara um **alerta visual transparente na tela e/ou alerta sonoro** discreto assim que sua voz passa do ponto.

> 🔒 **Garantia de Privacidade:** O áudio existe na memória RAM por apenas milissegundos para cálculo matemático do volume. **Nenhum arquivo de áudio é gravado no disco** e nenhum dado sai do seu computador. Zero telemetria.

---

## ✨ Recursos Principais

- 🎛️ **Cockpit Interativo**: Controle em tempo real com medidor dinâmico de decibéis (`dB SPL` e `dBFS`), seletor de perfis em 1 clique e ajuste rápido de sensibilidade.
- 🎨 **8 Modelos de Alerta Visual**: Overlays desenhados sob medida para jogos competitivos, streamers ou trabalho.
- 🔊 **Biblioteca de Sons com Títulos Personalizados**: Sons sintetizados em Rust, o clássico "Fala Baixo!" do Trem Bala ou upload ilimitado dos seus próprios arquivos MP3/WAV/OGG com títulos personalizados.
- ⚡ **Tempo de Reação Configurável (0s a 10s)**: Modo imediato instantâneo ou espera tolerante para não apitar em risadas curtas ou tosses.
- 🛡️ **Gate de Voz em dB Ampliado (0 a 80+ dB)**: Filtra ruídos de fundo pesados como teclados mecânicos, ventiladores e coolers de PC.
- 🌙 **Agenda Inteligente de Madrugada**: Automatiza a troca de perfis (ex: ativa perfil *Madrugada* silencioso entre 23:00 e 07:00).
- ⌨️ **Atalhos Globais com Toast HUD**: Pause, retome ou dê soneca de 10 minutos sem sair do jogo em tela cheia.
- 🎨 **5 Temas Visuais**: Suporte nativo a *Dark*, *Light*, *OLED*, *Midnight* e *Sistema*.

---

## 🎭 8 Modelos de Alerta Visual

| Modelo | Identificador | Indicado Para | Estilo Visual |
|---|---|---|---|
| **Borda Pulsante** | `border_pulse` | Jogos competitivos (FPS / MOBA) | Moldura perimétrica pulsante com brilho neon |
| **Flash Suave** | `screen_flash` | Chamar atenção sem ofuscar | Iluminação difusa respeitando limite fotossensível (<3 Hz) |
| **Banner no Canto** | `corner_banner` | Streaming e chamadas | Badge discreto em estilo pill no canto superior |
| **Vinheta** | `vignette` | Imersão em jogos | Escurecimento radial nas bordas da tela |
| **Escurecer Tela** | `screen_dim` | Ambientes escuros | Dimmer suave com trava de segurança a 70% |
| **Tremor de Câmera** | `shake_frame` | Alerta dinâmico de alto impacto | Micro-vibração suave na viewport |
| **Texto Gigante** | `giant_text` | Correção postural imediata | Banner centralizado com "FALA BAIXO" ou texto customizado |
| **Pet Irritado** | `angry_pet` | Gamificação e bom humor | Mascote que muda de expressão conforme o volume da voz |

---

## 📦 Instalação & Download

Baixe a versão estável mais recente na página de **[Releases](https://github.com/jhonatacbarros/falabaixo/releases)**:

### 🪟 Windows (10 / 11)
- **Instalador Oficial (`.msi` / `.exe`)**: Baixe o instalador e execute com um clique.
- Se o Windows SmartScreen exibir o aviso azul, clique em **Mais informações → Executar assim mesmo**.

### 🍏 macOS (Apple Silicon & Intel)
- **Instalador `.dmg`**: Abra o `.dmg` e arraste para `Applications`.
- **Dica de Segurança do macOS**: Por ser um projeto open source sem certificado pago da Apple ($99/ano), se o Gatekeeper mostrar o aviso *"está danificado"* ou *"desenvolvedor não verificado"*, basta rodar no Terminal:
  ```bash
  xattr -cr /Applications/FalaBaixo.app
  ```
- Conceda a permissão de microfone em *Ajustes do Sistema → Privacidade e Segurança → Microfone*.

### 🐧 Linux
- Pacotes disponíveis em `.AppImage` e `.deb` (suporte a PipeWire, PulseAudio e X11/Wayland).

---

## 🛠️ Desenvolvimento Local

### Pré-requisitos
- [Node.js](https://nodejs.org) (v18+) e `npm`
- [Rust Toolchain](https://rustup.rs) (estável)
- No Linux: `libwebkit2gtk-4.1-dev`, `libasound2-dev`, `libpipewire-0.3-dev`

### Executando em Modo Desenvolvimento

```bash
# 1. Clone o repositório
git clone https://github.com/jhonatacbarros/falabaixo.git
cd falabaixo

# 2. Instale as dependências
npm install

# 3. Inicie o servidor e a janela Tauri (com Hot-Reload)
npm run tauri dev
```

### Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run tauri dev` | Inicia o backend Rust e o frontend React integrados com Hot-Reload |
| `npm test` | Executa a suíte de testes unitários do frontend com Vitest |
| `cargo test` (em `src-tauri/`) | Executa todos os testes de áudio DSP e detector em Rust |
| `npm run build` | Validação de tipos TypeScript e compilação de produção dos assets Vite |
| `./scripts/build.sh` | Script completo de validação, testes e empacotamento desktop |

---

## 🧠 Arquitetura do Sistema

O FalaBaixo é dividido em duas frentes modulares:

```
falabaixo/
├── src/                        # Frontend React 18 + Tailwind CSS + Framer Motion
│   ├── core/                   # Brand, Hooks, i18n, Layout, Libs matemáticas e Stores
│   ├── features/               # Domínios: Cockpit, Detecção, Alertas, Perfis, Agenda, Tutoriais
│   └── overlay/                # Sub-aplicação Webview do overlay transparente e modelos visuais
├── src-tauri/src/              # Backend Rust (Tauri 2.0)
│   ├── audio/                  # Stream de microfone CPAL, DSP com curva de ponderação A e RMS
│   ├── detector/               # Máquina de estados, histerese, gate em dB e calibração inteligente
│   ├── alerts/                 # Síntese procedural de áudio, decodificação MP3 e overlay nativo
│   ├── config/                 # Schemas Serde e persistência com merge atômico
│   └── platform/               # Integrações específicas de sistema (macOS Spaces / Windows)
└── .agents/skills/             # Skills para IA (criação guiada de alertas visuais e sonoros)
```

Para uma análise detalhada dos fluxos de dados, consulte o [ARCHITECTURE.md](ARCHITECTURE.md).

---

## 🤖 Skills para IA e Extensibilidade

O projeto conta com **Antigravity Custom Skills** prontas para auxiliar desenvolvedores e agentes:
- [`add-visual-model`](.agents/skills/add-visual-model/SKILL.md): Guia automatizado com templates para criar novos modelos visuais.
- [`add-sound-model`](.agents/skills/add-sound-model/SKILL.md): Instruções para adicionar novos sintetizadores de áudio em Rust.
- [`falabaixo-guide`](.agents/skills/falabaixo-guide/SKILL.md): Padrões de IPC e convenções do repositório.

---

## 🤝 Como Contribuir

Contribuições são a força vital do software livre!
1. Leia nosso guia de contribuição em [CONTRIBUTING.md](CONTRIBUTING.md).
2. Siga nosso [Código de Conduta](CODE_OF_CONDUCT.md).
3. Abra uma [Issue](https://github.com/jhonatacbarros/falabaixo/issues) para discutir novas ideias ou melhorias.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](LICENSE) para mais informações.

<div align="center">
  <sub>Feito com ❤️ para noites de jogatina tranquilas e fones bem aproveitados.</sub>
</div>

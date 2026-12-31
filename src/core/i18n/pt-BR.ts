export type TutorialCategory = "general" | "alerts" | "tuning" | "privacy" | "os";

export interface TutorialCard {
  title: string;
  body: string;
  category: TutorialCategory;
  /** Só definido em cards de categoria "os": restringe o card a um sistema. */
  os?: "macos" | "windows" | "linux";
  badge?: string;
  steps?: string[];
  tip?: string;
}

export interface Dictionary {
  appName: string;
  tagline: string;
  meter: {
    title: string;
    stateIdle: string;
    stateWarning: string;
    stateCritical: string;
    stateCooldown: string;
    statePaused: string;
    stateError: string;
    noiseFloor: string;
    bandSilent: string;
    bandWhisper: string;
    bandNormal: string;
    bandLoud: string;
    bandShouting: string;
  };
  status: {
    monitoring: string;
    paused: string;
    pause: string;
    resume: string;
  };
  nav: {
    now: string;
    detection: string;
    visual: string;
    sound: string;
    profiles: string;
    schedule: string;
    permissions: string;
    shortcuts: string;
    appearance: string;
    tutorials: string;
    about: string;
  };
  sections: {
    detectionTitle: string;
    detectionDesc: string;
    visualTitle: string;
    visualDesc: string;
    soundTitle: string;
    soundDesc: string;
    profilesTitle: string;
    profilesDesc: string;
    scheduleTitle: string;
    scheduleDesc: string;
    permissionsTitle: string;
    permissionsDesc: string;
    shortcutsTitle: string;
    shortcutsDesc: string;
    appearanceTitle: string;
    appearanceDesc: string;
    tutorialsTitle: string;
    tutorialsDesc: string;
    aboutTitle: string;
    aboutDesc: string;
  };
  detection: {
    reactionTimeTitle: string;
    reactionTimeDesc: string;
    immediate: string;
    immediateDesc: string;
    fast: string;
    fastDesc: string;
    balanced: string;
    balancedDesc: string;
    standard: string;
    standardDesc: string;
    tolerant: string;
    tolerantDesc: string;
    warnThresholdTitle: string;
    warnThresholdDesc: string;
    criticalThresholdTitle: string;
    criticalThresholdDesc: string;
    advancedTitle: string;
  };
  profiles: {
    active: string;
    activate: string;
  };
  schedule: {
    enabled: string;
    outsideSchedulePause: string;
    outsideScheduleKeep: string;
    addRule: string;
    days: string[];
  };
  shortcuts: {
    togglePause: string;
    snooze10min: string;
    panicStop: string;
  };
  about: {
    version: string;
    openLogs: string;
    resetConfig: string;
    exportConfig: string;
    privacyNote: string;
  };
  tutorialTabs: Record<TutorialCategory, string>;
  tutorials: TutorialCard[];
  permissions: {
    micTitle: string;
    micWhy: string;
    grant: string;
    openSettings: string;
    recheck: string;
    osNotesTitle: string;
    /** Passos de concessão manual, por sistema operacional. */
    steps: Record<"macos" | "windows" | "linux", string[]>;
    /** Particularidades da plataforma (overlay, fullscreen, etc.). */
    notes: Record<"macos" | "windows" | "linux", string[]>;
    notNeededTitle: string;
    notNeeded: string[];
  };
  visualModels: Record<string, string>;
  soundModels: Record<string, string>;
  themes: Record<string, string>;
  themesDesc: string;
}

export const ptBR: Dictionary = {
  appName: "FalaBaixo",
  tagline: "Seu fone não te avisa. Ele sim.",
  meter: {
    title: "Nível de voz",
    stateIdle: "Tranquilo",
    stateWarning: "Alto",
    stateCritical: "Gritando",
    stateCooldown: "Esfriando",
    statePaused: "Pausado",
    stateError: "Erro",
    noiseFloor: "Piso de ruído",
    bandSilent: "Silencioso",
    bandWhisper: "Sussurro",
    bandNormal: "Conversa normal",
    bandLoud: "Alto",
    bandShouting: "Gritando",
  },
  status: {
    monitoring: "Monitorando",
    paused: "Pausado",
    pause: "Pausar",
    resume: "Retomar",
  },
  nav: {
    now: "Agora",
    detection: "Detecção",
    visual: "Alertas Visuais",
    sound: "Alertas Sonoros",
    profiles: "Perfis",
    schedule: "Agenda",
    permissions: "Permissões",
    shortcuts: "Atalhos",
    appearance: "Aparência",
    tutorials: "Tutoriais e Ajuda",
    about: "Sobre",
  },
  sections: {
    detectionTitle: "Sensibilidade e Tempo de Reação",
    detectionDesc: "Configure os limiares de aviso e o tempo de reação necessário para disparar os alertas.",
    visualTitle: "Aviso Visual (Overlay)",
    visualDesc: "Escolha o modelo visual que aparece na tela sobre seus jogos e aplicativos quando você fala alto.",
    soundTitle: "Aviso Sonoro",
    soundDesc: "Ajuste o volume do alerta e selecione sons do sistema ou seus próprios arquivos de áudio.",
    profilesTitle: "Perfis de Sensibilidade",
    profilesDesc: "Alterne rapidamente entre perfis otimizados para Madrugada, Dia, Trabalho ou Jogos.",
    scheduleTitle: "Agenda e Horários",
    scheduleDesc: "Programe a troca automática de perfil ou pause o monitoramento em horários específicos.",
    permissionsTitle: "Permissão de Microfone",
    permissionsDesc: "Verifique o status de acesso ao microfone do seu sistema operacional.",
    shortcutsTitle: "Atalhos Globais de Teclado",
    shortcutsDesc: "Controle o FalaBaixo sem sair dos seus jogos ou aplicativos em tela cheia.",
    appearanceTitle: "Temas e Aparência",
    appearanceDesc: "Personalize o tema visual do aplicativo para combinar com seu setup.",
    tutorialsTitle: "Tutoriais, Dicas e Soluções",
    tutorialsDesc: "Guias passo a passo ilustrados para tirar o máximo proveito de cada recurso do FalaBaixo.",
    aboutTitle: "Sobre o FalaBaixo",
    aboutDesc: "Informações da versão, suporte e garantia de privacidade local.",
  },
  detection: {
    reactionTimeTitle: "Tempo de Reação (Espera)",
    reactionTimeDesc: "Define quantos segundos sua voz deve permanecer acima do limite antes de o app alertar.",
    immediate: "Imediato",
    immediateDesc: "Dispara no instante exato em que você passar do limite.",
    fast: "Rápido",
    fastDesc: "Aguarda 1 segundo de fala alta contínua.",
    balanced: "Equilibrado",
    balancedDesc: "Padrão recomendado: aguarda 2 segundos.",
    standard: "Padrão",
    standardDesc: "2 segundos de sustentação.",
    tolerant: "Tolerante",
    tolerantDesc: "Aguarda 3.5 segundos de fala contínua antes de alertar.",
    warnThresholdTitle: "Limiar de Aviso",
    warnThresholdDesc: "Nível em que o alerta discreto é iniciado.",
    criticalThresholdTitle: "Limiar Crítico",
    criticalThresholdDesc: "Nível para gritos e picos intensos de voz.",
    advancedTitle: "Ajustes Técnicos Avançados",
  },
  profiles: {
    active: "Perfil Ativo",
    activate: "Ativar perfil",
  },
  schedule: {
    enabled: "Ativar agenda automática",
    outsideSchedulePause: "Pausar monitoramento fora da agenda",
    outsideScheduleKeep: "Manter perfil ativo fora da agenda",
    addRule: "Adicionar faixa de horário",
    days: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
  },
  shortcuts: {
    togglePause: "Pausar / Retomar monitoramento",
    snooze10min: "Soneca de 10 minutos (silenciar temporariamente)",
    panicStop: "Parar alertas imediatamente (Pânico)",
  },
  about: {
    version: "Versão",
    openLogs: "Abrir pasta de logs",
    resetConfig: "Restaurar configuração padrão",
    exportConfig: "Exportar configuração",
    privacyNote:
      "O FalaBaixo nunca grava, nunca envia áudio para a rede e não tem telemetria por padrão.",
  },
  visualModels: {
    border_pulse: "Borda pulsante",
    screen_flash: "Flash de tela",
    corner_banner: "Faixa de canto",
    vignette: "Vinheta",
    screen_dim: "Escurecer tela",
    shake_frame: "Tremer",
    giant_text: "Texto gigante",
    angry_pet: "Mascote irritado",
  },
  soundModels: {
    soft_chime: "Sino suave",
    beep: "Bip",
    double_beep: "Bip duplo",
    siren: "Sirene",
    static_burst: "Estouro de ruído",
    voice_ptbr: "Voz (fala baixo)",
    voice_trem_bala: "Fala Baixo! (Trem Bala)",
    heartbeat: "Batida cardíaca",
    custom: "Arquivo customizado",
  },
  themes: {
    dark: "Escuro",
    light: "Claro",
    oled: "OLED",
    midnight: "Meia-noite",
    system: "Sistema",
  },
  themesDesc: "O tema afeta todas as cores da interface. O tema Sistema segue a preferência do seu sistema operacional.",
  tutorialTabs: {
    general: "Geral",
    alerts: "Alertas",
    tuning: "Ajuste Fino",
    privacy: "Privacidade",
    os: "Meu Sistema",
  },
  tutorials: [
    // --- GERAL ---
    {
      category: "general",
      badge: "Início Rápido",
      title: "Como o FalaBaixo funciona na prática",
      body: "O FalaBaixo monitora continuamente o volume captado pelo seu microfone em blocos de 10ms usando processamento de sinal em tempo real (RMS com curva ponderada A-Weighting). Quando você fala acima do limiar configurado pelo tempo de reação definido, um alerta visual discreto e um som são emitidos para você moderar o tom de voz antes de incomodar quem está dormindo por perto.",
      steps: [
        "1. Seu microfone capta a voz localmente (sem gravação).",
        "2. O algoritmo calcula o volume de 0 a 100 dBFS.",
        "3. Se passar do limiar pelo tempo de reação (ex: 2s), o alerta dispara.",
        "4. Ao baixar a voz, o alerta encerra automaticamente.",
      ],
      tip: "Você pode deixar o FalaBaixo minimizado na bandeja do sistema enquanto joga ou trabalha.",
    },
    {
      category: "general",
      badge: "Detecção",
      title: "Tempo de Reação (Espera) e Modo Imediato",
      body: "O Tempo de Reação define quanto tempo sua voz precisa ficar acima do limite antes de o app avisar. Isso evita que o alerta apite em risadas curtas, tosses, estalos de cadeira ou interjeições rápidas.",
      steps: [
        "⚡ 0s (Imediato): Dispara no primeiro milissegundo acima do limite. Perfeito para treino vocal e correção imediata.",
        "⏱️ 0.5s a 1.0s (Rápido): Muito ágil, ideal para chamadas de trabalho e reuniões.",
        "🎯 2.0s (Equilibrado / Padrão): Tolera pausas naturais e só avisa se você continuar falando alto.",
        "🛡️ 3.5s (Tolerante): Para jogos animados onde momentos de empolgação curta são permitidos.",
      ],
      tip: "Você pode ajustar o slider milissegundo a milissegundo na aba Detecção.",
    },
    {
      category: "general",
      badge: "Automação",
      title: "Como automatizar o Modo Madrugada",
      body: "Você não precisa lembrar de abrir o app toda noite. Na aba Agenda, você pode programar faixas de horário (exemplo: das 23:00 às 07:00 todos os dias) para ativar o perfil Madrugada automaticamente.",
      steps: [
        "1. Vá na aba Agenda e ative a opção 'Ativar agenda automática'.",
        "2. Defina o horário de início (ex: 23:00) e fim (ex: 07:00).",
        "3. Selecione os dias da semana desejados.",
        "4. Escolha o perfil 'Madrugada' para essa faixa de horário.",
      ],
      tip: "O agendamento funciona mesmo se passar da meia-noite (ex: 23:00 às 07:00 do dia seguinte).",
    },
    {
      category: "general",
      badge: "Produtividade",
      title: "Atalhos de teclado sem sair do jogo",
      body: "Você pode controlar o FalaBaixo diretamente pelo teclado durante uma partida em tela cheia usando os atalhos globais configuráveis.",
      steps: [
        "Pausar/Retomar: CommandOrControl+Shift+M (pausa ou retoma o monitoramento)",
        "Soneca 10 Minutos: CommandOrControl+Shift+S (silencia os alertas por 10 minutos)",
        "Parada de Pânico: CommandOrControl+Shift+Escape (encerra alertas imediatamente)",
      ],
      tip: "Quando você usa um atalho, uma notificação flutuante discreta (Toast HUD) confirma a ação sobre o jogo.",
    },

    // --- ALERTAS ---
    {
      category: "alerts",
      badge: "Visual",
      title: "Guia dos 8 Modelos de Aviso Visual",
      body: "O FalaBaixo possui 8 modelos visuais de overlay que funcionam sobre qualquer tela cheia ou aplicativo.",
      steps: [
        "1. Borda pulsante: Borda suave nos cantos da tela. Muito discreto, não atrapalha a mira em jogos.",
        "2. Flash de tela: Clarão suave e seguro com controle de taxa de piscamento (<3 Hz).",
        "3. Faixa de canto: Badge elegante no canto superior direito da tela.",
        "4. Vinheta: Efeito cinematográfico com bordas vermelhas escurecidas.",
        "5. Escurecer tela: Dim suave do monitor com limite de 70% de opacidade (nunca cega a visão).",
        "6. Tremer: Efeito de vibração da tela quando o volume fica alto.",
        "7. Texto gigante: Tipografia neon 'FALA BAIXO' no centro da tela.",
        "8. Mascote irritado: Um gatinho reativo no canto da tela que fica furioso conforme o volume sobe.",
      ],
      tip: "Para jogos competitivos como FPS/MOBA, recomendamos 'Borda pulsante' ou 'Faixa de canto'.",
    },
    {
      category: "alerts",
      badge: "Áudio",
      title: "Biblioteca de Sons Personalizados com Título",
      body: "Além dos bips e sinos procedurais do sistema, você pode criar sua própria biblioteca de sons personalizados adicionando múltiplos arquivos de áudio com títulos próprios.",
      steps: [
        "1. Vá na aba Alertas Sonoros.",
        "2. Clique em 'Adicionar Novo Som' e escolha um arquivo (MP3, WAV, OGG, FLAC, M4A).",
        "3. Dê um nome/título ao som (ex: 'Alerta de Susto', 'Voz da Esposa', 'Bip Especial').",
        "4. Clique em 'Salvar e Ativar Som'.",
        "5. Use os botões de Play para testar individualmente ou a lixeira para excluir.",
      ],
      tip: "Você pode manter vários sons salvos e alternar qual usar com apenas 1 clique.",
    },
    {
      category: "alerts",
      badge: "Resolução",
      title: "O alerta não aparece sobre meu jogo? Como resolver",
      body: "Jogos que usam o modo 'Tela Cheia Exclusiva' (Exclusive Fullscreen) do DirectX/OpenGL bloqueiam qualquer sobreposição do sistema operacional. Para que o alerta apareça sobre o jogo:",
      steps: [
        "1. Abra as configurações gráficas de vídeo do seu jogo.",
        "2. Mude o Modo de Exibição para 'Janela sem Bordas' (Borderless Windowed / Sem Moldura).",
        "3. No FalaBaixo, clique no botão 'Testar sobre o jogo' para confirmar.",
        "4. O botão dá 3 segundos para você alternar para o jogo antes de exibir o alerta.",
      ],
      tip: "O modo Janela sem Bordas tem a mesma qualidade gráfica e permite alternar entre janelas sem travar o jogo.",
    },
    {
      category: "alerts",
      badge: "Segurança",
      title: "Controle de Volume e Proteção Auditiva",
      body: "Como você usa fone de ouvido, o FalaBaixo inclui um limitador de segurança acústica (teto de -6 dBFS) para garantir que os bips e alertas nunca machuquem seus ouvidos, mesmo se o volume do sistema estiver alto.",
      steps: [
        "Use o slider de Volume do Alerta na aba Alertas Sonoros para ajustar a intensidade confortável.",
        "Clique no botão 'Testar Volume' para ouvir uma prévia antes de começar a jogar.",
        "Se quiser alertas 100% silenciosos (apenas visuais), basta zerar o volume ou clicar no ícone de mudo.",
      ],
      tip: "Se você estiver em live/streaming, pode configurar uma saída de áudio virtual para tocar o som só para você.",
    },

    // --- AJUSTE FINO & CALIBRAÇÃO ---
    {
      category: "tuning",
      badge: "Calibração",
      title: "Como fazer uma Calibração Perfeita em 10 segundos",
      body: "A calibração inteligente mede o silêncio do seu quarto e a potência real da sua voz para ajustar os limites ideais.",
      steps: [
        "1. Na aba Detecção, clique em 'Calibrar em 10 Segundos'.",
        "2. Etapa 1 (3 segundos de Silêncio): Fique em silêncio normal, com ventilador/PC ligados como de costume.",
        "3. Etapa 2 (3 segundos de Fala Normal): Fale uma frase no tom de conversa normal do seu dia a dia.",
        "4. Etapa 3 (3 segundos de Fala Alta): Fale com a voz mais projetada e animada que você usaria ao se exaltar.",
      ],
      tip: "Sempre recalibre se trocar de fone, microfone ou mudar a distância do microfone da sua boca.",
    },
    {
      category: "tuning",
      badge: "Filtro de Ruído",
      title: "Eliminando disparos falsos de Teclado Mecânico e Ruído",
      body: "Se o seu teclado mecânico, cliques de mouse ou cooler do computador estiverem fazendo o app disparar alertas falsos, ajuste o Gate de Voz e a Sensibilidade.",
      steps: [
        "1. Gate de Voz (voiceGateOffsetDb): Aumente para 12–16 dB. Isso força o som a ser significativamente mais alto que o barulho de fundo para contar como voz.",
        "2. Tempo de Reação: Aumente para 1.0s ou 2.0s. Sons de clique e digitação duram milissegundos e são ignorados automaticamente.",
        "3. Limiar de Aviso: Se o seu teclado atinge 45 no medidor, mantenha o Limiar de Aviso acima de 55.",
      ],
      tip: "Observe o medidor ao vivo na tela inicial enquanto digita para ver até onde o nível de digitação sobe.",
    },
    {
      category: "tuning",
      badge: "Histerese",
      title: "Histerese e Cooldown: Evitando Alertas Piscando",
      body: "Se o alerta fica ligando e desligando sem parar enquanto você fala, configure os parâmetros de estabilização:",
      steps: [
        "🔄 Histerese (hysteresis): Se o limiar é 60 e a histerese é 8, o alerta só desliga quando o volume cair para menos de 52 (60 - 8). Evita liga/desliga perto da borda.",
        "⏳ Cooldown (cooldownMs): Tempo mínimo em silêncio (ex: 3.0s) após o alerta encerrar antes que um novo bip possa tocar.",
        "⏱️ Ocupação Mínima (occupancyRatio): Permite que você respire entre palavras sem que a contagem de tempo seja reiniciada.",
      ],
      tip: "Os valores padrão (Histerese: 8, Cooldown: 3500ms, Ocupação: 35%) funcionam perfeitamente para 95% dos usuários.",
    },
    {
      category: "tuning",
      badge: "Microfonia",
      title: "Vazamento de Som do Fone (Crosstalk)",
      body: "Se seus amigos no Discord ou o som do jogo no fone de ouvido estiverem vazando para o microfone e acionando o alerta:",
      steps: [
        "1. Diminua ligeiramente o volume do seu fone ou afaste o microfone do alto-falante do headset.",
        "2. Se o seu microfone tiver controle de ganho físico (botão Gain), reduza-o um pouco e aproxime o mic da boca.",
        "3. Aumente o Gate de Voz em 3 dB na aba Detecção.",
      ],
      tip: "Microfones direcionais (Cardióides) reduzem muito o vazamento em comparação com omnidirecionais.",
    },

    // --- PRIVACIDADE ---
    {
      category: "privacy",
      badge: "100% Local",
      title: "Garantia de Privacidade: Como o áudio é processado",
      body: "O FalaBaixo foi construído do zero com o princípio de privacidade absoluta (Local-First):",
      steps: [
        "🔒 Processamento Exclusivo em Memória: O áudio existe apenas na RAM durante a janela de cálculo do volume (10 milissegundos) e é descartado imediatamente.",
        "🚫 Sem Gravação em Disco: Nenhum arquivo de áudio ou gravação de voz é criada.",
        "🌐 Sem Internet ou Nuvem: O app funciona totalmente offline, sem contas, sem telemetria e sem servidores externos.",
        "📋 Estatísticas Agregadas: As estatísticas registram apenas números (ex: '2 alertas disparados às 23:45'), nunca conteúdo falado.",
      ],
      tip: "Você pode inspecionar o código-fonte aberto do FalaBaixo para auditar a segurança.",
    },
    {
      category: "privacy",
      badge: "Configuração",
      title: "Backup e Exportação de Configurações",
      body: "Suas preferências, perfis e sons personalizados ficam salvos no seu computador. Você pode exportar uma cópia de segurança a qualquer momento.",
      steps: [
        "1. Vá na aba Sobre.",
        "2. Clique no botão 'Exportar Configuração'.",
        "3. Um arquivo JSON contendo todas as suas regras e perfis é gerado na pasta do app.",
        "4. Caso queira recomeçar do zero, clique em 'Restaurar Configuração Padrão'.",
      ],
      tip: "Ao desinstalar o app pelo sistema operacional, todos os dados locais podem ser removidos normalmente.",
    },

    // --- MEU SISTEMA ---
    {
      category: "os",
      os: "macos",
      badge: "macOS",
      title: "Permissão de Microfone e Segurança no macOS",
      body: "O macOS exige permissão explícita de segurança para aplicativos acessarem a entrada de áudio.",
      steps: [
        "1. Abra Ajustes do Sistema → Privacidade e Segurança → Microfone.",
        "2. Localize 'FalaBaixo' na lista e marque a chave para Ativado.",
        "3. Volte para a janela do FalaBaixo — o app detecta a liberação instantaneamente.",
      ],
      tip: "Se você havia negado a permissão anteriormente, o macOS só permite reativar manualmente pelos Ajustes do Sistema.",
    },
    {
      category: "os",
      os: "macos",
      badge: "macOS",
      title: "Comportamento de Janelas e Espaços (Spaces) no macOS",
      body: "O macOS organiza telas cheias em Espaços virtuais separados. A janela de overlay do FalaBaixo é configurada no nível mais alto do sistema (NSMainMenuWindowLevel / CanJoinAllSpaces) para sobrepor aplicativos em tela cheia.",
      steps: [
        "O overlay flutua sobre Safari, Discord, IDEs e jogos em tela cheia.",
        "Jogos com captura exclusiva de Metal/OpenGL devem usar o modo 'Janela sem Bordas'.",
        "Clique no botão 'Testar sobre o jogo' na aba Alertas Visuais para conferir.",
      ],
      tip: "O overlay possui click-through total: seus cliques e mira passam direto pela animação sem interferir no jogo.",
    },
    {
      category: "os",
      os: "windows",
      badge: "Windows",
      title: "Permissão de Microfone no Windows 10 e 11",
      body: "No Windows, é necessário garantir que tanto o acesso geral quanto o acesso a 'Aplicativos da área de trabalho' estejam habilitados.",
      steps: [
        "1. Abra Configurações do Windows → Privacidade e segurança → Microfone.",
        "2. Ative a chave 'Acesso ao microfone'.",
        "3. Role a página e ative 'Permitir que os aplicativos da área de trabalho acessem seu microfone'.",
      ],
      tip: "Verifique se o microfone correto está configurado como 'Dispositivo Padrão de Comunicação' no Painel de Som do Windows.",
    },
    {
      category: "os",
      os: "windows",
      badge: "Windows",
      title: "Compatibilidade com DirectX, Steam e Discord no Windows",
      body: "No Windows, o FalaBaixo convive harmoniosamente com outros aplicativos de jogos:",
      steps: [
        "Compatível com Overlays da Steam, GeForce Experience e Discord (cada um opera na sua camada).",
        "Para jogos DirectX 11/12 e Vulkan, selecione 'Borderless Windowed' nas configurações gráficas.",
        "O overlay do FalaBaixo não gera queda de FPS (utiliza aceleração por hardware leve via WebView2).",
      ],
      tip: "Use o atalho global Ctrl+Shift+M para silenciar o FalaBaixo em momentos de clutches.",
    },
    {
      category: "os",
      os: "linux",
      badge: "Linux",
      title: "Servidores de Áudio PipeWire e PulseAudio no Linux",
      body: "No Linux, o controle de acesso e roteamento de microfone é gerenciado pelo servidor de som (PipeWire ou PulseAudio).",
      steps: [
        "1. Abra o gerenciador de controle de volume (ex: pavucontrol).",
        "2. Vá na aba 'Gravação' (Recording) enquanto o FalaBaixo estiver aberto.",
        "3. Certifique-se de que o FalaBaixo está associado à fonte correta de microfone.",
      ],
      tip: "Em sessões X11 o overlay flutua nativamente sobre todas as janelas; no Wayland, garanta que seu compositor suporte janelas de camada.",
    },
  ],
  permissions: {
    micTitle: "Acesso ao microfone",
    micWhy:
      "Necessário para medir o volume da sua voz. O áudio nunca é gravado nem enviado para nenhum lugar.",
    grant: "Permitir microfone",
    openSettings: "Abrir ajustes do sistema",
    recheck: "Verificar novamente",
    osNotesTitle: "Particularidades deste sistema",
    steps: {
      macos: [
        "Abra Ajustes do Sistema → Privacidade e Segurança → Microfone",
        "Ative a chave ao lado de FalaBaixo",
        "Volte aqui — a permissão é detectada automaticamente",
      ],
      windows: [
        "Abra Configurações → Privacidade e segurança → Microfone",
        "Ative 'Acesso ao microfone' e 'Permitir que os aplicativos acessem seu microfone'",
        "Ative também 'Permitir que aplicativos da área de trabalho acessem seu microfone'",
      ],
      linux: [
        "Confirme que o serviço de áudio (PipeWire ou PulseAudio) está ativo",
        "Abra o pavucontrol e veja o FalaBaixo na aba Gravação",
        "Selecione a fonte de entrada correta para o app",
      ],
    },
    notes: {
      macos: [
        "Se você negou o microfone uma vez, o macOS não mostra o prompt de novo — só pelos Ajustes.",
        "A janela de aviso é marcada para aparecer em todos os Espaços, inclusive sobre apps em tela cheia.",
        "Jogos em captura exclusiva de tela podem cobrir o overlay; use janela sem bordas.",
      ],
      windows: [
        "Apps de desktop precisam da chave separada 'aplicativos da área de trabalho' além do acesso geral.",
        "DirectX em fullscreen exclusivo bloqueia qualquer overlay — troque para janela sem bordas.",
        "O overlay não conflita com os overlays da Steam ou do Discord.",
      ],
      linux: [
        "Não existe diálogo de permissão do sistema: quem controla o acesso é o servidor de áudio.",
        "No Wayland, ficar acima de janelas em tela cheia depende do compositor.",
        "Atalhos globais podem exigir configuração no ambiente de desktop.",
      ],
    },
    notNeededTitle: "O que o FalaBaixo NÃO precisa",
    notNeeded: [
      "Câmera",
      "Acesso à rede",
      "Arquivos pessoais",
      "Localização",
      "Gravação de tela",
    ],
  },
};

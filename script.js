// Variáveis de Estado
let dataNascimentoObj;
let timestampInicioStreak;
let dailyXPExtra = 0; // Armazena XP ganho via Daily Quest

// Elementos da DOM
const welcomeScreen = document.getElementById('welcome-screen');
const mainInterface = document.getElementById('main-interface');
const nameInput = document.getElementById('name-input');
const birthInput = document.getElementById('birth-input');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const playerNameDisplay = document.getElementById('player-name');

const jobDisplay = document.getElementById('job');
const tituloDisplay = document.getElementById('titulo');
const xpValueDisplay = document.getElementById('xp-value');
const xpBarFill = document.getElementById('xp-bar-fill');

const historyBtn = document.getElementById('history-btn');
const historyModal = document.getElementById('history-modal');
const closeHistoryBtn = document.getElementById('close-history');
const tabUnlocked = document.getElementById('tab-unlocked');
const tabLocked = document.getElementById('tab-locked');
const listUnlocked = document.getElementById('history-unlocked');
const listLocked = document.getElementById('history-locked');

// Novos Elementos (Daily e Share)
const dailyBtn = document.getElementById('daily-btn');
const dailyTimer = document.getElementById('daily-timer');
const shareBtn = document.getElementById('share-btn');

// Elementos de Áudio
const sfxLogin = document.getElementById('sfx-login');
const sfxClick = document.getElementById('sfx-click');
const sfxQuest = document.getElementById('sfx-quest');

// --- FUNÇÃO AUXILIAR DE ÁUDIO ---
function playSound(sound) {
    // Tenta tocar apenas se o arquivo existir (não quebra se não tiver som)
    try {
        sound.currentTime = 0;
        sound.volume = 0.5;
        sound.play().catch(e => console.log("Áudio bloqueado pelo navegador até interação."));
    } catch (e) { console.log(e); }
}

// --- LISTA DE TÍTULOS (13 ao 110) ---
const TITULOS = {
    // Fase: NPC / Iniciante (13-17)
    13: "E-RANK: Hello World",
    14: "E-RANK: Script Kiddie",
    15: "E-RANK: NPC de Vila",
    16: "E-RANK: Beta Tester",
    17: "E-RANK: Padawan",

    // Fase: O Perigo da Juventude (18-24)
    18: "D-RANK: Novice Survivor",
    19: "D-RANK: Estagiário de Magia",
    20: "D-RANK: O Invicto",      
    21: "C-RANK: O Iluminado",    
    22: "C-RANK: Guardião do Templo",
    23: "C-RANK: Monge em Treino",
    24: "C-RANK: Resistência Pura",

    // Fase: O Caminho da Magia (25-29)
    25: "B-RANK: Mestre da Pureza",
    26: "B-RANK: Cavaleiro Casto",
    27: "B-RANK: High Templar",
    28: "B-RANK: Firewall Humano",
    29: "B-RANK: Pre-Wizard",

    // Fase: A Lenda do Mago (30-39)
    30: "A-RANK: WIZARD (Class Change)", 
    31: "A-RANK: Mago do Fogo",
    32: "A-RANK: Mago do Gelo",
    33: "A-RANK: Mago Arcano",
    34: "A-RANK: Feiticeiro Supremo",
    35: "A-RANK: Grand Wizard",
    36: "A-RANK: Mestre das Runas",
    37: "A-RANK: Senior Dev (Backend)",
    38: "A-RANK: Tech Lead da Pureza",
    39: "A-RANK: Archmage Candidate",

    // Fase: Sábio (40-49)
    40: "S-RANK: SAGE (O Sábio)",
    41: "S-RANK: Eremita da Montanha",
    42: "S-RANK: A Resposta do Universo", 
    43: "S-RANK: Druida Ancião",
    44: "S-RANK: Fullstack Monk",
    45: "S-RANK: Grão-Mestre",
    46: "S-RANK: Guardião Dimensional",
    47: "S-RANK: O Intocável",
    48: "S-RANK: Titã de Adamantium",
    49: "S-RANK: Profeta do Código",

    // Fase: Entidade Nacional (50-59)
    50: "NATIONAL LEVEL: Entidade de Luz", 
    51: "NATIONAL LEVEL: Gandalf",
    52: "NATIONAL LEVEL: Yoda",
    53: "NATIONAL LEVEL: Dumbledore",
    54: "NATIONAL LEVEL: Mestre dos Magos",
    55: "NATIONAL LEVEL: Entidade de Luz",
    56: "NATIONAL LEVEL: Oráculo",
    57: "NATIONAL LEVEL: Santo Vivo",
    58: "NATIONAL LEVEL: Papa da Pureza",
    59: "NATIONAL LEVEL: Semideus",

    // Fase: COBOL / Legacy (60-69)
    60: "MONARCH: Desenvolvedor COBOL",
    61: "MONARCH: Mainframe Humano",
    62: "MONARCH: O Arquitecto",
    63: "MONARCH: O Criador",
    64: "MONARCH: 64-Bit Integer",
    65: "MONARCH: Aposentado Invicto",
    66: "MONARCH: Lenda Urbana",
    67: "MONARCH: Mito Vivo",
    68: "MONARCH: Quase Nice",
    69: "MONARCH: NICE. (Impossible)", 

    // Fase: Transcedência (70-79)
    70: "DIVINE: Ser de Energia Pura",
    71: "DIVINE: Fantasma na Máquina",
    72: "DIVINE: Espírito Santo",
    73: "DIVINE: Avatar da Castidade",
    74: "DIVINE: Buda Tecnológico",
    75: "DIVINE: Diamante Eterno",
    76: "DIVINE: Cometa Halley",
    77: "DIVINE: Lucky Number",
    78: "DIVINE: O Esquecido",
    79: "DIVINE: O Último Guardião",

    // Fase: Ancião Cósmico (80-89)
    80: "COSMIC: Legacy Code",
    81: "COSMIC: Windows 95",
    82: "COSMIC: MS-DOS",
    83: "COSMIC: Assembly Puro",
    84: "COSMIC: Cartão Perfurado",
    85: "COSMIC: Válvula de Vácuo",
    86: "COSMIC: Poeira Estelar",
    87: "COSMIC: Nebulosa",
    88: "COSMIC: Infinito",
    89: "COSMIC: Além do Tempo",

    // Fase: Fim do Jogo (90-99)
    90: "ETERNAL: Múmia Virgem",
    91: "ETERNAL: Fóssil Intacto",
    92: "ETERNAL: Relíquia Sagrada",
    93: "ETERNAL: Peça de Museu",
    94: "ETERNAL: Patrimônio da UNESCO",
    95: "ETERNAL: Dinossauro",
    96: "ETERNAL: Big Bang",
    97: "ETERNAL: A Singularidade",
    98: "ETERNAL: 98% Loading...",
    99: "ETERNAL: Bug do Milênio",

    // Fase: O Impossível (100+)
    100: "ADMIN: DEUS DO SISTEMA",
    101: "ADMIN: Root User",
    102: "ADMIN: Sudo Su",
    103: "ADMIN: 404 Wife Not Found",
    104: "ADMIN: Stack Overflow",
    105: "ADMIN: Blue Screen of Death",
    106: "ADMIN: Null Pointer Exception",
    107: "ADMIN: Infinite Loop",
    108: "ADMIN: The End",
    109: "ADMIN: Game Over",
    110: "ADMIN: New Game+"
};

function getXPByRank(anos) {
    if (anos < 18) return 100;
    if (anos < 21) return 500;
    if (anos < 25) return 1500;
    if (anos < 30) return 5000;
    if (anos < 40) return 20000;
    if (anos < 50) return 100000;
    if (anos < 60) return 500000;
    return 1000000;
}

// --- 1. Inicialização ---
function init() {
    const savedBirth = localStorage.getItem('virgin_birth_date');
    const savedStart = localStorage.getItem('virgin_start_date');
    const savedName = localStorage.getItem('virgin_player_name');
    const savedXP = localStorage.getItem('virgin_daily_xp'); // Carrega XP extra acumulado

    if (savedXP) dailyXPExtra = parseInt(savedXP);

    if (savedBirth && savedStart) {
        dataNascimentoObj = new Date(parseInt(savedBirth));
        timestampInicioStreak = parseInt(savedStart);
        playerNameDisplay.innerText = savedName ? savedName.toUpperCase() : "PLAYER";
        
        showInterface();
        loopContador();
        checkDailyQuest(); // Verifica se o botão diário está ativo
    } else {
        showWelcome();
    }
}

// --- 2. Controle de Telas e Áudio ---
function showWelcome() {
    welcomeScreen.style.display = 'flex';
    mainInterface.style.display = 'none';
}

function showInterface() {
    welcomeScreen.style.display = 'none';
    mainInterface.style.display = 'flex';
    // Tenta tocar som de login ao entrar
    setTimeout(() => playSound(sfxLogin), 500); 
}

// --- 3. Botões Principais ---
startBtn.addEventListener('click', () => {
    playSound(sfxClick);
    const nameVal = nameInput.value.trim();
    const dateVal = birthInput.value;
    
    if (!nameVal || !dateVal) { alert("[SYSTEM ERROR]\nCampos vazios."); return; }

    const birthTime = new Date(dateVal).getTime();
    if (birthTime > new Date().getTime()) { alert("Data inválida."); return; }

    localStorage.setItem('virgin_player_name', nameVal);
    localStorage.setItem('virgin_birth_date', birthTime);
    localStorage.setItem('virgin_start_date', birthTime); 
    localStorage.setItem('virgin_daily_xp', 0);

    alert(`[SYSTEM NOTIFICATION]\nBem-vindo, ${nameVal.toUpperCase()}.`);
    location.reload();
});

resetBtn.addEventListener('click', () => {
    playSound(sfxClick);
    if (confirm("[SYSTEM WARNING]\nResetar streak e perder XP acumulado?")) {
        localStorage.setItem('virgin_start_date', new Date().getTime());
        localStorage.setItem('virgin_daily_xp', 0); // Reseta XP extra também
        alert("Status resetado.");
        location.reload();
    }
});

// --- 4. Daily Quest Logic ---
dailyBtn.addEventListener('click', () => {
    // Só funciona se não tiver a classe 'cooldown'
    if (dailyBtn.classList.contains('cooldown')) return;

    playSound(sfxQuest); // Som de quest completada
    
    // Adiciona XP
    dailyXPExtra += 50; 
    localStorage.setItem('virgin_daily_xp', dailyXPExtra);

    // Salva a data de hoje como última coleta
    localStorage.setItem('virgin_last_daily', new Date().getTime());

    alert("[SYSTEM ALERT]\nDaily Quest Complete: +50 XP");
    checkDailyQuest(); // Atualiza o botão para ficar cinza
    atualizarDados(); // Atualiza a barra de XP imediatamente
});

function checkDailyQuest() {
    const lastDaily = localStorage.getItem('virgin_last_daily');
    const now = new Date().getTime();
    
    if (lastDaily) {
        const diff = now - parseInt(lastDaily);
        const hours = diff / (1000 * 60 * 60);

        if (hours < 24) {
            // Em Cooldown
            dailyBtn.classList.add('cooldown');
            const remainingHours = Math.floor(24 - hours);
            dailyTimer.innerText = `(${remainingHours}h LEFT)`;
            return;
        }
    }

    // Disponível
    dailyBtn.classList.remove('cooldown');
    dailyTimer.innerText = "(READY)";
}

// --- 5. Share Logic (Print) ---
shareBtn.addEventListener('click', () => {
    playSound(sfxClick);
    
    // Seleciona a área do status (sem os botões de baixo)
    const elementToCapture = document.querySelector('.status-panel');

    html2canvas(elementToCapture, {
        backgroundColor: '#050b14', // Garante fundo escuro
        scale: 2 // Alta qualidade
    }).then(canvas => {
        // Cria um link falso para download
        const link = document.createElement('a');
        link.download = `VirginPlusPlus_Status.png`;
        link.href = canvas.toDataURL();
        link.click();
    });
});

// --- 6. Histórico ---
historyBtn.addEventListener('click', () => { playSound(sfxClick); historyModal.style.display = 'flex'; renderHistory(true); });
closeHistoryBtn.addEventListener('click', () => { playSound(sfxClick); historyModal.style.display = 'none'; });

tabUnlocked.addEventListener('click', () => {
    playSound(sfxClick);
    tabUnlocked.classList.add('active'); tabLocked.classList.remove('active');
    listUnlocked.style.display = 'block'; listLocked.style.display = 'none';
});

tabLocked.addEventListener('click', () => {
    playSound(sfxClick);
    tabLocked.classList.add('active'); tabUnlocked.classList.remove('active');
    listLocked.style.display = 'block'; listUnlocked.style.display = 'none';
});

function renderHistory() {
    listUnlocked.innerHTML = ""; listLocked.innerHTML = "";
    
    const diffStreak = new Date().getTime() - timestampInicioStreak;
    const dias = Math.floor(diffStreak / (1000 * 60 * 60 * 24));
    const anosStreak = Math.floor(dias / 365.25);

    for (let i = 13; i <= anosStreak; i++) {
        if (TITULOS[i]) {
            const xpReward = getXPByRank(i);
            const item = document.createElement('div');
            item.className = 'history-item';
            if (i === anosStreak) item.classList.add('active'); 
            item.innerHTML = `<span class="history-lvl">LVL ${i}</span><span class="history-title">${TITULOS[i]}</span><span class="history-status" style="color:#00f2ff;">+${xpReward.toLocaleString()} XP</span>`;
            listUnlocked.prepend(item);
        }
    }

    for (let i = anosStreak + 1; i <= 110; i++) {
        if (TITULOS[i]) {
            const xpReward = getXPByRank(i);
            const item = document.createElement('div');
            item.className = 'history-item locked';
            item.innerHTML = `<span class="history-lvl">LVL ${i}</span><span class="history-title">${TITULOS[i]}</span><span class="history-status" style="color:#666;">🔒 ${xpReward.toLocaleString()} XP</span>`;
            listLocked.appendChild(item);
        }
    }
}

// --- 7. Loop Principal ---
function loopContador() {
    atualizarDados();
    setInterval(() => {
        atualizarDados();
        checkDailyQuest(); // Atualiza o timer do botão a cada segundo
    }, 1000);
}

function atualizarDados() {
    const agora = new Date().getTime();
    
    const diffIdade = agora - dataNascimentoObj.getTime();
    document.getElementById('nivel').innerText = Math.floor(diffIdade / 31557600000);

    const diffStreak = agora - timestampInicioStreak;
    const dias = Math.floor(diffStreak / (1000 * 60 * 60 * 24));
    const f = (n) => n.toString().padStart(2, '0');
    const horas = Math.floor((diffStreak % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diffStreak % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diffStreak % (1000 * 60)) / 1000);
    
    document.getElementById('countdown').innerText = `${dias}d ${f(horas)}h ${f(minutos)}m ${f(segundos)}s`;

    const anosStreak = Math.floor(dias / 365.25);
    
    let titulo = TITULOS[anosStreak] || (anosStreak < 13 ? "E-RANK: Criança Pura" : "GLITCH");
    tituloDisplay.innerText = titulo;

    let job = "CIVILIAN";
    if (anosStreak >= 18) job = "E-RANK HEALER";
    if (anosStreak >= 20) job = "NECROMANCER";
    if (anosStreak >= 30) job = "SHADOW MONARCH";
    if (anosStreak >= 60) job = "SYSTEM ADMIN";
    jobDisplay.innerText = job;

    let totalXP = dailyXPExtra; // Começa com o XP extra das quests
    for (let i = 13; i < anosStreak; i++) { totalXP += getXPByRank(i); }
    
    const msNoAnoAtual = diffStreak % 31557600000;
    const porcentagemAno = msNoAnoAtual / 31557600000;
    const xpDoNivelAtual = getXPByRank(anosStreak);
    const xpGanhoNesteAno = Math.floor(xpDoNivelAtual * porcentagemAno);
    
    totalXP += xpGanhoNesteAno;
    xpBarFill.style.width = `${porcentagemAno * 100}%`;
    xpValueDisplay.innerText = `${totalXP.toLocaleString()} XP`;
}

init();
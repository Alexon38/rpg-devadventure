/**
 * PROJETO: Code Quest - The Path to Production
 * INTEGRANTES: [Inserir Nomes Aqui]
 */

const prompt = require('prompt-sync')({ sigint: true });

// --- 1. FUNDAMENTOS: Configurações e Lore ---
const TITULO_JOGO = "=== OPERAÇÃO: DEPLOY FINAL ===";
const COOLDOWN_MAX = 3; 

const classes = {
    "1": { 
        tipo: "Front-end (Figma)", hp: 100, maxHp: 100, defesa: 20, ataque: 25,
        especiais: ["Auto Layout Mortal", "Prototipagem de Alta Fidelidade", "Componente Mestre"]
    },
    "2": { 
        tipo: "Back-end (VS Code)", hp: 120, maxHp: 120, defesa: 30, ataque: 20,
        especiais: ["Extensão Anti-Bug", "Refatoração Crítica", "Multi-Cursor de Dano"]
    },
    "3": { 
        tipo: "Engenheiro de Dados (Supabase)", hp: 150, maxHp: 150, defesa: 40, ataque: 15,
        especiais: ["Query em Tempo Real", "Autenticação Suprema", "Storage Gigante"]
    }
};

const listaInimigos = [
    { nome: "Ponto e Vírgula Esquecido", hp: 50, ataque: 15, xp: 40, msg: "Um erro simples, mas que travou todo o script!" },
    { nome: "Variável Não Definida", hp: 70, ataque: 20, xp: 60, msg: "Ela surgiu do nada e está consumindo o escopo!" },
    { nome: "Merge Conflict Sangrento", hp: 90, ataque: 25, xp: 80, msg: "Duas versões do código lutando pelo mesmo espaço!" },
    { nome: "Loop Infinito de Memória", hp: 110, ataque: 30, xp: 100, msg: "O servidor está superaquecendo! O loop não para!" },
    { nome: "Invasão de Banco de Dados", hp: 140, ataque: 35, xp: 150, msg: "Alerta de Segurança! Os dados estão sendo sequestrados!" },
    { nome: "O ERRO CRÍTICO FINAL (BOSS)", hp: 300, ataque: 55, xp: 0, msg: "O KERNEL PANIC! Se você não vencê-lo, a empresa quebra agora!" }
];

// --- 2. FUNÇÕES: Lógica de Combate ---
const calcularDano = (poder, bonus = 0) => Math.floor(Math.random() * poder) + 10 + bonus;

// --- 3. SISTEMA PRINCIPAL ---
function iniciarSaga() {
    console.clear();
    console.log(TITULO_JOGO);
    console.log("\n[STORY]: O servidor de produção está em chamas. Você é a última esperança.");
    console.log("Sua missão: Eliminar os bugs e forçar o Deploy Final.\n");

    const nomeUser = prompt("Identifique-se, Desenvolvedor: ");
    console.log("\n[SISTEMA]: Escolha sua especialidade de combate:");
    console.log("1- Figma (Agilidade) | 2- VS Code (Equilíbrio) | 3- Supabase (Resistência)");
    let escolha = prompt("> ");

    let dados = classes[escolha];
    if (!dados) return console.log("[ERRO]: Conexão perdida. Especialidade inválida.");

    let jogador = { nome: nomeUser, nivel: 1, xp: 0, xpProx: 100, cooldown: 0, ...dados };

    console.log(`\n[LOG]: ${jogador.nome} entrou na branch principal como ${jogador.tipo}.`);

    // LOOP DE FASES (FOR)
    for (let i = 0; i < listaInimigos.length; i++) {
        let boss = { ...listaInimigos[i] };
        console.log(`\n-----------------------------------------------------------`);
        console.log(`[ALERTA]: ${boss.nome.toUpperCase()} detectado!`);
        console.log(`[DESCRIÇÃO]: ${boss.msg}`);
        console.log(`-----------------------------------------------------------`);

        // LOOP DE TURNOS (WHILE)
        while (jogador.hp > 0 && boss.hp > 0) {
            console.log(`\n>> ${jogador.nome} [HP: ${jogador.hp}/${jogador.maxHp}] | ${boss.nome} [HP: ${boss.hp}]`);
            console.log(`[STATUS]: Especial ${jogador.cooldown === 0 ? "DISPONÍVEL" : "em recarga (" + jogador.cooldown + "t)"}`);
            
            console.log("MENU: 1-Console.log (Ataque) | 2-Habilidade Tool (Especial) | 3-Otimizar (Defender)");
            let acao = prompt("Escolha sua linha de comando: ");
            let defendendo = false;

            // LÓGICA DE AÇÃO (SWITCH)
            switch (acao) {
                case "1":
                    let dano = calcularDano(jogador.ataque);
                    boss.hp -= dano;
                    console.log(`\n[ATAQUE]: Você disparou um Console.log certeiro! Causou ${dano} de dano.`);
                    if (jogador.cooldown > 0) jogador.cooldown--;
                    break;
                case "2":
                    if (jogador.cooldown > 0) {
                        console.log("\n[AVISO]: Sua ferramenta ainda está processando o último comando. Aguarde!");
                        continue; 
                    }
                    console.log("\n[TOOLS]: Selecione o comando avançado:");
                    jogador.especiais.forEach((e, idx) => console.log(`${idx + 1}- ${e}`));
                    let qual = prompt("> ");
                    
                    let danoEsp = calcularDano(jogador.ataque, 40);
                    boss.hp -= danoEsp;
                    jogador.cooldown = COOLDOWN_MAX;
                    console.log(`\n[ESPECIAL]: ${jogador.especiais[qual-1] || "Comando"} executado! Dano crítico de ${danoEsp}!`);
                    break;
                case "3":
                    defendendo = true;
                    console.log("\n[DEFESA]: Você está refatorando o código em tempo real. Dano reduzido em 50%!");
                    if (jogador.cooldown > 0) jogador.cooldown--;
                    break;
            }

            // TURNO DO INIMIGO (IF)
            if (boss.hp > 0) {
                let danoInimigo = Math.floor(Math.random() * boss.ataque);
                if (defendendo) danoInimigo -= (jogador.defesa / 2);
                danoInimigo = Math.max(5, Math.floor(danoInimigo));
                jogador.hp -= danoInimigo;
                console.log(`[DANO]: O ${boss.nome} enviou um Bug! Você perdeu ${danoInimigo} de HP.`);
            }
        }

        // PÓS-COMBATE E LEVEL UP
        if (jogador.hp <= 0) {
            console.log(`\n[FATAL ERROR]: O sistema crashou. ${jogador.nome} foi desconectado.`);
            console.log("GAME OVER.");
            return;
        }

        console.log(`\n[SUCESSO]: ${boss.nome} foi corrigido! +${boss.xp} XP adquirido.`);
        jogador.xp += boss.xp;

        if (jogador.xp >= jogador.xpProx && i < listaInimigos.length - 1) {
            jogador.nivel++;
            jogador.xp = 0;
            jogador.xpProx += 50;
            // Upgrade de Status
            jogador.maxHp += 5;
            jogador.hp = jogador.maxHp;
            jogador.ataque += 5;
            jogador.defesa += 5;
            console.log(`\n[LEVEL UP]: Você subiu para o Nível ${jogador.nivel}!`);
            console.log(`[STATUS]: Sua capacidade lógica aumentou (+5 em tudo) e o HP foi restaurado.`);
        }
    }

    console.log(`\n===========================================================`);
    console.log(`[DEPLOY CONCLUÍDO]: Parabéns, ${jogador.nome}!`);
    console.log(`O código está em produção e o servidor está estável.`);
    console.log(`Você é oficialmente um Desenvolvedor Sênior de Terminal!`);
    console.log(`===========================================================`);
}

iniciarSaga();

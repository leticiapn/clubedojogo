const achievements = [

    // =========================================================
    // CONQUISTAS ACUMULATIVAS - MÉRITO
    // ZERA TODA TEMPORADA
    // =========================================================

    {
        id: 1,
        category: "mérito",
        group: "ranking mensal",
        name: "Campeões da Temporada",
        description: "Ficar em primeiro no ranking mensal - 1 conquista",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 2,
        category: "mérito",
        group: "ranking mensal",
        name: "Cavalheiro da Temporada",
        description: "Ficar em primeiro no ranking mensal - 2 conquistas",
        rarity: "prata",
        cumulative: true,
        seasonal: true
    },

    {
        id: 3,
        category: "mérito",
        group: "ranking mensal",
        name: "Conde da Temporada",
        description: "Ficar em primeiro no ranking mensal - 3 conquistas",
        rarity: "ouro",
        cumulative: true,
        seasonal: true
    },

    {
        id: 4,
        category: "mérito",
        group: "ranking mensal",
        name: "Rei da Temporada",
        description: "Ficar em primeiro no ranking mensal - 4 conquistas",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // SEQUÊNCIA NO TOP 1
    // =========================================================

    {
        id: 5,
        category: "mérito",
        group: "top 1 consecutivo",
        name: "Só falo com quem tá em chamas",
        description: "Ficar 3 meses seguidos no top 1 do ranking",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 6,
        category: "mérito",
        group: "top 1 consecutivo",
        name: "Não te escuto, está muito alto aqui",
        description: "Ficar 6 meses seguidos no top 1 do ranking",
        rarity: "prata",
        cumulative: true,
        seasonal: true
    },

    {
        id: 7,
        category: "mérito",
        group: "top 1 consecutivo",
        name: "Vamos ligar o controle aí pessoal",
        description: "Ficar 9 meses seguidos no top 1 do ranking",
        rarity: "ouro",
        cumulative: true,
        seasonal: true
    },

    {
        id: 8,
        category: "mérito",
        group: "top 1 consecutivo",
        name: "Jogador patético",
        description: "Ficar 12 meses seguidos no top 1 do ranking",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // JOGOS DO CLUBE
    // =========================================================

    {
        id: 9,
        category: "mérito",
        group: "jogos do clube",
        name: "Primeiro Continue",
        description: "Termine seu primeiro jogo do clube",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 10,
        category: "mérito",
        group: "jogos do clube",
        name: "Embalado",
        description: "Termine seu segundo jogo do clube",
        rarity: "prata",
        cumulative: true,
        seasonal: true
    },

    {
        id: 11,
        category: "mérito",
        group: "jogos do clube",
        name: "Sem Pausas",
        description: "Termine seu terceiro jogo do clube",
        rarity: "ouro",
        cumulative: true,
        seasonal: true
    },

    {
        id: 12,
        category: "mérito",
        group: "jogos do clube",
        name: "Maratonista",
        description: "Termine seu quarto jogo do clube",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // JOGOS DE GÊNERO
    // =========================================================

    {
        id: 13,
        category: "mérito",
        group: "jogos de gênero",
        name: "Explorador de Gêneros I",
        description: "Termine seu primeiro jogo de gênero da temporada",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 14,
        category: "mérito",
        group: "jogos de gênero",
        name: "Explorador de Gêneros II",
        description: "Termine seu segundo jogo de gênero da temporada",
        rarity: "prata",
        cumulative: true,
        seasonal: true
    },

    {
        id: 15,
        category: "mérito",
        group: "jogos de gênero",
        name: "Explorador de Gêneros III",
        description: "Termine seu terceiro jogo de gênero da temporada",
        rarity: "ouro",
        cumulative: true,
        seasonal: true
    },

    {
        id: 16,
        category: "mérito",
        group: "jogos de gênero",
        name: "Explorador de Gêneros IV",
        description: "Termine seu quarto jogo de gênero da temporada",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // PLATINAS
    // =========================================================

    {
        id: 17,
        category: "mérito",
        group: "platinas",
        name: "Primeira Platina",
        description: "Platinar seu primeiro jogo do clube",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 18,
        category: "mérito",
        group: "platinas",
        name: "Caçador de Platina",
        description: "Platinar seu segundo jogo do clube",
        rarity: "prata",
        cumulative: true,
        seasonal: true
    },

    {
        id: 19,
        category: "mérito",
        group: "platinas",
        name: "Colecionador de Troféus",
        description: "Platinar seu terceiro jogo do clube",
        rarity: "ouro",
        cumulative: true,
        seasonal: true
    },

    {
        id: 20,
        category: "mérito",
        group: "platinas",
        name: "Lenda das Platinas",
        description: "Platinar seu quarto jogo do clube",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // RANKING DA TEMPORADA
    // =========================================================

    {
        id: 21,
        category: "mérito",
        group: "ranking da temporada",
        name: "Subzero",
        description: "Termine a temporada com ranking negativo",
        rarity: "bronze",
        cumulative: true,
        seasonal: true
    },

    {
        id: 22,
        category: "mérito",
        group: "ranking da temporada",
        name: "Boss Final",
        description: "Terminar a temporada no top 1 do ranking",
        rarity: "platina",
        cumulative: true,
        seasonal: true
    },


    // =========================================================
    // CONQUISTAS COMUNS - NÃO ACUMULATIVAS
    // =========================================================

    {
        id: 23,
        category: "comum",
        group: "não acumulativas",
        name: "Quem tem cu tem medo",
        description: "Foi o último a zerar um jogo de terror do mês",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 24,
        category: "comum",
        group: "não acumulativas",
        name: "Isso é indie?",
        description: "Escolher um jogo grande demais",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 25,
        category: "comum",
        group: "não acumulativas",
        name: "Cozy Mentiroso",
        description: "Escolher um jogo que deu sono em todo mundo",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 26,
        category: "comum",
        group: "não acumulativas",
        name: "Save Corrompido",
        description: "Perder o save no meio do jogo",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 27,
        category: "comum",
        group: "não acumulativas",
        name: "O jogo não abriu",
        description: "Ter a desculpa mais esfarrapada do mês",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 28,
        category: "comum",
        group: "não acumulativas",
        name: "Depois Eu Zero",
        description: "Ficar em último no ranking mensal",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 29,
        category: "comum",
        group: "não acumulativas",
        name: "Que dia que é hoje?",
        description: "Terminar o jogo no último dia do mês",
        rarity: "bronze",
        cumulative: false,
        seasonal: false
    },

    {
        id: 30,
        category: "comum",
        group: "não acumulativas",
        name: "Speedrunner",
        description: "Zerar o jogo em até 48h depois de começar o mês",
        rarity: "prata",
        cumulative: false,
        seasonal: false
    },

    {
        id: 31,
        category: "comum",
        group: "não acumulativas",
        name: "GOTY na minha cabeça",
        description: "Dar nota 5 para um jogo que todos odiaram",
        rarity: "prata",
        cumulative: false,
        seasonal: false
    },

    {
        id: 32,
        category: "comum",
        group: "não acumulativas",
        name: "Funcionário do Mês",
        description: "Terminar o jogo do clube no primeiro dia do mês",
        rarity: "ouro",
        cumulative: false,
        seasonal: false
    },

    {
        id: 33,
        category: "comum",
        group: "não acumulativas",
        name: "Os últimos serão os primeiros",
        description: "Começar a temporada em último, terminar em primeiro",
        rarity: "ouro",
        cumulative: false,
        seasonal: false
    },

    {
        id: 34,
        category: "comum",
        group: "não acumulativas",
        name: "Aniversário Gamer",
        description: "Termine um jogo no dia do seu aniversário",
        rarity: "platina",
        cumulative: false,
        seasonal: false
    },


    // =========================================================
    // CONQUISTAS TEMÁTICAS - JUNHO / FESTA JUNINA
    // =========================================================

    {
        id: 35,
        category: "temática",
        group: "junho - festa junina",
        name: "Olha a Chuva! É Mentira!",
        description: "Comece um jogo e abandone antes da metade",
        rarity: "bronze",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 36,
        category: "temática",
        group: "junho - festa junina",
        name: "Pescaria do Backlog",
        description: "Termine um jogo que foi escolhido aleatoriamente (mínimo 3 jogos no sorteio)",
        rarity: "bronze",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 37,
        category: "temática",
        group: "junho - festa junina",
        name: "Quadrilha Tática",
        description: "Termine um jogo de Estratégia",
        rarity: "prata",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 38,
        category: "temática",
        group: "junho - festa junina",
        name: "Milharal do Medo",
        description: "Termine um jogo de Terror",
        rarity: "prata",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 39,
        category: "temática",
        group: "junho - festa junina",
        name: "Arraiá de Tiros",
        description: "Termine um jogo de Shooter FPS",
        rarity: "prata",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 40,
        category: "temática",
        group: "junho - festa junina",
        name: "Correio Elegante",
        description: "Convença alguém a jogar sua indicação de jogo gênero",
        rarity: "ouro",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 41,
        category: "temática",
        group: "junho - festa junina",
        name: "Pamonha Parkour",
        description: "Termine um jogo de Plataforma",
        rarity: "ouro",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 42,
        category: "temática",
        group: "junho - festa junina",
        name: "São João Hardcore",
        description: "Termine um Soulslike",
        rarity: "ouro",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 43,
        category: "temática",
        group: "junho - festa junina",
        name: "Forró de Espadas",
        description: "Termine um RPG",
        rarity: "ouro",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 44,
        category: "temática",
        group: "junho - festa junina",
        name: "Mestre do Arraiá",
        description: "Complete o jogo do mês + jogo gênero",
        rarity: "ouro",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 45,
        category: "temática",
        group: "junho - festa junina",
        name: "Imperador da Festa Junina",
        description: "Complete 4 jogos durante o evento",
        rarity: "platina",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 46,
        category: "temática",
        group: "junho - festa junina",
        name: "Lenda da Fogueira",
        description: "Faça todas as conquistas temáticas",
        rarity: "platina",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    },

    {
        id: 47,
        category: "temática",
        group: "junho - festa junina",
        name: "Casamento na Roça",
        description: "Finalize um jogo em co-op com outro membro do clube",
        rarity: "platina",
        cumulative: false,
        seasonal: false,
        event: "festa junina"
    }

];


// =========================================================
// XP POR RARIDADE
// =========================================================

const achievementXP = {
    bronze: 50,
    prata: 120,
    ouro: 300,
    platina: 700
};


// =========================================================
// FUNÇÃO PARA OBTER O XP DE UMA CONQUISTA
// =========================================================

function getAchievementXP(achievement) {

    return achievementXP[achievement.rarity] || 0;

}
// =========================================================
// CALCULA O XP DE UM JOGO
// =========================================================

function calculateGameXP(
    gameId,
    month
) {

    const game =
        clubGames.find(
            game => game.id === gameId
        );


    if (!game) {
        return 0;
    }


    const monthlyRule =
        monthlyRules[month];


    // =====================================================
    // JOGO DO CLUBE
    // =====================================================

    if (
        monthlyRule &&
        game.id === monthlyRule.clubGameId
    ) {

        return 50;

    }


    // =====================================================
    // GÊNERO DO MÊS
    // =====================================================

    if (
        monthlyRule &&
        game.genre === monthlyRule.genre
    ) {

        return 30;

    }


    // =====================================================
    // JOGO PESSOAL
    // =====================================================

    const duration =
        Number(game.duration);


    if (duration <= 6) {

        return 10;

    }


    if (
        duration >= 7 &&
        duration <= 8
    ) {

        return 20;

    }


    if (
        duration >= 9 &&
        duration <= 12
    ) {

        return 30;

    }


    if (duration >= 13) {

        return 40;

    }


    return 0;

}


// =========================================================
// CALCULA O MÊS PELA DATA DE CONCLUSÃO
// =========================================================

function getGameMonth(
    completedAt
) {

    if (!completedAt) {
        return null;
    }


    const date =
        new Date(completedAt);


    if (isNaN(date.getTime())) {
        return null;
    }


    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");


    return `${year}-${month}`;

}


// =========================================================
// CALCULA O XP TOTAL DE JOGOS DO JOGADOR
// =========================================================

function calculatePlayerGamesXP(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return 0;
    }


    return playerGameData.completed.reduce(

        (totalXP, completedGame) => {

            // =================================================
            // DESCOBRE O MÊS PELA DATA DE CONCLUSÃO
            // =================================================

            const month =
                getGameMonth(
                    completedGame.completedAt
                );


            return totalXP +
                calculateGameXP(
                    completedGame.gameId,
                    month
                );

        },

        0

    );

}


// =========================================================
// CINDERELA
// =========================================================
// ID: 41
// Terminar 1 jogo entre 23h50 e 00h
// =========================================================

function hasCinderella(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            const hour =
                date.getHours();


            const minutes =
                date.getMinutes();


            return (
                (
                    hour === 23 &&
                    minutes >= 50
                ) ||
                (
                    hour === 0 &&
                    minutes === 0
                )
            );

        }
    );

}


// =========================================================
// A EDUCAÇÃO TRANSFORMA
// =========================================================
// ID: 42
// Terminar 1 jogo em 15/10
// =========================================================

function hasEducationTransforms(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 15 &&
                date.getMonth() + 1 === 10
            );

        }
    );

}


// =========================================================
// ANO NOVO, JOGO NOVO
// =========================================================
// ID: 43
// Terminar 1 jogo em 01/01
// =========================================================

function hasNewYearNewGame(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 1 &&
                date.getMonth() + 1 === 1
            );

        }
    );

}


// =========================================================
// BRINCADEIRA DE CRIANÇA
// =========================================================
// ID: 44
// Terminar 1 jogo em 12/10
// =========================================================

function hasChildhoodGame(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 12 &&
                date.getMonth() + 1 === 10
            );

        }
    );

}


// =========================================================
// CALCULA A DATA DA PÁSCOA
// =========================================================

function getEasterDate(
    year
) {

    const a =
        year % 19;

    const b =
        Math.floor(year / 100);

    const c =
        year % 100;

    const d =
        Math.floor(b / 4);

    const e =
        b % 4;

    const f =
        Math.floor((b + 8) / 25);

    const g =
        Math.floor((b - f + 1) / 3);

    const h =
        (
            19 * a +
            b -
            d -
            g +
            15
        ) % 30;

    const i =
        Math.floor(c / 4);

    const k =
        c % 4;

    const l =
        (
            32 +
            2 * e +
            2 * i -
            h -
            k
        ) % 7;

    const m =
        Math.floor(
            (
                a +
                11 * h +
                22 * l
            ) / 451
        );

    const month =
        Math.floor(
            (
                h +
                l -
                7 * m +
                114
            ) / 31
        );

    const day =
        (
            (
                h +
                l -
                7 * m +
                114
            ) % 31
        ) + 1;


    return {
        month,
        day
    };

}


// =========================================================
// COELHINHO DA PÁSCOA
// =========================================================
// ID: 45
// Terminar 1 jogo no dia da Páscoa
// =========================================================

function hasEasterGame(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            const easter =
                getEasterDate(
                    date.getFullYear()
                );


            return (
                date.getDate() === easter.day &&
                date.getMonth() + 1 === easter.month
            );

        }
    );

}


// =========================================================
// FOREVER ALONE
// =========================================================
// ID: 46
// Terminar 1 jogo em 12/06
// =========================================================

function hasForeverAlone(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 12 &&
                date.getMonth() + 1 === 6
            );

        }
    );

}


// =========================================================
// GOSTOSURAS OU TRAVESSURAS
// =========================================================
// ID: 47
// Terminar 1 jogo em 31/10
// =========================================================

function hasTrickOrTreat(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 31 &&
                date.getMonth() + 1 === 10
            );

        }
    );

}


// =========================================================
// PRESENTE DE NATAL
// =========================================================
// ID: 48
// Terminar 1 jogo em 25/12
// =========================================================

function hasChristmasGift(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    return playerGameData.completed.some(
        completedGame => {

            if (!completedGame.completedAt) {
                return false;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return false;
            }


            return (
                date.getDate() === 25 &&
                date.getMonth() + 1 === 12
            );

        }
    );

}


// =========================================================
// A HORA DO PESADELO
// =========================================================
// ID: 49
// Terminar 5 jogos entre 00h01 e 05h59
// =========================================================

function hasNightmareHour(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    let nightGames = 0;


    playerGameData.completed.forEach(
        completedGame => {

            if (!completedGame.completedAt) {
                return;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return;
            }


            const hour =
                date.getHours();


            const minutes =
                date.getMinutes();


            const totalMinutes =
                (hour * 60) + minutes;


            if (
                totalMinutes >= 1 &&
                totalMinutes <= 359
            ) {

                nightGames++;

            }

        }
    );


    return nightGames >= 5;

}


// =========================================================
// UM DIA DE FÚRIA
// =========================================================
// ID: 50
// Terminar 2 jogos no mesmo dia
// =========================================================

function hasOneDayOfFury(
    playerId
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    const gamesByDay = {};


    playerGameData.completed.forEach(
        completedGame => {

            if (!completedGame.completedAt) {
                return;
            }


            const date =
                new Date(
                    completedGame.completedAt
                );


            if (isNaN(date.getTime())) {
                return;
            }


            const year =
                date.getFullYear();


            const month =
                String(
                    date.getMonth() + 1
                ).padStart(2, "0");


            const day =
                String(
                    date.getDate()
                ).padStart(2, "0");


            const dateKey =
                `${year}-${month}-${day}`;


            if (!gamesByDay[dateKey]) {
                gamesByDay[dateKey] = 0;
            }


            gamesByDay[dateKey]++;

        }
    );


    return Object.values(
        gamesByDay
    ).some(
        count => count >= 2
    );

}


// =========================================================
// BADGE DE GÊNERO
// =========================================================
// Verifica se o jogador terminou a quantidade necessária
// de jogos de determinado gênero.
// =========================================================

function hasGenreBadge(
    playerId,
    genre,
    requiredGames
) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return false;
    }


    let genreGames = 0;


    playerGameData.completed.forEach(
        completedGame => {

            const game =
                clubGames.find(
                    game =>
                        game.id ===
                        completedGame.gameId
                );


            if (!game) {
                return;
            }


            if (
                game.genre === genre
            ) {

                genreGames++;

            }

        }
    );


    return genreGames >= requiredGames;

}

// =========================================================
// BADGE DE MÉRITO - JOGADOR
// =========================================================
// Verifica se o jogador atingiu o nível necessário
// e, quando exigido, se já possui prestígio.
// =========================================================

function hasPlayerBadge(
    playerId,
    requiredLevel,
    requiresPrestige
) {

    const totalXP =
        calculatePlayerTotalXP(playerId);


    const progress =
        calculateProgress(totalXP);


    if (
        progress.currentLevel < requiredLevel
    ) {

        return false;

    }


    if (
        requiresPrestige &&
        progress.prestige < 1
    ) {

        return false;

    }


    return true;

}

// =========================================================
// CALCULA BADGES DE MÉRITO - JOGADORES
// =========================================================
// IDs 51–58
// Verifica automaticamente as badges relacionadas ao
// nível e prestígio do jogador.
// =========================================================

function calculatePlayerMeritBadges(
    playerId
) {

    const unlockedBadges = [];


    badges
        .filter(
            badge =>
                badge.category === "mérito" &&
                badge.group === "jogadores"
        )
        .forEach(
            badge => {

                // =================================================
                // DESCOBRE O NÍVEL NECESSÁRIO
                // =================================================

                const levelMatch =
                    badge.description.match(
                        /Nível (\d+)/
                    );


                if (!levelMatch) {

                    return;

                }


                const requiredLevel =
                    Number(
                        levelMatch[1]
                    );


                // =================================================
                // VERIFICA A BADGE
                // =================================================

                if (
                    hasPlayerBadge(
                        playerId,
                        requiredLevel,
                        badge.prestige === true
                    )
                ) {

                    unlockedBadges.push(
                        badge.id
                    );

                }

            }
        );


    return unlockedBadges;

}

// =========================================================
// ATUALIZA AS BADGES DE MÉRITO - JOGADORES
// =========================================================
// Mantém as badges que já estavam desbloqueadas
// e adiciona as novas badges de jogadores.
// =========================================================

function updatePlayerMeritBadges(
    playerId
) {

    const playerAchievementData =
        playerAchievements[playerId];


    if (!playerAchievementData) {
        return [];
    }


    const currentBadges =
        playerAchievementData.unlocked || [];


    const meritBadges =
        calculatePlayerMeritBadges(
            playerId
        );


    meritBadges.forEach(
        badgeId => {

            if (
                !currentBadges.includes(
                    badgeId
                )
            ) {

                currentBadges.push(
                    badgeId
                );

            }

        }
    );


    return currentBadges;

}

// =========================================================
// CALCULA BADGES DE JOGOS
// =========================================================
// Inclui:
// - Badges de gênero: IDs 1–40
// - Badges de mérito de jogos: IDs 41–50
// =========================================================

function calculatePlayerGameBadges(
    playerId
) {

    const unlockedBadges = [];


    // =====================================================
    // BADGES DE GÊNERO
    // =====================================================

    badges
        .filter(
            badge =>
                badge.category === "gênero"
        )
        .forEach(
            badge => {

                let requiredGames = 0;


                // =================================================
                // DESCOBRE A QUANTIDADE NECESSÁRIA
                // =================================================

                if (
                    badge.rarity === "bronze"
                ) {

                    requiredGames = 4;

                }


                if (
                    badge.rarity === "prata"
                ) {

                    requiredGames = 8;

                }


                if (
                    badge.rarity === "ouro"
                ) {

                    requiredGames = 12;

                }


                if (
                    badge.rarity === "platina"
                ) {

                    requiredGames = 16;

                }


                // =================================================
                // VERIFICA A BADGE
                // =================================================

                if (
                    requiredGames > 0 &&
                    hasGenreBadge(
                        playerId,
                        badge.group,
                        requiredGames
                    )
                ) {

                    unlockedBadges.push(
                        badge.id
                    );

                }

            }
        );


    // =====================================================
    // CINDERELA - ID 41
    // =====================================================

    if (
        hasCinderella(playerId)
    ) {

        unlockedBadges.push(41);

    }


    // =====================================================
    // A EDUCAÇÃO TRANSFORMA - ID 42
    // =====================================================

    if (
        hasEducationTransforms(playerId)
    ) {

        unlockedBadges.push(42);

    }


    // =====================================================
    // ANO NOVO, JOGO NOVO - ID 43
    // =====================================================

    if (
        hasNewYearNewGame(playerId)
    ) {

        unlockedBadges.push(43);

    }


    // =====================================================
    // BRINCADEIRA DE CRIANÇA - ID 44
    // =====================================================

    if (
        hasChildhoodGame(playerId)
    ) {

        unlockedBadges.push(44);

    }


    // =====================================================
    // COELHINHO DA PÁSCOA - ID 45
    // =====================================================

    if (
        hasEasterGame(playerId)
    ) {

        unlockedBadges.push(45);

    }


    // =====================================================
    // FOREVER ALONE - ID 46
    // =====================================================

    if (
        hasForeverAlone(playerId)
    ) {

        unlockedBadges.push(46);

    }


    // =====================================================
    // GOSTOSURAS OU TRAVESSURAS - ID 47
    // =====================================================

    if (
        hasTrickOrTreat(playerId)
    ) {

        unlockedBadges.push(47);

    }


    // =====================================================
    // PRESENTE DE NATAL - ID 48
    // =====================================================

    if (
        hasChristmasGift(playerId)
    ) {

        unlockedBadges.push(48);

    }


    // =====================================================
    // A HORA DO PESADELO - ID 49
    // =====================================================

    if (
        hasNightmareHour(playerId)
    ) {

        unlockedBadges.push(49);

    }


    // =====================================================
    // UM DIA DE FÚRIA - ID 50
    // =====================================================

    if (
        hasOneDayOfFury(playerId)
    ) {

        unlockedBadges.push(50);

    }


    return unlockedBadges;

}


// =========================================================
// ATUALIZA AS BADGES DE JOGOS DO JOGADOR
// =========================================================
// Mantém as badges que já estavam desbloqueadas
// e adiciona as novas badges.
// =========================================================

function updatePlayerGameBadges(
    playerId
) {

    const playerAchievementData =
        playerAchievements[playerId];


    if (!playerAchievementData) {
        return [];
    }


    const currentBadges =
        playerAchievementData.unlocked || [];


    const gameBadges =
        calculatePlayerGameBadges(
            playerId
        );


    gameBadges.forEach(
        badgeId => {

            if (
                !currentBadges.includes(
                    badgeId
                )
            ) {

                currentBadges.push(
                    badgeId
                );

            }

        }
    );


    return currentBadges;

}


// =========================================================
// CALCULA O XP DAS BADGES DO JOGADOR
// =========================================================

function calculatePlayerBadgesXP(
    playerId
) {

    const playerAchievementData =
        playerAchievements[playerId];


    if (!playerAchievementData) {
        return 0;
    }


    const unlockedBadges =
        playerAchievementData.unlocked || [];


    return unlockedBadges.reduce(

        (totalXP, badgeId) => {

            const badge =
                badges.find(
                    badge => badge.id === badgeId
                );


            if (!badge) {
                return totalXP;
            }


            return totalXP +
                Number(
                    badge.xp || 0
                );

        },

        0

    );

}
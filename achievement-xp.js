// =========================================================
// CALCULA O XP DE UMA CONQUISTA
// =========================================================

function calculateAchievementXP(achievementId) {

    const achievement =
        achievements.find(
            achievement => achievement.id === achievementId
        );


    if (!achievement) {
        return 0;
    }


    return getAchievementXP(achievement);

}


// =========================================================
// CALCULA O XP TOTAL DE CONQUISTAS DO JOGADOR
// =========================================================

function calculatePlayerAchievementsXP(playerId) {

    const playerAchievementData =
        playerAchievements[playerId];


    if (!playerAchievementData) {
        return 0;
    }


    return playerAchievementData.unlocked.reduce(

        (totalXP, achievementId) => {

            return totalXP +
                calculateAchievementXP(
                    achievementId
                );

        },

        0

    );

}
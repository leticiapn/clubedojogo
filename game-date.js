// =========================================================
// DATA DO JOGO
// =========================================================

function getGameMonth(completedAt) {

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
// =========================================================
// MESES
// =========================================================

const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
];


// =========================================================
// DATA ATUAL
// =========================================================

const currentDate = new Date();

const currentMonth =
    months[currentDate.getMonth()];

const currentYear =
    currentDate.getFullYear();


document.getElementById("currentMonth").textContent =
    `${currentMonth} de ${currentYear}`;


// =========================================================
// JOGOS E GÊNEROS DOS MESES
// =========================================================

const monthlyGames = {

    "2026-08": {

        game: "As Dusk Falls",

        genre: "Simulação",

        cover: "assets/images/placeholder.jpg"

    },


    "2026-09": {

        game: "Nome do jogo",

        genre: "Nome do gênero",

        cover: "assets/images/placeholder.jpg"

    }

};


// =========================================================
// IDENTIFICA O MÊS ATUAL
// =========================================================

const currentMonthKey =
    `${currentYear}-${String(
        currentDate.getMonth() + 1
    ).padStart(2, "0")}`;


const currentGame =
    monthlyGames[currentMonthKey];


// =========================================================
// MOSTRA AS INFORMAÇÕES DO MÊS
// =========================================================

if (currentGame) {

    document.getElementById(
        "gameOfTheMonth"
    ).textContent =
        currentGame.game;


    document.getElementById(
        "genreOfTheMonth"
    ).textContent =
        currentGame.genre;


    document.getElementById(
        "gameCover"
    ).src =
        currentGame.cover;

}


// =========================================================
// REGISTRAR JOGO CONCLUÍDO
// =========================================================

const openRegisterGame =
    document.getElementById(
        "openRegisterGame"
    );


const closeRegisterGame =
    document.getElementById(
        "closeRegisterGame"
    );


const registerGameSection =
    document.getElementById(
        "registerGameSection"
    );


const registerPlayer =
    document.getElementById(
        "registerPlayer"
    );


const registerGame =
    document.getElementById(
        "registerGame"
    );


// =========================================================
// ABRE O FORMULÁRIO
// =========================================================

if (
    openRegisterGame &&
    registerGameSection
) {

    openRegisterGame.addEventListener(
        "click",
        () => {

            registerGameSection.style.display =
                "block";


            loadRegisterGames();


            registerGameSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

}


// =========================================================
// FECHA O FORMULÁRIO
// =========================================================

if (
    closeRegisterGame &&
    registerGameSection
) {

    closeRegisterGame.addEventListener(
        "click",
        () => {

            registerGameSection.style.display =
                "none";

        }
    );

}


// =========================================================
// PREENCHE A LISTA DE JOGOS
// =========================================================

function loadRegisterGames() {

    if (!registerGame) {
        return;
    }


    // Mantém somente a opção inicial

    registerGame.innerHTML = `
        <option value="">
            Selecione o jogo
        </option>
    `;


    // Verifica se o catálogo existe

    if (
        typeof clubGames === "undefined"
    ) {

        console.error(
            "clubGames não foi encontrado."
        );

        return;

    }


    // =====================================================
    // ADICIONA OS JOGOS
    // =====================================================

    clubGames.forEach(game => {

        const option =
            document.createElement(
                "option"
            );


        option.value =
            game.id;


        option.textContent =
            game.name ||
            game.title ||
            "Jogo sem nome";


        registerGame.appendChild(
            option
        );

    });

}


// =========================================================
// DATA PADRÃO
// =========================================================

const registerDate =
    document.getElementById(
        "registerDate"
    );


const registerTime =
    document.getElementById(
        "registerTime"
    );


// =========================================================
// COLOCA A DATA ATUAL NO FORMULÁRIO
// =========================================================

if (registerDate) {

    registerDate.value =
        `${currentYear}-${String(
            currentDate.getMonth() + 1
        ).padStart(2, "0")}-${String(
            currentDate.getDate()
        ).padStart(2, "0")}`;

}


// =========================================================
// COLOCA O HORÁRIO ATUAL NO FORMULÁRIO
// =========================================================

if (registerTime) {

    registerTime.value =
        `${String(
            currentDate.getHours()
        ).padStart(2, "0")}:${String(
            currentDate.getMinutes()
        ).padStart(2, "0")}`;

}

const intro = document.getElementById("intro");
const page = document.getElementById("page");
const openBtn = document.getElementById("openBtn");

const musica = document.getElementById("musica");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

let musicaTocando = false;

// ABRIR CARTÃO
openBtn.addEventListener("click", async () => {
    intro.classList.add("hide");
    page.classList.add("show");

    musica.volume = 0.5;

    try {
        await musica.play();
        atualizarBotaoMusica(true);
    } catch (error) {
        atualizarBotaoMusica(false);
    }
});

// ATUALIZAR BOTÃO DA MÚSICA
function atualizarBotaoMusica(tocando) {
    musicaTocando = tocando;

    if (tocando) {
        musicIcon.textContent = "♫";
        musicText.textContent = "Pausar música";
        musicBtn.setAttribute("aria-label", "Pausar música");
    } else {
        musicIcon.textContent = "♪";
        musicText.textContent = "Tocar música";
        musicBtn.setAttribute("aria-label", "Tocar música");
    }
}

// PLAY / PAUSE
musicBtn.addEventListener("click", async () => {
    if (musicaTocando) {
        musica.pause();
        atualizarBotaoMusica(false);
    } else {
        try {
            await musica.play();
            atualizarBotaoMusica(true);
        } catch (error) {
            console.log("Não foi possível iniciar a música.");
        }
    }
});

// SINCRONIZAR CONTROLES
musica.addEventListener("play", () => atualizarBotaoMusica(true));
musica.addEventListener("pause", () => atualizarBotaoMusica(false));

// CRIAR NEVE
function criarNeve() {
    const snow = document.getElementById("snow");
    const quantidade = window.innerWidth < 600 ? 35 : 75;

    for (let i = 0; i < quantidade; i++) {
        const floco = document.createElement("div");

        floco.className = "snowflake";
        floco.textContent = Math.random() > 0.5 ? "❄" : "•";

        const tamanho = Math.random() * 10 + 5;
        const duracao = Math.random() * 10 + 8;

        floco.style.left = Math.random() * 100 + "%";
        floco.style.fontSize = tamanho + "px";
        floco.style.animationDuration = duracao + "s";
        floco.style.animationDelay = -Math.random() * duracao + "s";
        floco.style.opacity = Math.random() * 0.7 + 0.2;

        snow.appendChild(floco);
    }
}

// INICIAR EFEITOS
criarNeve();

// ANIMAÇÃO DE ENTRADA
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

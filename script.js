
const intro = document.getElementById("intro");
const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");
const musica = document.getElementById("musica");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");
const snow = document.getElementById("snow");

let aberto = false;

// Tentar tocar automaticamente ao entrar
async function iniciarMusica() {
  try {
    await musica.play();
    musicStatus.textContent = "🎵 Música tocando!";
    musicBtn.textContent = "🔊 Pausar música";
  } catch (erro) {
    musicStatus.textContent = "🎵 Toque na tela para iniciar a música.";
  }
  alert("Bem-vindo(a) ao meu cartão de Natal! 🎄\n\nClique no botão 'Abrir Cartão' para ver a surpresa e ouvir a música natalina. Aproveite a magia do Natal! ✨");
}

iniciarMusica();

// Iniciar música após interação do visitante
async function primeiraInteracao() {
  if (musica.paused) {
    try {
      await musica.play();
      musicStatus.textContent = "🎵 Música tocando!";
      musicBtn.textContent = "🔊 Pausar música";
    } catch (erro) {
      musicStatus.textContent = "Não foi possível iniciar a música.";
    }
  }
}

document.addEventListener("click", primeiraInteracao, { once: true });
document.addEventListener("touchstart", primeiraInteracao, { once: true });

// Abrir cartão
openBtn.addEventListener("click", async () => {
  if (aberto) return;

  aberto = true;

  intro.classList.add("hide");
  card.classList.add("show");

  if (musica.paused) {
    await primeiraInteracao();
  }
});

// Botão de música
musicBtn.addEventListener("click", async () => {
  if (musica.paused) {
    try {
      await musica.play();
      musicBtn.textContent = "🔊 Pausar música";
    } catch (erro) {
      musicStatus.textContent = "Não foi possível tocar a música.";
    }
  } else {
    musica.pause();
    musicBtn.textContent = "🔇 Tocar música";
  }
});

// Neve
function createSnow() {
  if (snow.childElementCount >= 45) return;

  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.35   ? "❄" : "❅";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (Math.random() * 12 + 9) + "px";
  flake.style.animationDuration = (Math.random() * 5 + 6) + "s";

  snow.appendChild(flake);

  setTimeout(() => flake.remove(), 12000);
}

setInterval(createSnow, 250);

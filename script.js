
const intro = document.getElementById("intro");
const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");

const musica = document.getElementById("musica");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const musicStatus = document.getElementById("musicStatus");

const snow = document.getElementById("snow");
const decorations = document.getElementById("decorations");

let aberto = false;

// MÚSICA

async function tocarMusica() {
  try {
    await musica.play();

    musicIcon.textContent = "♫";
    musicLabel.textContent = "Música ligada";
    musicStatus.textContent = "♫ Música tocando";
  } catch (error) {
    musicStatus.textContent = "Toque em abrir para iniciar a música.";
  }
}

function atualizarMusica() {
  if (musica.paused) {
    musicIcon.textContent = "▶";
    musicLabel.textContent = "Tocar música";
  } else {
    musicIcon.textContent = "♫";
    musicLabel.textContent = "Música ligada";
  }
}

// Tenta reprodução automática
tocarMusica();

// Abrir cartão
openBtn.addEventListener("click", async () => {
  if (aberto) return;

  aberto = true;

  intro.classList.add("hide");
  card.classList.add("show");

  if (musica.paused) {
    await tocarMusica();
  }
});

// Controle de música
musicBtn.addEventListener("click", async () => {
  if (musica.paused) {
    await tocarMusica();
  } else {
    musica.pause();
    musicStatus.textContent = "Música pausada";
  }

  atualizarMusica();
});

musica.addEventListener("play", atualizarMusica);
musica.addEventListener("pause", atualizarMusica);

// NEVE

function criarNeve() {
  if (snow.childElementCount >= 50) return;

  const floco = document.createElement("span");

  floco.className = "snowflake";
  floco.textContent = Math.random() > 0.5 ? "❄" : "❅";

  floco.style.left = Math.random() * 100 + "vw";
  floco.style.fontSize = (Math.random() * 12 + 8) + "px";
  floco.style.animationDuration = (Math.random() * 5 + 6) + "s";

  snow.appendChild(floco);

  setTimeout(() => floco.remove(), 12000);
}

// RENAS

function criarRena() {
  if (decorations.querySelectorAll(".reindeer").length >= 2) return;

  const rena = document.createElement("div");

  rena.className = "reindeer";
  rena.textContent = "🦌 🛷";

  rena.style.top = (8 + Math.random() * 55) + "vh";
  rena.style.animationDuration = (12 + Math.random() * 5) + "s";

  decorations.appendChild(rena);

  rena.addEventListener("animationend", () => rena.remove());
}

// BONECOS DE NEVE

function criarBoneco() {
  if (decorations.querySelectorAll(".snowman").length >= 5) return;

  const boneco = document.createElement("div");

  boneco.className = "snowman";
  boneco.textContent = Math.random() > 0.5 ? "⛄" : "☃️";

  boneco.style.left = Math.random() * 95 + "vw";
  boneco.style.animationDuration = (13 + Math.random() * 8) + "s";

  decorations.appendChild(boneco);

  boneco.addEventListener("animationend", () => boneco.remove());
}

// INICIAR EFEITOS

criarRena();
criarBoneco();

setInterval(criarNeve, 250);
setInterval(criarRena, 8000);
setInterval(criarBoneco, 5000);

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

// RENA E BONECO DE NEVE (div + CSS)
function criarPersonagens() {
    const css = document.createElement("style");
    css.textContent = `
.x{--sombra:#c4d3ec;--pelo:#a5672f;--pelo2:#7a4820;--claro:#e8c79a;--preto:#23181a;--verm:#c8303c;position:relative}
.x div,.x div::before,.x div::after{position:absolute}
.x div::before,.x div::after{content:""}
.x .boneco,.x .rena{left:0;bottom:0;transform-origin:0 100%;scale:var(--s)}
.x .boneco{width:170px;height:300px}
.x .rena{width:220px;height:290px}
#decorations .x-canto{position:absolute;bottom:10px;--s:.65;width:calc(220px*var(--s));height:calc(300px*var(--s))}
#decorations .x-esq{left:2%}
#decorations .x-dir{right:2%}
.x .bola{border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 45%,var(--sombra))}
.x .base{width:150px;height:140px;left:10px;bottom:0}
.x .meio{width:112px;height:105px;left:29px;bottom:112px}
.x .cabeca{width:90px;height:86px;left:40px;bottom:192px}
.x .olho{width:9px;height:9px;border-radius:50%;background:var(--preto);top:30px}
.x .e{left:25px}
.x .d{right:25px}
.x .nariz{left:43px;top:42px;border-left:38px solid #f08a24;border-top:7px solid transparent;border-bottom:7px solid transparent}
.x .boca{width:36px;height:15px;left:27px;top:56px;border-bottom:4px dotted var(--preto);border-radius:50%}
.x .cachecol{width:88px;height:20px;left:41px;bottom:190px;border-radius:12px;background:var(--verm)}
.x .cachecol::before{width:22px;height:60px;left:58px;top:12px;rotate:-10deg;border-radius:4px 4px 8px 8px;background:var(--verm)}
.x .chapeu{width:56px;height:48px;left:57px;bottom:270px;background:var(--preto);border-radius:6px 6px 0 0}
.x .chapeu::before{width:88px;height:12px;left:-16px;bottom:-6px;border-radius:6px;background:var(--preto)}
.x .chapeu::after{width:100%;height:10px;bottom:6px;background:var(--verm)}
.x .botao{width:11px;height:11px;left:50px;border-radius:50%;background:var(--preto)}
.x .braco{width:65px;height:6px;border-radius:3px;background:#76502f;bottom:170px}
.x .be{left:-18px;rotate:25deg}
.x .bd{right:-18px;rotate:-25deg}
.x .perna{width:22px;height:85px;bottom:0;border-radius:8px;background:var(--pelo2)}
.x .perna::after{width:26px;height:18px;left:-2px;bottom:0;border-radius:8px 8px 4px 4px;background:var(--preto)}
.x .corpo{width:140px;height:120px;left:40px;bottom:58px;border-radius:50% 50% 45% 45%;background:var(--pelo)}
.x .corpo::after{width:76px;height:86px;left:32px;bottom:6px;border-radius:50%;background:var(--claro)}
.x .cara{width:124px;height:108px;left:48px;bottom:150px;border-radius:48%;background:var(--pelo);transform-origin:50% 100%;animation:x-balanca 3s ease-in-out infinite alternate}
.x .focinho{width:82px;height:52px;left:21px;bottom:-4px;border-radius:50%;background:var(--claro)}
.x .focinho::before{width:28px;height:20px;left:27px;top:5px;border-radius:50%;background:var(--preto)}
.x .focinho::after{width:28px;height:12px;left:27px;top:26px;border-bottom:3px solid var(--preto);border-radius:50%}
.x .cara .olho{width:14px;height:17px;top:34px}
.x .cara .e{left:32px}
.x .cara .d{right:32px}
.x .olho::after{width:5px;height:5px;left:2px;top:3px;border-radius:50%;background:#fff}
.x .orelha{width:52px;height:26px;top:14px;background:var(--claro);border:6px solid var(--pelo);border-radius:80% 0}
.x .oe{left:-36px;rotate:20deg}
.x .od{right:-36px;scale:-1 1;rotate:-20deg}
.x .chifre{width:10px;height:70px;top:-58px;border-radius:5px;background:#d9b27c}
.x .chifre::before,.x .chifre::after{width:9px;height:34px;border-radius:5px;background:#d9b27c}
.x .chifre::before{left:-13px;top:6px;rotate:-48deg}
.x .chifre::after{left:13px;top:20px;rotate:48deg}
.x .ce{left:28px;rotate:-18deg}
.x .cd{right:28px;scale:-1 1;rotate:18deg}
.x .coleira{width:84px;height:14px;left:68px;bottom:148px;border-radius:8px;background:var(--verm)}
.x .coleira::after{width:22px;height:22px;left:31px;top:8px;border-radius:50%;background:#e8b52a}
@keyframes x-balanca{from{rotate:-3deg}to{rotate:3deg}}
@media (max-width:600px){#decorations .x-canto{--s:.36;bottom:75px}}
`;
    document.head.appendChild(css);

    const d = (classe, dentro = "", estilo = "") =>
        `<div class="${classe}" style="${estilo}">${dentro}</div>`;
    const olhos = d("olho e") + d("olho d");

    const boneco = d("boneco",
        d("braco be") + d("braco bd") + d("bola base") +
        d("bola meio", [30, 52, 74].map(t => d("botao", "", `top:${t}px`)).join("")) +
        d("bola cabeca", olhos + d("boca") + d("nariz")) +
        d("cachecol") + d("chapeu"));

    const perna = x => d("perna", "", `left:${x}px`);
    const rena = d("rena",
        perna(52) + perna(146) + d("corpo") + perna(80) + perna(118) + d("coleira") +
        d("cara", d("chifre ce") + d("chifre cd") + d("orelha oe") + d("orelha od") + olhos + d("focinho")));

    // troca os bonecos antigos pelos novos
    document.querySelectorAll(".snowman").forEach(el => el.remove());
    document.getElementById("decorations").insertAdjacentHTML("beforeend",
        d("x x-canto x-esq", boneco) + d("x x-canto x-dir", rena));

}

// TRENÓ, PAPAI NOEL E RENAS (div + CSS)
function criarTreno() {
    const css = document.createElement("style");
    css.textContent = `
.santa-flight{display:block;left:-540px;width:520px;height:130px;scale:.9;transform-origin:0 0;animation:t-voo 22s linear infinite}
.santa-flight div,.santa-flight div::before,.santa-flight div::after{position:absolute}
.santa-flight div::before,.santa-flight div::after{content:""}
.t-rena{width:105px;height:95px;top:22px;animation:t-sobe .7s ease-in-out infinite alternate}
.t-corpo{width:56px;height:28px;left:16px;top:40px;border-radius:50% 45% 45% 50%;background:linear-gradient(#b87838,#8a5426 70%,#e8c79a)}
.t-corpo::before{width:11px;height:9px;left:-6px;top:2px;border-radius:50%;background:#f0dfc4}
.t-pescoco{width:16px;height:34px;left:60px;top:20px;rotate:32deg;border-radius:8px;background:#a5672f}
.t-cabeca{width:30px;height:19px;left:70px;top:13px;border-radius:45% 60% 60% 45%;background:#a5672f}
.t-cabeca::before{width:4px;height:4px;left:15px;top:5px;border-radius:50%;background:#1d1210}
.t-cabeca::after{width:8px;height:8px;right:-2px;top:5px;border-radius:50%;background:#2a1a18}
.t-orelha{width:14px;height:7px;left:64px;top:12px;rotate:25deg;border-radius:80% 0;background:#8a5426}
.t-chifre{width:4px;height:26px;left:76px;top:-10px;rotate:-25deg;border-radius:2px;background:#e2c08a}
.t-chifre::before,.t-chifre::after{width:4px;height:13px;border-radius:2px;background:#e2c08a}
.t-chifre::before{left:6px;top:2px;rotate:45deg}
.t-chifre::after{left:-6px;top:8px;rotate:-45deg}
.t-perna{width:6px;height:30px;top:60px;border-radius:3px;background:#7a4820;transform-origin:50% 0;animation:t-corre .7s ease-in-out infinite alternate}
.t-perna::after{width:7px;height:6px;left:0;bottom:0;border-radius:2px;background:#1d1210}
.t-coleira{width:20px;height:6px;left:62px;top:36px;rotate:32deg;border-radius:3px;background:#c8303c}
.t-coleira::after{width:8px;height:8px;left:12px;top:4px;border-radius:50%;background:#f3d99c}
.t-redea{left:120px;top:72px;width:345px;height:2px;background:linear-gradient(90deg,#d9b36b,#f3d99c)}
.t-trenoo{left:0;top:0;width:170px;height:130px;animation:t-sobe 1.1s ease-in-out infinite alternate}
.t-casco{left:14px;top:62px;width:128px;height:44px;border-radius:12px 8px 40px 30px;background:linear-gradient(#d13c48,#7e1f28);border-top:5px solid #f3d99c}
.t-casco::before{left:-10px;top:-24px;width:22px;height:40px;border-radius:14px 14px 0 4px;background:#a82d37;border-top:4px solid #f3d99c}
.t-casco::after{left:18px;top:8px;width:80px;height:18px;border:2px solid #d9b36b;border-radius:4px 4px 16px 16px}
.t-haste{top:103px;width:4px;height:14px;background:#d9b36b}
.t-patim{left:12px;top:90px;width:146px;height:28px;border-bottom:4px solid #f3d99c;border-right:4px solid #f3d99c;border-radius:0 0 22px 22px}
.t-saco{left:20px;top:24px;width:46px;height:46px;border-radius:50% 50% 30% 30%;background:linear-gradient(135deg,#8a6134,#5b3a1c)}
.t-caixa{width:20px;height:20px;border-radius:3px}
.t-caixa::before{left:8px;top:0;width:4px;height:100%;background:#f3d99c}
.t-caixa::after{left:0;top:7px;width:100%;height:4px;background:#f3d99c}
.t-tronco{left:78px;top:40px;width:40px;height:34px;border-radius:45% 45% 10% 10%;background:#c8303c}
.t-rosto{left:85px;top:20px;width:25px;height:25px;border-radius:50%;background:#f2c4a0}
.t-rosto::before{left:17px;top:8px;width:4px;height:4px;border-radius:50%;background:#2a1a18}
.t-rosto::after{left:2px;top:15px;width:27px;height:21px;border-radius:30% 40% 60% 60%;background:#fff}
.t-gorro{left:78px;top:2px;width:0;height:0;border-left:8px solid transparent;border-right:14px solid transparent;border-bottom:22px solid #c8303c;rotate:-18deg}
.t-aba{left:83px;top:19px;width:30px;height:7px;border-radius:4px;background:#fff}
.t-pompom{left:74px;top:0;width:10px;height:10px;border-radius:50%;background:#fff}
.t-braco{left:100px;top:52px;width:30px;height:10px;rotate:12deg;border-radius:5px;background:#a82d37}
.t-braco::after{right:-6px;top:0;width:10px;height:10px;border-radius:50%;background:#1d4a38}
.t-brilho{width:5px;height:5px;border-radius:50%;background:#f3d99c;box-shadow:0 0 8px 2px #f3d99c;animation:t-pisca .8s ease-in-out infinite alternate}
@keyframes t-voo{0%{translate:0 0}25%{translate:calc(25vw + 135px) -22px}50%{translate:calc(50vw + 270px) 8px}75%{translate:calc(75vw + 405px) -18px}100%{translate:calc(100vw + 540px) 0}}
@keyframes t-sobe{from{translate:0 -3px}to{translate:0 3px}}
@keyframes t-corre{from{rotate:35deg}to{rotate:-35deg}}
@keyframes t-pisca{from{opacity:.1;scale:.4}to{opacity:1;scale:1}}
@media (max-width:600px){.santa-flight{scale:.55}}
`;
    document.head.appendChild(css);

    const d = (classe, estilo = "", dentro = "") =>
        `<div class="${classe}" style="${estilo}">${dentro}</div>`;

    const rena = (x, atraso) => {
        const perna = (left, extra) =>
            d("t-perna", `left:${left}px;animation-delay:${-atraso - extra}s`);
        return d("t-rena", `left:${x}px;animation-delay:${-atraso}s`,
            perna(24, .5) + perna(60, .2) + d("t-pescoco") + d("t-corpo") +
            perna(17, .7) + perna(53, 0) + d("t-chifre") + d("t-orelha") +
            d("t-cabeca") + d("t-coleira"));
    };

    const treno = d("t-trenoo", "",
        d("t-saco") +
        d("t-caixa", "left:46px;top:46px;background:#2f7d5b;rotate:10deg") +
        d("t-caixa", "left:28px;top:12px;background:#c8303c;rotate:-12deg") +
        d("t-tronco") + d("t-rosto") + d("t-gorro") + d("t-aba") + d("t-pompom") +
        d("t-patim") + d("t-haste", "left:40px") + d("t-haste", "left:112px") +
        d("t-casco") + d("t-braco"));

    const brilhos = [[-12, 100], [-36, 82], [-58, 108], [-84, 92], [-112, 104]]
        .map(([x, y], i) => d("t-brilho", `left:${x}px;top:${y}px;animation-delay:${i * .15}s`))
        .join("");

    document.querySelector(".santa-flight").innerHTML =
        brilhos + d("t-redea") + treno + rena(200, 0) + rena(305, .25) + rena(410, .5);
}

// INICIAR EFEITOS
criarNeve();
criarPersonagens();
criarTreno();

// ANIMAÇÃO DE ENTRADA
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ANIMAÇÕES IGUAIS NO CELULAR E NO PC
(function () {
    const css = document.createElement("style");
    css.textContent = `
#decorations .x-canto{animation:n-flutua 3s ease-in-out infinite}
#decorations .x-dir{animation-delay:-1.5s}
@keyframes n-flutua{50%{translate:0 -8px}}

/* mantém o movimento mesmo com "reduzir animações" ligado no aparelho */
.santa-flight,#decorations .x-canto,.santa-flight .t-rena,.santa-flight .t-trenoo,
.santa-flight .t-perna,.santa-flight .t-brilho,.x .cara,#snow .snowflake{animation-iteration-count:infinite !important}
.santa-flight{animation-duration:22s !important}
#decorations .x-canto,.x .cara{animation-duration:3s !important}
.santa-flight .t-rena,.santa-flight .t-perna{animation-duration:.7s !important}
.santa-flight .t-trenoo{animation-duration:1.1s !important}
.santa-flight .t-brilho{animation-duration:.8s !important}
#snow .snowflake{animation-duration:12s !important}

/* no celular o cartão cobria os enfeites: agora ficam na frente */
@media (max-width:900px){
    #decorations{z-index:6}
    .santa-flight{top:4%}
    #decorations .x-canto{--s:.3;bottom:70px}
}
`;
    document.head.appendChild(css);
})();

// CONTAGEM REGRESSIVA
(function () {
    const natal = new Date("2026-12-25T00:00:00-03:00"); // meia-noite de Brasília
    const teste = location.search.includes("teste"); // ?teste = faltam 10 segundos
    const alvo = teste ? Date.now() + 10000 : natal.getTime();
    if (Date.now() >= alvo) return; // já é Natal: tela normal

    const caixa = document.createElement("div");
    caixa.style.cssText = "display:flex;justify-content:center;gap:12px;margin:26px 0 10px";
    const numeros = ["Dias", "Horas", "Min", "Seg"].map((nome, i) => {
        const cor = ["#ff5c5c", "#4ade80", "#ffd65c", "#6ec8ff"][i]; // vermelho, verde, dourado, azul
        const item = document.createElement("div");
        item.style.cssText = "min-width:62px;padding:10px 4px;border-radius:12px";
        item.style.border = "2px solid " + cor;
        item.style.boxShadow = "0 0 12px " + cor + "66";
        item.innerHTML = `<b style="display:block;font-size:28px;color:${cor};text-shadow:0 0 10px ${cor}88"></b><small style="font-size:10px">${nome}</small>`;
        // gorro do Papai Noel
        item.style.position = "relative";
        const peca = estilo => `<i style="position:absolute;${estilo}"></i>`;
        item.insertAdjacentHTML("beforeend",
            peca("left:-2px;top:-20px;width:0;height:0;border-left:8px solid transparent;border-right:18px solid transparent;border-bottom:22px solid #d62f3a;transform:rotate(-20deg)") +
            peca("left:-6px;top:-22px;width:9px;height:9px;border-radius:50%;background:#fff") +
            peca("left:-5px;top:-2px;width:32px;height:8px;border-radius:5px;background:#fff;transform:rotate(-20deg)"));
        caixa.appendChild(item);
        return item.firstChild;
    });
    openBtn.before(caixa);
    openBtn.style.display = "none";

    const texto = document.querySelector(".intro-text");
    const textoOriginal = texto.textContent;
    texto.innerHTML = "O Papai Noel já está a caminho… 🎅<br>Sua surpresa abre em:";
    const titulo = document.querySelector(".intro h1");
    titulo.style.textShadow = "0 0 18px rgba(243,217,156,.6)";

    let relogio;
    function atualizar() {
        const resta = Math.max(0, Math.ceil((alvo - Date.now()) / 1000));
        [Math.floor(resta / 86400), Math.floor(resta / 3600) % 24,
         Math.floor(resta / 60) % 60, resta % 60]
            .forEach((v, i) => numeros[i].textContent = String(v).padStart(2, "0"));

        if (resta === 0) {
            clearInterval(relogio);
            caixa.remove();
            texto.textContent = textoOriginal;
            openBtn.style.display = "";
        }
    }
    relogio = setInterval(atualizar, 1000);
    atualizar();
})();
/* ==========================================================
   1) SEUS DADOS DE CONTATO: edite SOMENTE este bloco.
   Os links do site inteiro (topo, contato e orçamento) usam esses valores.
   ========================================================== */
const CONTATO = {
  whatsapp: "5579999999999",          // 55 + DDD + número, só dígitos (ex.: 5579912345678)
  email: "seuemail@exemplo.com",      // seu e-mail
  instagram: "seuinstagram",          // seu usuário, sem o @
  mensagemPadrao: "Olá! Vim pelo site da FATECH e quero um orçamento."
};

/* Frases que ficam sendo "digitadas" no início do site */
const FRASES = ["sites institucionais.", "lojas virtuais.", "landing pages.", "sistemas sob medida.", "o que o seu negócio precisar."];

/* ==========================================================
   2) Preenche os links com os dados acima
   ========================================================== */
const linkWhats = (texto) => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;

document.querySelectorAll("[data-contato]").forEach((el) => {
  const tipo = el.dataset.contato;
  if (tipo === "whatsapp")  el.href = linkWhats(CONTATO.mensagemPadrao);
  if (tipo === "email")     el.href = `mailto:${CONTATO.email}`;
  if (tipo === "instagram") el.href = `https://instagram.com/${CONTATO.instagram}`;
});
document.querySelectorAll("[data-texto]").forEach((el) => {
  const tipo = el.dataset.texto;
  if (tipo === "email")     el.textContent = CONTATO.email;
  if (tipo === "instagram") el.textContent = "@" + CONTATO.instagram;
});
document.getElementById("ano").textContent = new Date().getFullYear();

const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================
   3) Menu ganha fundo ao rolar + luz azul segue o mouse
   ========================================================== */
const topo = document.getElementById("topo");
addEventListener("scroll", () => topo.classList.toggle("rolou", scrollY > 30), { passive: true });

const brilho = document.getElementById("brilho");
addEventListener("pointermove", (e) => {
  brilho.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

/* ==========================================================
   4) Texto digitando e apagando
   ========================================================== */
const alvo = document.getElementById("digitado");
let f = 0, c = 0, apagando = false;

function digitar() {
  const frase = FRASES[f];
  c += apagando ? -1 : 1;
  alvo.textContent = frase.slice(0, c);

  let espera = apagando ? 35 : 75;
  if (!apagando && c === frase.length) { apagando = true; espera = 1500; }
  else if (apagando && c === 0) { apagando = false; f = (f + 1) % FRASES.length; espera = 400; }
  setTimeout(digitar, espera);
}
menosMovimento ? (alvo.textContent = FRASES[0]) : digitar();

/* ==========================================================
   5) Faixa de tecnologias: duplica o conteúdo para o loop ser contínuo
   ========================================================== */
const trilho = document.getElementById("trilho");
trilho.innerHTML += trilho.innerHTML;

/* ==========================================================
   6) Rede de pontos azuis no fundo do início (reage ao mouse)
   ========================================================== */
const tela = document.getElementById("rede");
const ctx = tela.getContext("2d");
let pontos = [], mouse = { x: -999, y: -999 };

function ajustarTela() {
  tela.width = tela.offsetWidth;
  tela.height = tela.offsetHeight;
  const qtd = Math.min(90, Math.floor(tela.width / 16));
  pontos = Array.from({ length: qtd }, () => ({
    x: Math.random() * tela.width, y: Math.random() * tela.height,
    vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6
  }));
}
addEventListener("resize", ajustarTela);
tela.parentElement.addEventListener("pointermove", (e) => {
  const r = tela.getBoundingClientRect();
  mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
});

function desenhar() {
  ctx.clearRect(0, 0, tela.width, tela.height);
  for (const p of pontos) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > tela.width)  p.vx *= -1;
    if (p.y < 0 || p.y > tela.height) p.vy *= -1;

    // O mouse "puxa" levemente os pontos próximos
    const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
    if (d < 160) { p.x += dx * 0.012; p.y += dy * 0.012; }

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#4da3ff";
    ctx.fill();
  }
  // Liga com linhas os pontos que estão perto uns dos outros (e do mouse)
  const todos = [...pontos, { x: mouse.x, y: mouse.y }];
  for (let i = 0; i < todos.length; i++) {
    for (let j = i + 1; j < todos.length; j++) {
      const d = Math.hypot(todos[i].x - todos[j].x, todos[i].y - todos[j].y);
      if (d < 130) {
        ctx.strokeStyle = `rgba(5,131,245,${1 - d / 130})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(todos[i].x, todos[i].y); ctx.lineTo(todos[j].x, todos[j].y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(desenhar);
}
ajustarTela();
if (!menosMovimento) desenhar();

/* ==========================================================
   7) Cartões: inclinam e acendem onde o mouse está
   ========================================================== */
document.querySelectorAll(".cartao").forEach((cartao) => {
  cartao.addEventListener("pointermove", (e) => {
    const r = cartao.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    cartao.style.setProperty("--x", x + "px");
    cartao.style.setProperty("--y", y + "px");
    if (!menosMovimento) {
      const rx = (y / r.height - .5) * -8, ry = (x / r.width - .5) * 8;
      cartao.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });
  cartao.addEventListener("pointerleave", () => (cartao.style.transform = ""));
});

/* ==========================================================
   8) Elementos .revelar aparecem ao entrar na tela
   ========================================================== */
const observador = new IntersectionObserver((itens) => {
  itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visivel"); observador.unobserve(i.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

/* ==========================================================
   9) Simulador de orçamento
   ========================================================== */
const opcoes = document.querySelectorAll(".opcao input");
const totalEl = document.getElementById("total");
const real = (n) => "R$ " + n.toLocaleString("pt-BR");
let totalAtual = 0, animacao;

// Faz o número "rolar" até o novo valor
function animarTotal(destino) {
  cancelAnimationFrame(animacao);
  const inicio = totalAtual, t0 = performance.now();
  (function passo(t) {
    const p = Math.min((t - t0) / 500, 1);
    totalAtual = Math.round(inicio + (destino - inicio) * p);
    totalEl.textContent = real(totalAtual);
    if (p < 1) animacao = requestAnimationFrame(passo);
  })(t0);
}

function selecionados() { return [...opcoes].filter((o) => o.checked); }
opcoes.forEach((o) => o.addEventListener("change", () => {
  animarTotal(selecionados().reduce((soma, x) => soma + Number(x.dataset.preco), 0));
}));

document.getElementById("enviar").addEventListener("click", () => {
  const nome = document.getElementById("nome").value.trim();
  const itens = selecionados().map((x) => "- " + x.dataset.nome).join("\n");
  const msg = `Olá! Me chamo ${nome || "(nome)"} e vim pelo site da FATECH.\n` +
    (itens ? `Tenho interesse em:\n${itens}\nEstimativa do site: ${totalEl.textContent}` : "Quero fazer um orçamento.");
  window.open(linkWhats(msg), "_blank", "noopener");
});

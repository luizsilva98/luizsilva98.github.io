// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Tempo desde uma data (ex.: "2 anos e 3 meses"), sempre atualizado
function tempoDesde(iso) {
  const inicio = new Date(iso + "T00:00:00");
  const hoje = new Date();
  let meses = (hoje.getFullYear() - inicio.getFullYear()) * 12 + (hoje.getMonth() - inicio.getMonth());
  if (hoje.getDate() < inicio.getDate()) meses--;
  meses = Math.max(meses, 1);
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const partes = [];
  if (anos) partes.push(anos + (anos === 1 ? " ano" : " anos"));
  if (resto) partes.push(resto + (resto === 1 ? " mês" : " meses"));
  return partes.join(" e ");
}
document.querySelectorAll("[data-since]").forEach((el) => {
  const txt = tempoDesde(el.dataset.since);
  // No hero, número curto (ex.: "2+ anos"); no resto, texto completo
  if (el.closest(".hero__stats")) {
    const meses = txt.match(/(\d+) ano/);
    el.textContent = meses ? meses[1] + "+ anos" : txt;
  } else {
    el.textContent = txt;
  }
});

// Menu mobile
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const aberto = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", aberto);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Borda da navegação ao rolar
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

// Link ativo conforme a seção visível
const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
const secoes = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const ioNav = new IntersectionObserver(
  (entradas) =>
    entradas.forEach((en) => {
      if (en.isIntersecting)
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
secoes.forEach((s) => ioNav.observe(s));

// Animação de entrada
const ioReveal = new IntersectionObserver(
  (entradas) =>
    entradas.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        ioReveal.unobserve(en.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => ioReveal.observe(el));

// Abas do projeto
const abas = document.querySelectorAll('[role="tab"]');
abas.forEach((aba) =>
  aba.addEventListener("click", () => {
    abas.forEach((a) => {
      const sel = a === aba;
      a.setAttribute("aria-selected", sel);
      document.getElementById(a.getAttribute("aria-controls")).hidden = !sel;
    });
  })
);

// Lightbox para imagens
const lb = document.querySelector(".lightbox");
const lbImg = lb.querySelector("img");
document.querySelectorAll("img[data-zoom]").forEach((img) =>
  img.addEventListener("click", () => {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lb.hidden = false;
  })
);
const fecharLb = () => (lb.hidden = true);
lb.addEventListener("click", fecharLb);
addEventListener("keydown", (e) => e.key === "Escape" && fecharLb());

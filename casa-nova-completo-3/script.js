// ===== Lista das fotos da galeria =====
// Para adicionar uma foto nova: coloque o ficheiro na pasta "img" e acrescente uma linha aqui.
// categorias: sala | jantar | quarto | closet
const FOTOS = [
  { ficheiro: "sala-estar.jpg",        nome: "Sala de Estar",             cat: "sala" },
  { ficheiro: "sofa-poltrona.jpg",     nome: "Sofá e Poltrona",           cat: "sala" },
  { ficheiro: "home-tv-1.jpg",         nome: "Home TV",                   cat: "sala" },
  { ficheiro: "mesa-centro.jpg",       nome: "Mesa de Centro",            cat: "sala" },
  { ficheiro: "estante-divisoria.jpg", nome: "Estante Divisória",         cat: "sala" },
  { ficheiro: "home-tv-2.jpg",         nome: "Home TV",                   cat: "sala" },
  { ficheiro: "mesa-apoio-1.jpg",      nome: "Mesa de Apoio",             cat: "sala" },
  { ficheiro: "estante-modular.jpg",   nome: "Estante Modular",           cat: "sala" },
  { ficheiro: "mesa-apoio-2.jpg",      nome: "Mesa de Apoio",             cat: "sala" },
  { ficheiro: "sala-jantar.jpg",       nome: "Sala de Jantar",            cat: "jantar" },
  { ficheiro: "aparador.jpg",          nome: "Aparador",                  cat: "jantar" },
  { ficheiro: "cadeira-jantar.jpg",    nome: "Cadeira de Sala de Jantar", cat: "jantar" },
  { ficheiro: "quarto.jpg",            nome: "Quarto",                    cat: "quarto" },
  { ficheiro: "mesa-cabeceira.jpg",    nome: "Mesa de Cabeceira",         cat: "quarto" },
  { ficheiro: "comoda.jpg",            nome: "Cómoda",                    cat: "quarto" },
  { ficheiro: "comoda-modular.jpg",    nome: "Cómoda Modular",            cat: "quarto" },
  { ficheiro: "closet.jpg",            nome: "Closet",                    cat: "closet" },
  { ficheiro: "armario.jpg",           nome: "Armário",                   cat: "closet" }
];

const grelha = document.getElementById("galeria-grelha");

// ===== Construir a galeria =====
FOTOS.forEach((f, i) => {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "foto";
  botao.dataset.cat = f.cat;
  botao.dataset.indice = i;
  botao.setAttribute("aria-label", "Ampliar foto: " + f.nome);
  botao.innerHTML =
    '<img src="img/' + f.ficheiro + '" alt="' + f.nome + '" loading="lazy">' +
    '<span class="foto-nome">' + f.nome + '</span>';
  botao.addEventListener("click", () => abrirLightbox(i));
  grelha.appendChild(botao);
});

// ===== Filtros =====
const botoesFiltro = document.querySelectorAll(".filtro");

function filtrar(categoria) {
  botoesFiltro.forEach(b => b.classList.toggle("ativo", b.dataset.filtro === categoria));
  grelha.querySelectorAll(".foto").forEach(foto => {
    const mostrar = categoria === "todas" || foto.dataset.cat === categoria;
    foto.classList.toggle("oculta", !mostrar);
  });
}

botoesFiltro.forEach(b => b.addEventListener("click", () => filtrar(b.dataset.filtro)));

// Os cartões "Sala de estar", "Quarto"... na secção ONJOY também filtram a galeria
document.querySelectorAll(".ambientes button").forEach(b => {
  b.addEventListener("click", () => {
    filtrar(b.dataset.filtro);
    document.getElementById("galeria").scrollIntoView({ behavior: "smooth" });
  });
});

// ===== Lightbox =====
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbNome = document.getElementById("lbNome");
let atual = 0;

function visiveis() {
  return [...grelha.querySelectorAll(".foto:not(.oculta)")].map(el => Number(el.dataset.indice));
}

function mostrar(i) {
  atual = i;
  lbImg.src = "img/" + FOTOS[i].ficheiro;
  lbImg.alt = FOTOS[i].nome;
  lbNome.textContent = FOTOS[i].nome;
}

function abrirLightbox(i) {
  mostrar(i);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbFechar").focus();
}

function fecharLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function navegar(passo) {
  const lista = visiveis();
  const pos = lista.indexOf(atual);
  mostrar(lista[(pos + passo + lista.length) % lista.length]);
}

document.getElementById("lbFechar").addEventListener("click", fecharLightbox);
document.getElementById("lbAnt").addEventListener("click", () => navegar(-1));
document.getElementById("lbSeg").addEventListener("click", () => navegar(1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) fecharLightbox(); });

document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") fecharLightbox();
  if (e.key === "ArrowLeft") navegar(-1);
  if (e.key === "ArrowRight") navegar(1);
});

// Deslizar com o dedo no telemóvel
let toqueX = null;
lightbox.addEventListener("touchstart", e => { toqueX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", e => {
  if (toqueX === null) return;
  const dif = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(dif) > 50) navegar(dif > 0 ? -1 : 1);
  toqueX = null;
});

// ===== Cabeçalho e menu =====
const topo = document.getElementById("topo");
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");

function atualizarTopo() { topo.classList.toggle("solido", window.scrollY > 40); }
window.addEventListener("scroll", atualizarTopo, { passive: true });
atualizarTopo();

function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  menuBtn.setAttribute("aria-expanded", abrir);
  menuBtn.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}
menuBtn.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => alternarMenu(false)));

// ===== Ano no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();

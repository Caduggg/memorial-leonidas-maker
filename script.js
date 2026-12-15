// Menu mobile
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.setAttribute("aria-label", opened ? "Fechar menu" : "Abrir menu");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// Galeria e lightbox com navegação entre as fotografias
document.querySelector("#gallery").insertAdjacentHTML("beforeend", '<button class="gallery-item gallery-item--portrait" data-caption="Uma lembrança especial compartilhada com uma aluna"><img src="IMG/foto-lembranca-com-aluna.png" alt="Professor Leônidas ao lado de uma jovem em uma selfie" loading="lazy"><span class="gallery-caption">Uma lembrança especial <b>↗</b></span></button><button class="gallery-item gallery-item--portrait" data-caption="Carinho e alegria ao lado das alunas"><img src="IMG/foto-coracao-com-alunas.png" alt="Professor Leônidas e duas alunas formando corações com as mãos" loading="lazy"><span class="gallery-caption">Carinho que fica <b>↗</b></span></button>'); const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox?.querySelector("figure img");
const lightboxCaption = lightbox?.querySelector("figcaption");
let currentPhotoIndex = 0;

function showPhoto(index) {
  if (!galleryItems.length || !lightbox || !lightboxImage) return;
  currentPhotoIndex = (index + galleryItems.length) % galleryItems.length;

  const item = galleryItems[currentPhotoIndex];
  const image = item.querySelector("img");
  if (!image) return;

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt || "Fotografia do memorial";
  lightboxCaption.textContent = item.dataset.caption || image.alt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lightbox-close")?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => showPhoto(index));
});

lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => showPhoto(currentPhotoIndex - 1));
lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => showPhoto(currentPhotoIndex + 1));
lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox?.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(currentPhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhotoIndex + 1);
});

// Encaminhamento das homenagens somente pelo WhatsApp
function sendTribute() {
  const name = document.getElementById("tributeName").value.trim();
  const relation = document.getElementById("tributeRelation").value.trim();
  const message = document.getElementById("tributeMessage").value.trim();

  if (!name || !message) {
    alert("Por favor, preencha seu nome e sua homenagem.");
    return;
  }

  const text = `Homenagem ao Professor Leônidas Maker

Nome: ${name}
Turma / Relação: ${relation || "Não informado"}

Mensagem:
${message}

Enviado pelo Memorial Digital de Leônidas Maker.`;

  const phone = "5531995357543";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

document.querySelectorAll("[data-send]").forEach(button => {
  button.addEventListener("click", () => sendTribute());
});

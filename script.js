
/* =================================
   MR PEREZ TIRE SHOP
================================= */

// AÑO AUTOMATICO

document.getElementById("year").textContent =
  new Date().getFullYear();


// MENU MOVIL

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {

  const isOpen = menu.classList.toggle("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute("aria-expanded", isOpen);

});


// CERRAR MENU AL SELECCIONAR

menu.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    menu.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// FORMULARIO WHATSAPP

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();

  const telefono = document.getElementById("telefono").value.trim();

  const medida = document.getElementById("medida").value.trim();

  const mensaje = document.getElementById("mensaje").value.trim();

  const texto = `
Hola MR Perez Tire Shop.

Quiero solicitar una cotización.

Nombre: ${nombre}

Teléfono: ${telefono}

Medida de llanta: ${medida || "No especificada"}

Mensaje: ${mensaje || "Quiero información sobre sus llantas."}
`;

  const whatsappURL =
    "https://wa.me/14234388394?text=" +
    encodeURIComponent(texto);

  window.open(whatsappURL, "_blank");

});

const nav = document.getElementById("nav");
const abrir = document.getElementById("menu");

abrir.addEventListener("click", () => {
    nav.classList.toggle("active");
});
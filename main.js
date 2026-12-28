const nav = document.getElementById("nav");
const abrir = document.getElementById("menu");
const navLinks = document.querySelectorAll(".nav__ a");

abrir.addEventListener("click", () => {
    nav.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });
});

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

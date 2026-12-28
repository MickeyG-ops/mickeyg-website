document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  nav.style.display = open ? "flex" : "";
  nav.style.flexDirection = open ? "column" : "";
  nav.style.position = open ? "absolute" : "";
  nav.style.top = open ? "69px" : "";
  nav.style.left = open ? "0" : "";
  nav.style.right = open ? "0" : "";
  nav.style.padding = open ? "24px 6vw" : "";
  nav.style.background = open ? "rgba(7,8,13,.96)" : "";
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => {
  nav.style.display = "";
  toggle.setAttribute("aria-expanded", "false");
}));
const links = window.MICKEY_G_LINKS || {};
["facebook","tiktok"].forEach(platform => {
  const a = document.querySelector(`.needs-url[href="#"]`);
  const target = document.querySelector(`.needs-url span`);
  if (links[platform]) {
    const item = [...document.querySelectorAll(".needs-url")].find(el => el.textContent.toLowerCase().includes(platform));
    if (item) { item.href = links[platform]; item.hidden = false; item.target = "_blank"; item.rel = "noopener noreferrer"; }
  }
});

const nav = document.getElementById("navbar");
let lastY = window.scrollY;
const THRESHOLD = 80;

function onScroll() {
  const currentY = window.scrollY;

  if (currentY > lastY && currentY > THRESHOLD) {
    nav.classList.add("nav--hidden");
  } else if (currentY < lastY) {
    nav.classList.remove("nav--hidden");
  }

  lastY = currentY;
}

window.addEventListener("scroll", onScroll, { passive: true });

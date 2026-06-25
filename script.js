const header = document.querySelector(".site-header");

function syncHeader() {
  const isScrolled = window.scrollY > 24;
  header.style.background = isScrolled ? "rgba(8, 7, 6, .92)" : "rgba(8, 7, 6, .72)";
}

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

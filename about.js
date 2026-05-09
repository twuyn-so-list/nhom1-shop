// ── Member Card Modal ──
const memberCards = document.querySelectorAll(".member-card");
const modal = document.getElementById("memberModal");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");

memberCards.forEach(card => {
  card.addEventListener("click", () => {
    modal.classList.add("show");
    modalName.innerText = card.querySelector("h3").innerText;
    modalRole.innerText = card.getAttribute("data-role");
  });
});

function closeModal() {
  modal.classList.remove("show");
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// ── Scroll-in Animations ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".about-intro-section, .scent-harmony, .member-card, .scent-box"
).forEach(el => {
  el.classList.add("fade-up");
  observer.observe(el);
});
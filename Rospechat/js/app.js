const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
}

const search = document.querySelector("#catalog-search");
const filters = [...document.querySelectorAll("[data-filter]")];
const products = [...document.querySelectorAll("[data-category]")];
let activeCategory = "all";
function updateCatalog() {
  const term = (search?.value || "").trim().toLocaleLowerCase("ru");
  let shown = 0;
  products.forEach(card => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesText = card.textContent.toLocaleLowerCase("ru").includes(term);
    card.hidden = !(matchesCategory && matchesText);
    if (!card.hidden) shown++;
  });
  const empty = document.querySelector(".empty-state");
  if (empty) empty.hidden = shown !== 0;
}
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.filter;
  updateCatalog();
}));
search?.addEventListener("input", updateCatalog);

const survey = document.querySelector("#resident-survey");
survey?.addEventListener("submit", event => {
  event.preventDefault();
  const success = document.querySelector(".form-success");
  if (success) {
    success.style.display = "block";
    success.textContent = "Спасибо! Это демонстрационная форма: ответ показан локально и пока не отправляется на сервер.";
  }
  survey.reset();
});

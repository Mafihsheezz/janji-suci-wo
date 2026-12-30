const catalogFilters = document.querySelectorAll(".catalog-filter[data-catalog-filter]");
const catalogItems = [...document.querySelectorAll(".catalog-item")];
const catalogCount = document.querySelector("#catalog-count");
const catalogEmpty = document.querySelector("#catalog-empty");
const catalogShowAll = document.querySelector("#catalog-show-all");

const setCatalogFilter = (category) => {
  const visibleItems = catalogItems.filter((item) => {
    const categories = item.dataset.categories.split(" ");
    const isVisible = category === "semua" || categories.includes(category);
    item.hidden = !isVisible;
    return isVisible;
  });

  catalogFilters.forEach((filter) => {
    const isActive = filter.dataset.catalogFilter === category;
    filter.classList.toggle("is-active", isActive);
    filter.setAttribute("aria-pressed", String(isActive));
  });

  catalogCount.textContent = `${visibleItems.length} item`;
  catalogEmpty.hidden = visibleItems.length > 0;
};

catalogFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    setCatalogFilter(filter.dataset.catalogFilter);
  });
});

catalogShowAll.addEventListener("click", () => {
  setCatalogFilter("semua");
  catalogFilters[0].focus();
});

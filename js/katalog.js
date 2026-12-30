const catalogItems = window.JANJI_CATALOG;
const catalogFilters = document.querySelectorAll(".catalog-filter[data-catalog-filter]");
const catalogGrid = document.querySelector("#catalog-items");
const catalogCount = document.querySelector("#catalog-count");
const catalogEmpty = document.querySelector("#catalog-empty");
const catalogShowAll = document.querySelector("#catalog-show-all");

if (!Array.isArray(catalogItems)) {
  throw new Error("Data katalog tidak dapat dimuat.");
}

const createCatalogCard = (item) => {
  const detailUrl = `detail-item.html?item=${encodeURIComponent(item.id)}`;
  const card = document.createElement("article");
  card.className = "catalog-item";
  card.dataset.categories = item.categories.join(" ");

  const imageLink = document.createElement("a");
  imageLink.className = "catalog-item__image-link";
  imageLink.href = detailUrl;
  imageLink.setAttribute("aria-label", `Lihat detail ${item.title}`);

  const image = document.createElement("img");
  image.className = "catalog-item__image";
  image.src = item.image;
  image.alt = item.imageAlt;
  image.loading = "lazy";
  imageLink.append(image);

  const body = document.createElement("div");
  body.className = "catalog-item__body";

  const category = document.createElement("span");
  category.className = "catalog-item__category";
  category.textContent = item.category;

  const heading = document.createElement("h2");
  const title = document.createElement("a");
  title.href = detailUrl;
  title.textContent = item.title;
  heading.append(title);

  const detail = document.createElement("p");
  detail.className = "catalog-item__detail";
  detail.textContent = item.detail;

  const price = document.createElement("p");
  price.className = "catalog-item__price";
  price.textContent = item.price;

  const contact = document.createElement("a");
  contact.className = "button button--blue catalog-item__cta";
  contact.href = `https://wa.me/6285643883438?text=${encodeURIComponent(
    `Halo Janji Suci, saya ingin bertanya tentang ${item.title}.`,
  )}`;
  contact.target = "_blank";
  contact.rel = "noopener noreferrer";
  contact.textContent = "Tanya via WhatsApp";

  body.append(category, heading, detail, price, contact);
  card.append(imageLink, body);
  return card;
};

catalogGrid.append(...catalogItems.map(createCatalogCard));

const setCatalogFilter = (category) => {
  const visibleItems = [...catalogGrid.children].filter((card) => {
    const categories = card.dataset.categories.split(" ");
    const isVisible = category === "semua" || categories.includes(category);
    card.hidden = !isVisible;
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

setCatalogFilter("semua");

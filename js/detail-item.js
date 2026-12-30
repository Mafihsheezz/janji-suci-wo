const catalogItems = window.JANJI_CATALOG;
if (!Array.isArray(catalogItems)) {
  throw new Error("Data katalog tidak dapat dimuat.");
}

const selectedId = new URLSearchParams(window.location.search).get("item");
const selectedItem = catalogItems.find((item) => item.id === selectedId);
const detailSection = document.querySelector("#catalog-detail");
const notFoundSection = document.querySelector("#detail-not-found");
const relatedSection = document.querySelector("#catalog-related");

if (!selectedItem) {
  document.title = "Item Tidak Ditemukan | Janji Suci Wedding Organizer";
  notFoundSection.hidden = false;
} else {
  document.title = `${selectedItem.title} | Katalog Janji Suci`;
  detailSection.hidden = false;
  relatedSection.hidden = false;

  document.querySelector("#detail-category").textContent = selectedItem.category;
  document.querySelector("#detail-breadcrumb-title").textContent =
    selectedItem.title;
  document.querySelector("#detail-category-label").textContent =
    selectedItem.category;
  document.querySelector("#detail-title").textContent = selectedItem.title;
  document.querySelector("#detail-price").textContent = selectedItem.price;
  document.querySelector("#detail-description").textContent =
    selectedItem.description;

  const mainImage = document.querySelector("#detail-main-image");
  const thumbnails = document.querySelector("#detail-thumbnails");

  selectedItem.gallery.forEach((photo, index) => {
    const thumbnail = document.createElement("button");
    thumbnail.className = "catalog-detail__thumbnail";
    thumbnail.type = "button";
    thumbnail.setAttribute("aria-label", `Tampilkan foto ${index + 1}`);
    thumbnail.setAttribute("aria-pressed", String(index === 0));

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = "";
    image.loading = "lazy";
    thumbnail.append(image);

    if (index === 0) {
      thumbnail.classList.add("is-active");
      mainImage.src = photo.image;
      mainImage.alt = photo.alt;
    }

    thumbnail.addEventListener("click", () => {
      mainImage.src = photo.image;
      mainImage.alt = photo.alt;
      thumbnails.querySelectorAll("button").forEach((button) => {
        const isActive = button === thumbnail;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    });

    thumbnails.append(thumbnail);
  });

  const featureList = document.querySelector("#detail-features");
  selectedItem.features.forEach((feature) => {
    const listItem = document.createElement("li");
    listItem.textContent = feature;
    featureList.append(listItem);
  });

  const contact = document.querySelector("#detail-contact");
  contact.href = `https://wa.me/6285643883438?text=${encodeURIComponent(
    `Halo Janji Suci, saya ingin bertanya tentang ${selectedItem.title}.`,
  )}`;

  const relatedItems = catalogItems
    .filter((item) => item.id !== selectedItem.id)
    .slice(0, 3);
  const relatedGrid = document.querySelector("#related-items");

  relatedItems.forEach((item) => {
    const detailUrl = `detail-item.html?item=${encodeURIComponent(item.id)}`;
    const card = document.createElement("article");
    card.className = "catalog-item";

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

    const contactLink = document.createElement("a");
    contactLink.className = "button button--blue catalog-item__cta";
    contactLink.href = `https://wa.me/6285643883438?text=${encodeURIComponent(
      `Halo Janji Suci, saya ingin bertanya tentang ${item.title}.`,
    )}`;
    contactLink.target = "_blank";
    contactLink.rel = "noopener noreferrer";
    contactLink.textContent = "Tanya via WhatsApp";

    body.append(category, heading, detail, price, contactLink);
    card.append(imageLink, body);
    relatedGrid.append(card);
  });
}

const toggle = document.querySelector(".navbar__toggle");
const menu = document.querySelector(".navbar__menu");

const closeMenu = () => {
  if (!toggle || !menu) return;

  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Buka menu navigasi");
};

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const consultationForm = document.querySelector("#consultation-form");

if (consultationForm) {
  consultationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const whatsappNumber = consultationForm.dataset.whatsappNumber;
    if (!whatsappNumber || !/^\d+$/.test(whatsappNumber)) {
      console.error("Nomor WhatsApp konsultasi belum dikonfigurasi dengan benar.");
      return;
    }

    const formData = new FormData(consultationForm);
    const details = [
      "Halo Janji Suci, saya ingin konsultasi pernikahan.",
      `Nama: ${formData.get("name")}`,
      `Nomor WhatsApp: ${formData.get("phone")}`,
      `Rencana bulan pernikahan: ${formData.get("month")}`,
      `Perkiraan jumlah tamu: ${formData.get("guests")}`,
      formData.get("package")
        ? `Paket yang diminati: ${formData.get("package")}`
        : "",
      formData.get("location") ? `Lokasi acara: ${formData.get("location")}` : "",
      formData.get("message")
        ? `Catatan: ${formData.get("message")}`
        : "",
    ].filter(Boolean);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join("\n"))}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

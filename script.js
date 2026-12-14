const SALON_WHATSAPP = "";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector("#form-message");
const appointmentDate = document.querySelector("#appointment-date");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const imageDialog = document.querySelector("#image-dialog");
const dialogImage = document.querySelector("#dialog-image");

lucide.createIcons();
const now = new Date();
const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split("T")[0];
appointmentDate.min = localToday;

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "menu" : "x"}" aria-hidden="true"></i>`;
  mainNav.classList.toggle("is-open", !isOpen);
  lucide.createIcons();
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
    lucide.createIcons();
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    galleryItems.forEach((item) => {
      item.classList.toggle("is-hidden", filter !== "all" && item.dataset.category !== filter);
    });
  });
});

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    dialogImage.src = item.dataset.full;
    dialogImage.alt = item.querySelector("img").alt;
    imageDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  if (!/^\d{8,15}$/.test(SALON_WHATSAPP)) {
    formMessage.textContent = "Add the salon's WhatsApp number in script.js to enable appointment requests.";
    return;
  }

  const formData = new FormData(bookingForm);
  const request = [
    "Hello Sixtynine Saloon, I'd like to request an appointment.",
    `Name: ${formData.get("name")}`,
    `My phone: ${formData.get("phone")}`,
    `Service: ${formData.get("service")}`,
    `Preferred date: ${formData.get("date")}`,
    `Preferred time: ${formData.get("time")}`,
    formData.get("note") ? `Note: ${formData.get("note")}` : ""
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(request)}`, "_blank", "noopener,noreferrer");
  formMessage.textContent = "Your WhatsApp message is ready. Send it to confirm your request.";
});
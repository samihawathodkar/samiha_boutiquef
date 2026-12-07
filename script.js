const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const contact = String(form.get("contact") || "").trim();
  const message = String(form.get("message") || "").trim();

  // Business contact number supplied for this project: 7204802460.
  const whatsappNumber = "917204802460";
  const enquiry = `Hello The Good Tithi!\n\nName: ${name}\nMy contact: ${contact}\n\nEnquiry: ${message}`;
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

  document.getElementById("form-status").textContent =
    "WhatsApp is opening with your enquiry. Please review it and tap send.";
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

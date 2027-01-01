const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

// Mobile navigation
if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");

    menuToggle.textContent = navbar.classList.contains("show") ? "✕" : "☰";
  });
}

// Close menu when clicking a link
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar?.classList.remove("show");

    if (menuToggle) {
      menuToggle.textContent = "☰";
    }
  });
});

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Replace with your real email
    const yourEmail = "your-email@example.com";

    const subject = encodeURIComponent(
      `New ALPYNZA Project Inquiry - ${service}`,
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Service: ${service}\n\n` +
        `Message:\n${message}`,
    );

    formMessage.textContent = "Opening your email application...";

    window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;
  });

// Scroll Reveal Animations
ScrollReveal({
  distance: "60px",
  duration: 100,
  delay: 200,
});

ScrollReveal().reveal(".section-title, .profile-img, .btn", { origin: "top" });
ScrollReveal().reveal(".skill-card", { origin: "bottom", interval: 100 });
ScrollReveal().reveal(".project-card", { origin: "bottom", interval: 150 });

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Set initial icon based on current theme
if (body.getAttribute("data-theme") === "dark") {
  toggleBtn.textContent = "☀️";
} else {
  toggleBtn.textContent = "🌙";
}

toggleBtn.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", newTheme);
  toggleBtn.textContent = newTheme === "dark" ? "☀️" : "🌙";
});


const form = document.getElementById("contact-form");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const response = await fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  });
  if (response.ok) {
    alert("🎉 Your message has been sent successfully! Thank you 💌");
    form.reset();
  } else {
    alert("⚠️ Oops! Something went wrong. Please try again.");
  }
});

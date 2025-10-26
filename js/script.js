function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function selectPlan(planName) {
  alert(
    `You've selected the ${planName} plan! In a real implementation, this would redirect to the checkout page.`
  );
}

function toggleTheme() {
  const body = document.body;
  const themeIcon = document.getElementById("theme-icon");

  body.classList.toggle("light-theme");

  if (body.classList.contains("light-theme")) {
    themeIcon.textContent = "🌙";
    localStorage.setItem("theme", "light");
  } else {
    themeIcon.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  }
}



// Load saved theme on page load and setup mobile menu
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  const themeIcon = document.getElementById("theme-icon");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.textContent = "🌙";
  }

  // Close mobile menu when clicking a nav link
 
  });

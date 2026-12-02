// Theme elements
const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");
const themeLabel = themeBtn.querySelector("span");

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "a2-hub-theme";

let savedTheme;

// Read saved theme
try {
  savedTheme = localStorage.getItem(themeKey);
} catch {
  savedTheme = null;
}

// Apply light or dark theme
function applyTheme(isDark) {
  if (isDark) {
    document.body.classList.add("dark");
    themeIcon.className = "ri-sun-line";
    themeLabel.textContent = "Light";
    themeBtn.setAttribute("aria-label", "Switch to light theme");
  } else {
    document.body.classList.remove("dark");
    themeIcon.className = "ri-moon-line";
    themeLabel.textContent = "Dark";
    themeBtn.setAttribute("aria-label", "Switch to dark theme");
  }
}

// Set initial theme
if (savedTheme === "dark") {
  applyTheme(true);
} else if (savedTheme === "light") {
  applyTheme(false);
} else {
  applyTheme(systemTheme.matches);
}

// Switch theme on button click
themeBtn.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    savedTheme = "light";
    applyTheme(false);
  } else {
    savedTheme = "dark";
    applyTheme(true);
  }

  // Save the selected theme
  try {
    localStorage.setItem(themeKey, savedTheme);
  } catch {
    // Theme still works without storage.
  }
});

// Follow system theme when no preference is saved
systemTheme.addEventListener("change", function (event) {
  if (savedTheme !== "dark" && savedTheme !== "light") {
    applyTheme(event.matches);
  }
});

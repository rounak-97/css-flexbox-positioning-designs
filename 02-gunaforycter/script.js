// Drink card selection
const drinkCards = document.querySelectorAll(".drink-card");

function selectDrink(card) {
  if (card.classList.contains("active")) {
    return;
  }

  for (const item of drinkCards) {
    item.classList.remove("active");
  }

  card.classList.add("active");
}

for (const card of drinkCards) {
  card.addEventListener("click", function () {
    selectDrink(card);
  });
}

// Toast notifications
const menuToast = document.getElementById("menuToast");
const toastIcon = document.getElementById("toastIcon");
const toastMessage = document.getElementById("toastMessage");
const toastClose = document.getElementById("toastClose");

let toastTimer = null;

function hideToast() {
  clearTimeout(toastTimer);
  toastTimer = null;

  menuToast.classList.remove("show");
}

function showToast(message, type) {
  clearTimeout(toastTimer);

  menuToast.classList.remove("info", "warning");
  menuToast.classList.add(type, "show");
  toastMessage.textContent = message;

  if (type === "warning") {
    toastIcon.className = "toast-icon ri-error-warning-line";
  } else {
    toastIcon.className = "toast-icon ri-information-line";
  }

  toastTimer = setTimeout(hideToast, 4000);
}

toastClose.addEventListener("click", hideToast);

// Explore Menu
const exploreBtn = document.getElementById("exploreBtn");
const drinksSection = document.getElementById("drinksSection");

exploreBtn.addEventListener("click", function (event) {
  event.preventDefault();

  drinksSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  showToast("Explore our signature drinks.", "info");
});

// Reservation feedback
const reservationLink = document.getElementById("reservationLink");

reservationLink.addEventListener("click", function (event) {
  event.preventDefault();

  showToast("Reservations unavailable currently.", "warning");
});

// Social media feedback
const socialLinks = document.querySelectorAll(".social-icons a");

for (const link of socialLinks) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const platform = link.getAttribute("aria-label");

    showToast(`${platform} profile unavailable.`, "info");
  });
}

// Notifications
const topAlert = document.getElementById("topAlert");
const alertIcon = document.getElementById("alertIcon");
const alertText = document.getElementById("alertText");
const alertClose = document.getElementById("alertClose");
const alertProgress = document.getElementById("alertProgress");

const TOAST_DURATION = 4000;

const toastIcons = {
  success: "ri-checkbox-circle-fill",
  info: "ri-information-fill",
  warning: "ri-error-warning-fill",
  error: "ri-close-circle-fill",
  neutral: "ri-notification-3-line",
};

let alertTimer;
let searchTimer;
let alertSource = "";

function hideAlert() {
  clearTimeout(alertTimer);
  topAlert.classList.remove("show");
  alertProgress.classList.remove("is-running");
  alertClose.disabled = true;
  alertSource = "";
}

function showAlert(message, type = "info", source = "") {
  clearTimeout(alertTimer);
  clearTimeout(searchTimer);

  alertSource = source;
  topAlert.dataset.type = type;
  alertIcon.className = toastIcons[type];
  alertText.textContent = message;
  alertClose.disabled = false;

  topAlert.style.setProperty("--toast-duration", `${TOAST_DURATION}ms`);

  // Restart the progress animation when a toast is replaced.
  alertProgress.classList.remove("is-running");
  void alertProgress.offsetWidth;
  alertProgress.classList.add("is-running");

  topAlert.classList.add("show");
  alertTimer = setTimeout(hideAlert, TOAST_DURATION);
}

alertClose.addEventListener("click", hideAlert);

// Specimen views
const specimenImg = document.getElementById("specimenImg");
const toggleAntennae = document.getElementById("toggleAntennae");
const toggleUnderside = document.getElementById("toggleUnderside");

const specimenViews = {
  default: {
    image: "./assets/images/beetle-main.webp",
    alt: "Pachyteria equestris in glass cloche",
    message: "Default view restored",
  },
  antennae: {
    image: "./assets/images/beetle-antennae.webp",
    alt: "Detailed antennae of Pachyteria equestris",
    message: "Antennae view enabled",
  },
  underside: {
    image: "./assets/images/beetle-underside.webp",
    alt: "Underside of Pachyteria equestris",
    message: "Underside view enabled",
  },
};

let activeView = "default";
let displayedView = "default";
let viewTimer;
let currentRequest = 0;

// Preload alternate specimen images after initial loading
window.addEventListener("load", function () {
  for (const view of ["antennae", "underside"]) {
    const image = new Image();
    image.src = specimenViews[view].image;
  }
});

function updateSwitches() {
  if (activeView === "antennae") {
    toggleAntennae.classList.add("active");
    toggleAntennae.setAttribute("aria-checked", "true");
  } else {
    toggleAntennae.classList.remove("active");
    toggleAntennae.setAttribute("aria-checked", "false");
  }

  if (activeView === "underside") {
    toggleUnderside.classList.add("active");
    toggleUnderside.setAttribute("aria-checked", "true");
  } else {
    toggleUnderside.classList.remove("active");
    toggleUnderside.setAttribute("aria-checked", "false");
  }
}

function setSpecimenView(view) {
  clearTimeout(viewTimer);

  activeView = view;
  updateSwitches();

  specimenImg.classList.add("fading");

  const next = specimenViews[view];
  const image = new Image();
  const request = ++currentRequest;

  // Start the transition only when the next image is ready
  image.onload = function () {
    if (request !== currentRequest) return;

    specimenImg.classList.add("fading");

    viewTimer = setTimeout(function () {
      displayedView = view;

      specimenImg.src = next.image;
      specimenImg.alt = next.alt;
      specimenImg.classList.remove("fading");

      showAlert(next.message, view === "default" ? "neutral" : "info");
    }, 70);
  };

  image.onerror = function () {
    if (request !== currentRequest) return;

    activeView = displayedView;
    updateSwitches();

    specimenImg.classList.remove("fading");

    showAlert("Unable to load image", "error");
  };
  image.src = next.image;
}

toggleAntennae.addEventListener("click", function () {
  if (activeView === "antennae") {
    setSpecimenView("default");
  } else {
    setSpecimenView("antennae");
  }
});

toggleUnderside.addEventListener("click", function () {
  if (activeView === "underside") {
    setSpecimenView("default");
  } else {
    setSpecimenView("underside");
  }
});

specimenImg.addEventListener("error", function () {
  showAlert("Unable to load image", "error");
});

if (specimenImg.complete && !specimenImg.naturalWidth) {
  showAlert("Unable to load image", "error");
}

// Navigation and classification
const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const primaryNavigation = document.getElementById("primaryNavigation");
const menuIcon = mobileMenuToggle.querySelector("i");

const classificationToggle = document.getElementById("classificationToggle");
const taxonomyList = document.getElementById("taxonomyList");

// Open or close the mobile navigation
function setMenuState(isOpen) {
  if (isOpen) {
    primaryNavigation.classList.add("is-open");

    mobileMenuToggle.setAttribute("aria-expanded", "true");
    mobileMenuToggle.setAttribute("aria-label", "Close navigation menu");

    menuIcon.classList.remove("ri-menu-3-line");
    menuIcon.classList.add("ri-close-line");
  } else {
    primaryNavigation.classList.remove("is-open");

    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");

    menuIcon.classList.remove("ri-close-line");
    menuIcon.classList.add("ri-menu-3-line");
  }
}

// Expand or collapse the classification list
function setClassificationState(isExpanded) {
  if (isExpanded) {
    classificationToggle.setAttribute("aria-expanded", "true");
    taxonomyList.hidden = false;
  } else {
    classificationToggle.setAttribute("aria-expanded", "false");
    taxonomyList.hidden = true;
  }
}

mobileMenuToggle.addEventListener("click", function () {
  if (primaryNavigation.classList.contains("is-open")) {
    setMenuState(false);
  } else {
    setMenuState(true);
  }
});

// Close navigation when clicking outside
document.addEventListener("click", function (event) {
  if (
    !mobileMenuToggle.contains(event.target) &&
    !primaryNavigation.contains(event.target)
  ) {
    setMenuState(false);
  }
});

primaryNavigation.addEventListener("click", function (event) {
  const link = event.target.closest("a");

  if (!link) return;

  setMenuState(false);

  if (link.id === "contactLink") {
    event.preventDefault();

    showAlert("Contact unavailable in this demo", "neutral");
  } else if (link.hash === "#about") {
    setClassificationState(true);
  }
});

// Close navigation using Escape
document.addEventListener("keydown", function (event) {
  if (
    event.key === "Escape" &&
    primaryNavigation.classList.contains("is-open")
  ) {
    setMenuState(false);
    mobileMenuToggle.focus();
  }
});

classificationToggle.addEventListener("click", function () {
  if (!desktopBreakpoint.matches) {
    if (taxonomyList.hidden) {
      setClassificationState(true);
    } else {
      setClassificationState(false);
    }
  }
});

// Reset navigation and classification on desktop
desktopBreakpoint.addEventListener("change", function (event) {
  if (event.matches) {
    setMenuState(false);
    setClassificationState(true);
  }
});

setClassificationState(true);

// Classification search
const taxonomySearch = document.getElementById("taxonomySearch");
const taxonomyItems = document.querySelectorAll(".taxonomy-item");

taxonomySearch.addEventListener("input", function () {
  clearTimeout(searchTimer);

  if (alertSource === "search") {
    hideAlert();
  }

  const keyword = taxonomySearch.value.trim().toLowerCase();

  let matchCount = 0;

  // Highlight matching rows without hiding other rows
  for (const item of taxonomyItems) {
    const itemText = item.textContent.toLowerCase();

    if (keyword.length > 0 && itemText.includes(keyword)) {
      item.classList.add("highlight");
      matchCount++;
    } else {
      item.classList.remove("highlight");
    }
  }

  if (keyword && !desktopBreakpoint.matches) {
    setClassificationState(true);
  }

  if (keyword && matchCount === 0) {
    searchTimer = setTimeout(function () {
      showAlert("No matching results", "warning", "search");
    }, 600);
  }
});

// Collection (a local demo, not a checkout)
const collectBtn = document.getElementById("collectBtn");
const collectLabel = document.getElementById("collectLabel");

const collectionKey = "insect-pachyteria-collected";

let isCollected = false;

// Read the saved collection state
try {
  isCollected = localStorage.getItem(collectionKey) === "true";
} catch {
  // The collection still works if browser storage is blocked.
}

// Update the collection button
function updateCollection() {
  if (isCollected) {
    collectLabel.textContent = "In your collection ✓";
    collectBtn.setAttribute("aria-pressed", "true");
  } else {
    collectLabel.textContent = "Add to collection";
    collectBtn.setAttribute("aria-pressed", "false");
  }
}

updateCollection();

collectBtn.addEventListener("click", function () {
  isCollected = !isCollected;

  updateCollection();

  // Save the collection state
  try {
    localStorage.setItem(collectionKey, String(isCollected));
  } catch {
    // Keep the current page state even if saving is unavailable.
  }

  if (isCollected) {
    showAlert("Added to collection", "success");
  } else {
    showAlert("Removed from collection", "warning");
  }
});

// Category filtering
const filterButtons = document.querySelectorAll(".filter-pill");
const blogCards = document.querySelectorAll(".blog-card");

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.filter;

    for (const btn of filterButtons) {
      btn.classList.remove("active");
    }

    button.classList.add("active");

    for (const card of blogCards) {
      if (
        selectedCategory === "all" ||
        selectedCategory === card.dataset.category
      ) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    }
  });
}

// Heading cursor highlight
const heroTitle = document.getElementById("heroTitle");
const titleText = heroTitle.textContent;

heroTitle.textContent = "";

// Separate the heading into individual letters
for (const letter of titleText) {
  const span = document.createElement("span");

  span.className = "char";

  if (letter === " ") {
    span.textContent = "\u00A0";
  } else {
    span.textContent = letter;
  }

  heroTitle.appendChild(span);
}

const letters = heroTitle.querySelectorAll(".char");

// Highlight letters near the cursor
heroTitle.addEventListener("mousemove", function (event) {
  for (const letter of letters) {
    const rect = letter.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(event.clientX - center);

    if (distance < 65) {
      letter.classList.add("lit");
    } else {
      letter.classList.remove("lit");
    }
  }
});

// Remove highlights when the cursor leaves
heroTitle.addEventListener("mouseleave", function () {
  for (const letter of letters) {
    letter.classList.remove("lit");
  }
});

// Blog preview modal
const blogModal = document.getElementById("blogModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalDescription = document.getElementById("modalDescription");

const descriptions = {
  tech: "Discover simple strategies for effective SaaS marketing.",
  saas: "Explore five key trends shaping SaaS business growth.",
  marketing: "Learn how data helps improve marketing decisions.",
};

for (const card of blogCards) {
  const button = card.querySelector(".article-link");

  button.addEventListener("click", function () {
    const image = card.querySelector("img");
    const date = card.querySelector("time");
    const category = card.querySelector(".category-pill");
    const categoryName = card.dataset.category;

    // Copy card details into the modal
    modalImage.src = image.src;
    modalImage.alt = image.alt;
    modalCategory.textContent = category.textContent;
    modalTitle.textContent = button.textContent.trim();
    modalDate.textContent = date.textContent;
    modalDate.dateTime = date.dateTime;
    modalDescription.textContent = descriptions[categoryName];

    blogModal.showModal();
  });
}

modalClose.addEventListener("click", function () {
  blogModal.close();
});

blogModal.addEventListener("click", function (event) {
  if (event.target === blogModal) {
    const rect = blogModal.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      blogModal.close();
    }
  }
});

// Toast notifications
const toast = document.querySelector("#toast");
const toastIcon = document.querySelector("#toastIcon");
const toastMessage = document.querySelector("#toastMessage");
const toastClose = document.querySelector("#toastClose");

const toastIcons = {
  success: "ri-checkbox-circle-line",
  error: "ri-error-warning-line",
  info: "ri-information-line",
  warning: "ri-alert-line",
};

let toastTimer;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove("show");
  toastMessage.textContent = "";
}

function showToast(message, type) {
  clearTimeout(toastTimer);

  toast.className = `toast ${type} show`;
  toastIcon.className = `toast-icon ${toastIcons[type]}`;
  toastMessage.textContent = message;

  toastTimer = setTimeout(hideToast, 4000);
}

toastClose.addEventListener("click", hideToast);

// Unavailable pages and social profiles
const placeholderLinks = document.querySelectorAll('a[href="#"]');

placeholderLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const socialName = link.getAttribute("aria-label");

    if (socialName) {
      showToast(`${socialName} profile unavailable.`, "info");
    } else {
      const pageName = link.textContent.trim();

      showToast(`${pageName} unavailable.`, "warning");
    }
  });
});

// Newsletter feedback
const newsletterForm = document.querySelector("#newsletterForm");
const newsletterInput = document.querySelector("#newsletterInput");

newsletterInput.addEventListener("invalid", function () {
  showToast("Please enter a valid email address.", "error");
});

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();

  newsletterForm.reset();

  showToast(
    "Email validated. Demo Newsletter subscription successful.",
    "success",
  );
});

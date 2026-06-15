const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
const form = document.querySelector("[data-contact-form]");
const statusEl = document.querySelector("[data-form-status]");

if (window.location.protocol === "file:") {
  const localRoutes = {
    "/": "index.html",
    "/commercial": "commercial.html",
    "/owners-rep": "owners-rep.html",
    "/residential": "residential.html",
    "/contact": "contact.html",
  };

  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (localRoutes[href]) {
      link.setAttribute("href", localRoutes[href]);
    }
  });
}

function setHeaderState() {
  if (!header || header.classList.contains("header-light") || header.classList.contains("header-dark")) {
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (form && statusEl) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const accessKey = form.querySelector("input[name='access_key']")?.value || "";
    if (accessKey.includes("REPLACE_WITH")) {
      statusEl.textContent = "Please add your Web3Forms access key before this form can send.";
      return;
    }

    statusEl.textContent = "Sending...";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        statusEl.textContent = "Thank you. Your message has been sent.";
      } else {
        statusEl.textContent = result.message || "Something went wrong. Please email us directly.";
      }
    } catch {
      statusEl.textContent = "Unable to send right now. Please email us directly.";
    }
  });
}

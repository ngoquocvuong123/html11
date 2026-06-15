// ==============================================
// HTML Head Checklist – script.js
// Mini-project 2
// ==============================================

// --- Highlight active nav link on scroll ---
(function () {
  const sections = document.querySelectorAll("article[id], section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + entry.target.id) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
})();

// --- Copy code block on click ---
(function () {
  document.querySelectorAll(".code-block").forEach((block) => {
    block.style.cursor = "pointer";
    block.title = "Click để copy";

    block.addEventListener("click", () => {
      const text = block.innerText;
      navigator.clipboard.writeText(text).then(() => {
        const original = block.style.borderColor;
        block.style.borderColor = "#3fb950";
        setTimeout(() => {
          block.style.borderColor = original;
        }, 800);
      });
    });
  });
})();

// --- Card entrance animation ---
(function () {
  const cards = document.querySelectorAll(".card");
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  // Add base style
  const style = document.createElement("style");
  style.textContent = `
    .card {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.4s ease, transform 0.4s ease, border-color 0.2s, box-shadow 0.2s;
    }
    .card.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .main-nav a.active {
      background: rgba(124,106,247,0.15);
      color: #a78bfa;
    }
  `;
  document.head.appendChild(style);

  cards.forEach((card) => observer.observe(card));
})();

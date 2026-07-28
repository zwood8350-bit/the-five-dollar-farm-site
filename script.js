/* ============================================
   THE FIVE DOLLAR FARM — shared script
   ============================================ */

/* -------------------------------------------
   PRODUCE LIST
   Edit this array to add, remove, or change
   what's for sale. Every item is $5 flat —
   that's the whole idea! "season" is just a
   label shown on the card, it doesn't hide
   or show anything automatically.
------------------------------------------- */
const PRODUCE_ITEMS = [
  {
    emoji: "🍅",
    name: "Tomatoes",
    unit: "1 pint",
    desc: "Sun-ripened and picked the same morning. Great for salads or sandwiches.",
    season: "Summer"
  },
  {
    emoji: "🥒",
    name: "Cucumbers",
    unit: "bundle of 3",
    desc: "Crisp and cool. Perfect for snacking or slicing into salads.",
    season: "Summer"
  },
  {
    emoji: "🫑",
    name: "Bell Peppers",
    unit: "3 peppers",
    desc: "Sweet and crunchy, mixed colors depending on what's ready.",
    season: "Summer"
  },
  {
    emoji: "🥬",
    name: "Lettuce",
    unit: "2 heads",
    desc: "Fresh-cut leafy greens, grown without any sprays.",
    season: "Spring & Fall"
  },
  {
    emoji: "🫘",
    name: "Green Beans",
    unit: "1 bag",
    desc: "Snapped fresh and ready to steam, roast, or eat raw.",
    season: "Summer"
  },
  {
    emoji: "🧄",
    name: "Garlic",
    unit: "4 bulbs",
    desc: "Hung to cure for extra flavor. Keeps for weeks in your pantry.",
    season: "Late Summer"
  },
  {
    emoji: "🌻",
    name: "Sunflower Bouquet",
    unit: "1 bunch",
    desc: "Cut fresh that morning. A cheerful table centerpiece.",
    season: "Summer & Fall"
  },
  {
    emoji: "🎃",
    name: "Mini Pumpkins",
    unit: "set of 2",
    desc: "Perfect for porch steps or a fall windowsill.",
    season: "Fall"
  }
];

/* -------------------------------------------
   Mobile nav toggle
------------------------------------------- */
function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

/* -------------------------------------------
   Scroll reveal
------------------------------------------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/* -------------------------------------------
   Render produce grid (produce.html)
------------------------------------------- */
function renderProduceGrid() {
  const grid = document.querySelector("#produce-grid");
  if (!grid) return;

  grid.innerHTML = PRODUCE_ITEMS.map(
    (item, i) => `
    <article class="crate-card reveal" style="transition-delay:${i * 60}ms">
      <div class="stamp stamp-card" aria-hidden="true">
        <span class="price">$5</span>
      </div>
      <div class="crate-emoji" aria-hidden="true">${item.emoji}</div>
      <h3>${item.name}</h3>
      <div class="unit">${item.unit}</div>
      <p class="desc">${item.desc}</p>
      <span class="season-tag">${item.season}</span>
    </article>
  `
  ).join("");

  setupReveal();
}

/* -------------------------------------------
   Render produce checkboxes (order.html)
------------------------------------------- */
function renderOrderCheckboxes() {
  const wrap = document.querySelector("#produce-checkboxes");
  if (!wrap) return;

  wrap.innerHTML = PRODUCE_ITEMS.map(
    (item) => `
    <label class="checkbox-item">
      <input type="checkbox" name="items" value="${item.name} (${item.unit}) - $5" />
      <span>${item.emoji} ${item.name} <small>— $5</small></span>
    </label>
  `
  ).join("");
}

/* -------------------------------------------
   Order form submit handling
   NOTE: This is a starter-level form. It does
   not send data anywhere yet — it just shows a
   confirmation message. To actually receive
   orders, connect it to a Google Sheet the same
   way Task Force's site is set up (Google Form
   or Apps Script endpoint), or swap in your own
   backend.
------------------------------------------- */
function setupOrderForm() {
  const form = document.querySelector("#order-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name").value.trim();
    const contact = form.querySelector("#contact").value.trim();
    const checked = form.querySelectorAll('input[name="items"]:checked');

    if (!name || !contact) {
      status.textContent = "Please fill in your name and a way to reach you.";
      status.className = "error";
      status.focus();
      return;
    }

    if (checked.length === 0) {
      status.textContent = "Please pick at least one item from the produce list.";
      status.className = "error";
      return;
    }

    status.textContent =
      "Thanks for your order, " +
      name +
      "! Noah will reach out to " +
      contact +
      " soon to confirm pickup and payment.";
    status.className = "success";
    form.reset();
    status.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* -------------------------------------------
   Init
------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  renderProduceGrid();
  renderOrderCheckboxes();
  setupOrderForm();
  setupReveal();
});

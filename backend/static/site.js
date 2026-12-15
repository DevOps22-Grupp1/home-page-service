// The small behaviours that used to be inline JavaScript in the templates (onchange=, onclick=,
// <script> blocks). Here instead, so the page's Content-Security-Policy can forbid inline script.
// Loaded with defer from both designs' base templates; each part does nothing on pages without
// its elements.
(() => {
  // A select that submits its form when changed: currency, category, sort order, design
  document.querySelectorAll("select[data-autosubmit]").forEach((select) => {
    select.addEventListener("change", () => select.form && select.form.submit());
  });

  // A link that asks first (deleting a product in the admin)
  document.querySelectorAll("a[data-confirm]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!window.confirm(link.dataset.confirm)) event.preventDefault();
    });
  });

  // Classic design: the menu button on small screens
  document.querySelectorAll("[data-nav-toggle]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const nav = document.querySelector(".navbar");
      if (nav) nav.className = nav.className === "navbar" ? "navbar responsive" : "navbar";
    });
  });

  // Modern cart: the pre-ticked "protection" changes the total; the shaming button unticks it
  const protection = document.getElementById("protection");
  const total = document.getElementById("total");
  if (protection && total) {
    const show = () => {
      total.textContent = protection.checked ? total.dataset.with : total.dataset.without;
    };
    protection.addEventListener("change", show);
    document.querySelectorAll("[data-protection-off]").forEach((button) => {
      button.addEventListener("click", () => {
        protection.checked = false;
        show();
      });
    });
  }

  // False urgency (a trick on purpose): every countdown starts over when it reaches zero
  document.querySelectorAll(".countdown").forEach((el) => {
    const start = Number(el.dataset.seconds) || 299;
    let left = start;
    setInterval(() => {
      left = left > 0 ? left - 1 : start;
      el.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    }, 1000);
  });

  // Reveal the tricks: number each trick on the page and list only those in the panel
  if (document.body.classList.contains("reveal")) {
    const order = [];
    document.querySelectorAll("main [data-trick]").forEach((el) => {
      const key = el.dataset.trick;
      if (!order.includes(key)) order.push(key);
      const tag = document.createElement("span");
      tag.className = "trick-tag";
      tag.textContent = order.indexOf(key) + 1;
      tag.setAttribute("aria-hidden", "true");
      el.appendChild(tag);
    });
    const list = document.querySelector(".trick-list");
    if (list) {
      list.querySelectorAll("li").forEach((li) => { li.hidden = !order.includes(li.dataset.key); });
      order.forEach((key) => list.appendChild(list.querySelector('li[data-key="' + key + '"]')));
    }
    const none = document.querySelector(".trick-none");
    if (none) none.hidden = order.length > 0;
  }
})();

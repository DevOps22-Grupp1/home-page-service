// The server page (modern design): new numbers every 10 seconds without reloading, and the
// "Run the checks" button. The two addresses come from the script tag's data-* attributes
// (filled by url_for in the template), so no inline script is needed.
(() => {
  const urls = document.currentScript.dataset;

  async function refresh() {
    const data = await fetch(urls.statusUrl).then((r) => r.json()).catch(() => null);
    if (!data) return;
    document.getElementById("checked").textContent = "Checked " + data.checked + " UTC.";
    for (const s of data.services) {
      const card = document.querySelector('[data-service="' + s.name + '"]');
      if (!card) continue;
      card.classList.toggle("is-up", s.up);
      card.classList.toggle("is-down", !s.up);
      card.querySelector(".status-pill").textContent = s.up ? "Up" : "Down";
      card.querySelector(".ms").textContent = s.ms ?? "–";
      card.querySelector(".uptime").textContent = s.uptime ?? "–";
      card.querySelector(".samples").textContent = s.samples;
      card.querySelector("polyline").setAttribute("points", s.points);
    }
  }
  setInterval(refresh, 10000);

  const button = document.getElementById("run-checks");
  const list = document.getElementById("check-list");
  if (!button || !list) return;
  button.addEventListener("click", async () => {
    button.disabled = true;
    list.replaceChildren(Object.assign(document.createElement("li"), { textContent: "Running…" }));
    const data = await fetch(urls.checksUrl).then((r) => r.json()).catch(() => null);
    list.replaceChildren();
    for (const c of (data ? data.checks : [{ name: "The checks", ok: false, detail: "no answer", ms: 0 }])) {
      const li = document.createElement("li");
      li.className = c.ok ? "check-ok" : "check-fail";
      li.textContent = (c.ok ? "✓ " : "✗ ") + c.name + " — " + c.detail + " (" + c.ms + " ms)";
      list.appendChild(li);
    }
    button.disabled = false;
  });
})();

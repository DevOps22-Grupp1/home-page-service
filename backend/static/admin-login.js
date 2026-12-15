// Admin login (both designs): asks for the magic link, then asks the server every two seconds
// whether it has been approved in Telegram. The three addresses come from the script tag's
// data-* attributes (the template fills them with url_for), so no inline script is needed.
(() => {
  const urls = document.currentScript.dataset;
  const statusEl = document.getElementById("status");
  const send = document.getElementById("send");
  if (!statusEl || !send) return;

  send.addEventListener("click", async () => {
    send.disabled = true;
    statusEl.textContent = "Sending...";
    const res = await fetch(urls.requestUrl, { method: "POST" });
    if (res.status === 429) {
      statusEl.textContent = "A link was sent less than a minute ago. Wait a little and try again.";
      send.disabled = false;
      return;
    }
    if (!res.ok) {
      statusEl.textContent = "Could not send the link. Try again later.";
      send.disabled = false;
      return;
    }
    statusEl.textContent = "Link sent. Approve it in Telegram...";
    const started = Date.now();
    const timer = setInterval(async () => {
      // The link is valid for a few minutes; stop asking after five
      if (Date.now() - started > 5 * 60 * 1000) {
        clearInterval(timer);
        statusEl.textContent = "The link was not approved in time. Send a new one.";
        send.disabled = false;
        return;
      }
      const check = await fetch(urls.statusUrl);
      const data = await check.json().catch(() => ({}));
      if (data.authenticated) {
        clearInterval(timer);
        window.location.href = urls.doneUrl;
      }
    }, 2000);
  });
})();

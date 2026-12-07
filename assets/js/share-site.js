document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("#copy-site-link");
  const status = document.querySelector("#copy-site-status");
  if (!button) return;

  let statusTimer;

  function showTemporaryStatus(message) {
    if (!status) return;

    status.textContent = message;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      status.textContent = "";
    }, 2000);
  }

  button.addEventListener("click", async () => {
    const url = button.dataset.shareUrl;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }

      showTemporaryStatus("Site link copied to clipboard.");
    } catch {
      showTemporaryStatus("Could not copy the link. Please copy it from the address bar.");
    }
  });
});
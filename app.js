(function () {
  const config = window.PASSADU_CARD_CONFIG || {};
  const GAS_URL = config.GAS_URL || "";
  const frame = document.getElementById("gasFrame");
  const installBtn = document.getElementById("installBtn");
  const reloadBtn = document.getElementById("reloadBtn");
  const openBtn = document.getElementById("openBtn");
  const retryBtn = document.getElementById("retryBtn");
  const openDirectBtn = document.getElementById("openDirectBtn");
  const offlinePanel = document.getElementById("offlinePanel");

  function setFrameUrl() {
    if (!GAS_URL) {
      offlinePanel.classList.remove("hidden");
      return;
    }
    const sep = GAS_URL.includes("?") ? "&" : "?";
    frame.src = GAS_URL + sep + "pwa=1&t=" + Date.now();
  }

  function reloadApp() {
    offlinePanel.classList.add("hidden");
    setFrameUrl();
  }

  function openDirect() {
    if (GAS_URL) window.open(GAS_URL, "_blank", "noopener,noreferrer");
  }

  reloadBtn.addEventListener("click", reloadApp);
  openBtn.addEventListener("click", openDirect);
  retryBtn.addEventListener("click", reloadApp);
  openDirectBtn.addEventListener("click", openDirect);

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    installBtn.classList.remove("hidden");
  });

  installBtn.addEventListener("click", async function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add("hidden");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function (err) {
        console.warn("Service worker registration failed:", err);
      });
    });
  }

  frame.addEventListener("error", function () {
    offlinePanel.classList.remove("hidden");
  });

  setFrameUrl();
})();

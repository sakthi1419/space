document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("status");
  if (statusEl) {
    statusEl.textContent = "Station systems online. Ready for investigation.";
  }
  console.log("Space Station Mystery initialized.");
});

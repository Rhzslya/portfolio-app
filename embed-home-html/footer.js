(() => {
  const siteFooter = document.querySelector(".site-footer");
  if (!siteFooter || siteFooter.dataset.footerReady === "true") return;

  siteFooter.dataset.footerReady = "true";
  const footerToggle = document.createElement("button");
  footerToggle.className = "footer-toggle";
  footerToggle.type = "button";
  footerToggle.setAttribute("aria-expanded", "true");
  footerToggle.setAttribute("aria-label", "Close footer");
  footerToggle.innerHTML =
    '<span class="footer-toggle-icon" aria-hidden="true">⌃</span>';
  siteFooter.prepend(footerToggle);

  function syncFooterLanguage() {
    const isIndonesian = document.documentElement.lang === "id";
    const labels = siteFooter.querySelectorAll(".footer-label");
    if (labels[0])
      labels[0].textContent = isIndonesian ? "Teknologi" : "Tech Stack";
    if (labels[1])
      labels[1].textContent = isIndonesian ? "Terhubung" : "Connect";
  }

  function setFooterState(isOpen) {
    siteFooter.classList.toggle("is-open", isOpen);
    footerToggle.setAttribute("aria-expanded", String(isOpen));
    footerToggle.setAttribute(
      "aria-label",
      isOpen ? "Close footer" : "Open footer",
    );
    siteFooter.querySelectorAll("a").forEach((link) => {
      link.tabIndex = isOpen ? 0 : -1;
    });
  }

  setFooterState(true);
  syncFooterLanguage();
  new MutationObserver(syncFooterLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  document
    .querySelectorAll(".language-button")
    .forEach((button) =>
      button.addEventListener("click", () => setTimeout(syncFooterLanguage, 0)),
    );
  footerToggle.addEventListener("click", () => {
    setFooterState(!siteFooter.classList.contains("is-open"));
  });
})();

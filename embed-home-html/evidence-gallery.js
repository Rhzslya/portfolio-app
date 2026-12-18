(() => {
  if (typeof copy !== "undefined") {
    Object.assign(copy.en, {
      evidenceLabel: "Evidence",
      supportingFileLabel: "Supporting File",
      evidenceMediaLabel: "Evidence Photo / Screenshot",
    });
    Object.assign(copy.id, {
      evidenceLabel: "Bukti",
      supportingFileLabel: "File Pendukung",
      evidenceMediaLabel: "Foto / Screenshot Bukti",
    });
  }

  const employeeEvidence = [
    [
      "assets/work-scope/t1-2.png",
      "assets/work-scope/t1-3.png",
      "assets/work-scope/t1-4.png",
    ],
    ["assets/work-scope/t2-1.png", "assets/work-scope/t2-2.png"],
    [
      "assets/work-scope/t3-1.png",
      "assets/work-scope/t3-2.png",
      "assets/work-scope/t3-3.png",
      "assets/work-scope/t3-4.png",
    ],
  ];

  const crossUnitEvidence = [["assets/cross-unit/cross-unit-central.png"], []];

  const otherEvidence = [
    ["assets/others/family-day.jpg"],
    ["assets/others/handball.jpg"],
  ];

  const professionalEvidence = [
    ["assets/professional-development/rust-programming-course-certificate.png"],
    ["assets/professional-development/fundamental-network-engineer.png"],
    ["assets/professional-development/google-certificate.png"],
  ];

  const profileEvidence = [
    [
      "assets/evidence/central-database-dashboard.png",
      "assets/evidence/evidence-mws-code.png",
      "assets/evidence/evidence-mws-github.png",
    ],
    [
      "assets/achievements/mws-hub.png",
      "assets/evidence/evidence-mws-login.png",
    ],
    [
      "assets/achievements/unified-sso.png",
      "assets/evidence/evidence-mws-login.png",
    ],
    ["assets/achievements/learnspace.png"],
  ];

  const employeeDetailLabels = {
    projects: "contributionLabel",
    others: "responsibilityLabel",
    development: "applicationLabel",
    appreciation: "recognitionLabel",
  };

  const dynamicDetailTranslations = {
    en: {
      contributionLabel: "Contribution",
      responsibilityLabel: "Responsibility",
      applicationLabel: "Application",
      recognitionLabel: "Recognition",
    },
    id: {
      contributionLabel: "Kontribusi",
      responsibilityLabel: "Tanggung Jawab",
      applicationLabel: "Penerapan",
      recognitionLabel: "Pengakuan",
    },
  };

  const syncDynamicDetailLabels = () => {
    const language = document.documentElement.lang === "id" ? "id" : "en";
    document.querySelectorAll("[data-dynamic-i18n]").forEach((element) => {
      element.textContent =
        dynamicDetailTranslations[language][element.dataset.dynamicI18n];
    });
    document.querySelectorAll(".employee-evidence-media").forEach((element) => {
      if (element.classList.contains("no-evidence")) return;
      const label =
        language === "id"
          ? "Foto / Screenshot Bukti"
          : "Evidence Photo / Screenshot";
      const image = element.querySelector("img");
      if (image) {
        element.setAttribute("aria-label", `${label} preview`);
        image.alt = `${label} preview`;
      } else {
        element.textContent = label;
      }
    });
  };

  document
    .querySelectorAll(".employee-card:not(.responsibility-card)")
    .forEach((card) => {
      const panelType = card.closest(".employee-panel")?.dataset.employeePanel;
      if (!panelType || !employeeDetailLabels[panelType]) return;

      card.classList.add("responsibility-card");
      const paragraph = card.querySelector(":scope > p");
      if (!paragraph) return;

      const details = document.createElement("div");
      details.className = "responsibility-details";
      const detail = document.createElement("div");
      const label = document.createElement("span");
      label.className = "detail-label";
      label.dataset.dynamicI18n = employeeDetailLabels[panelType];
      label.textContent =
        dynamicDetailTranslations.en[employeeDetailLabels[panelType]];
      paragraph.replaceWith(details);
      detail.append(label, paragraph);
      details.append(detail);
    });

  document
    .querySelectorAll(".language-button")
    .forEach((button) =>
      button.addEventListener("click", () =>
        setTimeout(syncDynamicDetailLabels, 0),
      ),
    );
  syncDynamicDetailLabels();

  document
    .querySelectorAll(".employee-panel .employee-evidence")
    .forEach((container) => {
      const cards = [...container.querySelectorAll(":scope > .employee-card")];
      if (cards.length < 2) return;

      container.classList.add("employee-evidence-paged");
      let currentIndex = 0;
      const pagination = document.createElement("div");
      pagination.className = "employee-evidence-pagination is-visible";
      pagination.setAttribute("aria-label", "Evidence card navigation");
      pagination.innerHTML = `<button type="button" aria-label="Previous evidence card">‹</button><span>01 / ${String(cards.length).padStart(2, "0")}</span><button type="button" aria-label="Next evidence card">›</button>`;
      container.insertAdjacentElement("afterend", pagination);

      const renderCards = () => {
        cards.forEach((card, index) =>
          card.classList.toggle("is-active", index === currentIndex),
        );
        pagination.querySelector("span").textContent =
          `${String(currentIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
      };
      pagination
        .querySelector("button:first-child")
        .addEventListener("click", () => {
          currentIndex = (currentIndex - 1 + cards.length) % cards.length;
          renderCards();
        });
      pagination
        .querySelector("button:last-child")
        .addEventListener("click", () => {
          currentIndex = (currentIndex + 1) % cards.length;
          renderCards();
        });
      renderCards();
    });

  function setupGallery({
    modal,
    media,
    cards,
    imageSets,
    imageId,
    counterId,
    previousId,
    nextId,
    label,
  }) {
    if (!modal || !media || !cards.length) return;

    let currentImages = [];
    let currentIndex = 0;

    const render = () => {
      const image = media.querySelector(`#${imageId}`);
      const counter = media.querySelector(`#${counterId}`);
      const previous = media.querySelector(`#${previousId}`);
      const next = media.querySelector(`#${nextId}`);
      const hasGallery = currentImages.length > 1;

      if (image) {
        image.src = currentImages[currentIndex] || "";
        image.alt = `${label} ${currentIndex + 1}`;
        image.hidden = !currentImages.length;
      }
      media
        .querySelector(".modal-gallery-label")
        ?.toggleAttribute("hidden", Boolean(currentImages.length));
      if (counter)
        counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(currentImages.length || 1).padStart(2, "0")}`;
      previous?.classList.toggle("is-visible", hasGallery);
      next?.classList.toggle("is-visible", hasGallery);
      counter?.classList.toggle("is-visible", hasGallery);
    };

    const show = (index) => {
      currentIndex = (index + currentImages.length) % currentImages.length;
      render();
    };

    cards.forEach((card, cardIndex) => {
      const preview = card.querySelector(".employee-evidence-media");
      const previewImages = imageSets[cardIndex] || [];
      if (preview && previewImages.length) {
        preview.innerHTML = `<img src="${previewImages[0]}" alt="${label} preview" />`;
        preview.setAttribute("aria-label", `${label} preview`);

        const dots = document.createElement("div");
        dots.className = "employee-evidence-dots";
        dots.setAttribute("aria-label", "Evidence photo pagination");
        dots.innerHTML = previewImages
          .map(
            (_, index) =>
              `<button type="button" aria-label="Show evidence photo ${index + 1}" class="${index === 0 ? "is-active" : ""}"></button>`,
          )
          .join("");
        preview.insertAdjacentElement("afterend", dots);

        let previewIndex = 0;
        let previewTimer;
        const updatePreview = (index) => {
          previewIndex = (index + previewImages.length) % previewImages.length;
          const image = preview.querySelector("img");
          if (!image) return;
          image.src = previewImages[previewIndex];
          dots
            .querySelectorAll("button")
            .forEach((dot, dotIndex) =>
              dot.classList.toggle("is-active", dotIndex === previewIndex),
            );
        };
        const startPreview = () => {
          if (previewImages.length < 2) return;
          clearInterval(previewTimer);
          previewTimer = setInterval(
            () => updatePreview(previewIndex + 1),
            3600,
          );
        };
        const pausePreview = () => clearInterval(previewTimer);
        dots.addEventListener("click", (event) => {
          const dot = event.target.closest("button");
          if (!dot) return;
          event.stopPropagation();
          updatePreview([...dots.children].indexOf(dot));
          startPreview();
        });
        let pointerStartX = null;
        preview.addEventListener("pointerdown", (event) => {
          pointerStartX = event.clientX;
        });
        preview.addEventListener("pointerup", (event) => {
          if (
            pointerStartX === null ||
            Math.abs(event.clientX - pointerStartX) < 30
          )
            return;
          event.stopPropagation();
          updatePreview(
            previewIndex + (event.clientX < pointerStartX ? 1 : -1),
          );
          startPreview();
          pointerStartX = null;
        });
        preview.addEventListener("mouseenter", pausePreview);
        preview.addEventListener("mouseleave", startPreview);
        startPreview();
      }
      card.addEventListener("click", () => {
        currentImages = imageSets[cardIndex] || [];
        media.dataset.activeGallery = label;
        if (!currentImages.length) {
          const fallback = card.querySelector("img")?.getAttribute("src");
          if (fallback) currentImages = [fallback];
        }
        currentIndex = 0;
        if (!media.querySelector(`#${imageId}`)) {
          media.innerHTML = `<div class="modal-gallery-frame"><span class="modal-gallery-label">${label}</span><img id="${imageId}" alt="" /></div><button class="modal-gallery-arrow modal-gallery-prev" id="${previousId}" type="button" aria-label="Previous evidence photo">‹</button><button class="modal-gallery-arrow modal-gallery-next" id="${nextId}" type="button" aria-label="Next evidence photo">›</button><span class="modal-gallery-counter" id="${counterId}">01 / 01</span>`;
        }
        render();
      });
    });

    media.addEventListener("click", (event) => {
      if (media.dataset.activeGallery !== label) return;
      if (event.target.closest(`#${previousId}`)) show(currentIndex - 1);
      if (event.target.closest(`#${nextId}`)) show(currentIndex + 1);
    });
  }

  setupGallery({
    modal: document.getElementById("employee-evidence-modal"),
    media: document.getElementById("employee-modal-media"),
    cards: [...document.querySelectorAll(".responsibility-card")],
    imageSets: employeeEvidence,
    imageId: "employee-modal-image",
    counterId: "employee-modal-counter",
    previousId: "employee-modal-prev",
    nextId: "employee-modal-next",
    label: "Evidence photo",
  });

  setupGallery({
    modal: document.getElementById("employee-evidence-modal"),
    media: document.getElementById("employee-modal-media"),
    cards: [
      ...document.querySelectorAll(
        '[data-employee-panel="projects"] .employee-card',
      ),
    ],
    imageSets: crossUnitEvidence,
    imageId: "employee-modal-image",
    counterId: "employee-modal-counter",
    previousId: "employee-modal-prev",
    nextId: "employee-modal-next",
    label: "Cross-unit evidence photo",
  });

  setupGallery({
    modal: document.getElementById("employee-evidence-modal"),
    media: document.getElementById("employee-modal-media"),
    cards: [
      ...document.querySelectorAll(
        '[data-employee-panel="others"] .employee-card',
      ),
    ],
    imageSets: otherEvidence,
    imageId: "employee-modal-image",
    counterId: "employee-modal-counter",
    previousId: "employee-modal-prev",
    nextId: "employee-modal-next",
    label: "Other activity evidence photo",
  });

  setupGallery({
    modal: document.getElementById("employee-evidence-modal"),
    media: document.getElementById("employee-modal-media"),
    cards: [
      ...document.querySelectorAll(
        '[data-employee-panel="development"] .employee-card',
      ),
    ],
    imageSets: professionalEvidence,
    imageId: "employee-modal-image",
    counterId: "employee-modal-counter",
    previousId: "employee-modal-prev",
    nextId: "employee-modal-next",
    label: "Professional development evidence photo",
  });

  setupGallery({
    modal: document.getElementById("achievement-modal"),
    media: document.getElementById("achievement-modal-media"),
    cards: [...document.querySelectorAll(".achievement-slide")],
    imageSets: profileEvidence,
    imageId: "achievement-modal-image",
    counterId: "achievement-modal-counter",
    previousId: "achievement-modal-prev",
    nextId: "achievement-modal-next",
    label: "Project media",
  });

  [...document.querySelectorAll(".achievement-slide")].forEach(
    (card, cardIndex) => {
      const preview = card.querySelector(".achievement-media-button");
      const previewImage = preview?.querySelector("img");
      const previewImages = profileEvidence[cardIndex] || [];
      if (!preview || !previewImage || previewImages.length < 2) return;

      const dots = document.createElement("div");
      dots.className = "achievement-evidence-dots";
      dots.setAttribute("aria-label", "Project media pagination");
      dots.innerHTML = previewImages
        .map(
          (_, index) =>
            `<button type="button" aria-label="Show project media ${index + 1}" class="${index === 0 ? "is-active" : ""}"></button>`,
        )
        .join("");
      preview.insertAdjacentElement("afterend", dots);

      let previewIndex = 0;
      let previewTimer;
      const updatePreview = (index) => {
        previewIndex = (index + previewImages.length) % previewImages.length;
        previewImage.src = previewImages[previewIndex];
        dots
          .querySelectorAll("button")
          .forEach((dot, dotIndex) =>
            dot.classList.toggle("is-active", dotIndex === previewIndex),
          );
      };
      const startPreview = () => {
        clearInterval(previewTimer);
        previewTimer = setInterval(() => updatePreview(previewIndex + 1), 3600);
      };
      const pausePreview = () => clearInterval(previewTimer);

      dots.addEventListener("click", (event) => {
        const dot = event.target.closest("button");
        if (!dot) return;
        event.stopPropagation();
        updatePreview([...dots.children].indexOf(dot));
        startPreview();
      });
      preview.addEventListener("mouseenter", pausePreview);
      preview.addEventListener("mouseleave", startPreview);
      startPreview();
    },
  );
})();

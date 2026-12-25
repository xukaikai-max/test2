(function () {
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll(".video-card");
  const modal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalThumb = document.getElementById("modal-thumb");
  const form = document.getElementById("cta-form");
  const hint = document.getElementById("form-hint");
  const phone = document.getElementById("phone");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      const filter = chip.getAttribute("data-filter");
      chips.forEach(function (item) {
        item.classList.toggle("is-active", item === chip);
      });
      cards.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-cat") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      modalTitle.textContent = card.getAttribute("data-title") || "短片预览";
      modalDesc.textContent = card.getAttribute("data-desc") || "";
      const thumb = card.querySelector(".video-thumb");
      modalThumb.style.background = thumb ? getComputedStyle(thumb).backgroundImage : "";
      if (thumb) {
        modalThumb.className = "modal-thumb " + thumb.className.replace("video-thumb", "").trim();
      }
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const value = (phone.value || "").trim();
    if (!/^1\d{10}$/.test(value)) {
      hint.textContent = "请输入 11 位中国大陆手机号，仅用于演示校验。";
      hint.className = "form-hint is-error";
      return;
    }
    hint.textContent = "演示成功：下载链接已生成（不会发送真实短信）。";
    hint.className = "form-hint is-ok";
  });
})();

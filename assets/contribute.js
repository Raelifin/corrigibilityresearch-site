const inquiryVisual = document.querySelector("[data-inquiry-visual]");

if (inquiryVisual) {
  const frame = inquiryVisual.querySelector(".alignment-frame");
  const explanation = inquiryVisual.querySelector("[data-inquiry-explanation]");
  const buttons = [...inquiryVisual.querySelectorAll("[data-inquiry-mode]")];
  const categories = [...inquiryVisual.querySelectorAll("[data-inquiry-category]")];
  const explanations = {
    approach: "Start with an alignment approach and investigate what desirable properties it can produce.",
    property: "Start with a desirable property and investigate what approaches can produce it."
  };

  function setInquiryMode(mode) {
    frame.dataset.activeFraming = mode;
    explanation.textContent = explanations[mode];

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.inquiryMode === mode));
    }

    for (const category of categories) {
      category.classList.toggle("is-start", category.dataset.inquiryCategory === mode);
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => setInquiryMode(button.dataset.inquiryMode));
  }
}

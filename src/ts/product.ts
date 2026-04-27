export function initProductPage() {
  initTabs();
  initReviewForm();
}

function initTabs() {
  const tabs = document.querySelectorAll<HTMLLIElement>(".tabs li");
  const panels = document.querySelectorAll<HTMLElement>(".tab-panel");

  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      panels.forEach(p => p.classList.remove("active"));
      if (target) {
        document.getElementById(target)?.classList.add("active");
      }
    });
  });
}

function initReviewForm() {
  const form = document.querySelector<HTMLFormElement>(".review-form");
  const successMsg = document.querySelector<HTMLElement>(".form-message--success");
  const errorMsg = document.querySelector<HTMLElement>(".form-message--error");

  if (!form || !successMsg || !errorMsg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isSuccess = true; // fake success

    successMsg.classList.remove("is-visible");
    errorMsg.classList.remove("is-visible");

    if (isSuccess) {
      successMsg.classList.add("is-visible");
      form.reset();
    } else {
      errorMsg.classList.add("is-visible");
    }
  });
}
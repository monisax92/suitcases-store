// switching between tabs
const tabs = document.querySelectorAll(".tabs li");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    
    panels.forEach(p => p.classList.remove("active"));
    document.getElementById(target!)?.classList.add("active");
  });
});

// on review submit
const form = document.querySelector(".review-form") as HTMLFormElement;
const successMsg = document.querySelector(".form-message--success")!;
const errorMsg = document.querySelector(".form-message--error")!;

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
import { showToast } from "./components/toast.js";

export function initContactPage() {
  initContactForm();
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>(".contact-form");
  if (!form) return;

  const nameInput = form.querySelector<HTMLInputElement>("#name")!;
  const emailInput = form.querySelector<HTMLInputElement>("#email")!;
  const topicInput = form.querySelector<HTMLInputElement>("#topic")!;
  const msgInput = form.querySelector<HTMLTextAreaElement>("#msg")!; 

  // real-time validation
  nameInput.addEventListener("input", () => validateInput(nameInput));
  emailInput.addEventListener("input", () => validateEmail(emailInput));
  topicInput.addEventListener("input", () => validateInput(topicInput));
  msgInput.addEventListener("input", () => validateInput(msgInput));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameValid = validateInput(nameInput);
    const emailValid = validateEmail(emailInput);
    const topicValid = validateInput(topicInput);
    const msgValid = validateInput(msgInput);

    const isValid = nameValid && emailValid && topicValid && msgValid;

    if (isValid) {
      showToast("Message sent successfully!", "success");
      form.reset();

      // remove all error states after reset
      [nameInput, emailInput, topicInput, msgInput].forEach(input =>
        input.classList.remove("error")
      );
    } else {
      showToast("Please fill all required fields correctly!", "error");
    }
  });
}

function validateInput(input: HTMLInputElement | HTMLTextAreaElement) {
  const valid = isNotEmpty(input.value);
  setError(input, !valid);
  return valid;
}

function validateEmail(input: HTMLInputElement) {
  const valid = isValidEmail(input.value);
  setError(input, !valid);
  return valid;
}

function setError(input: HTMLElement, hasError: boolean) {
  input.classList.toggle("error", hasError);
}

function isNotEmpty(value: string) {
  return value.trim().length > 0;
}

function isValidEmail(value: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim());
}
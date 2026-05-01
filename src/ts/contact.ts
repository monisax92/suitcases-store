import { showToast } from "./components/toast.js";

export function initContactPage() {
  initContactForm();
}

function initContactForm() {
  showToast("All good", "success");
  showToast("Sth bad", "error");
}
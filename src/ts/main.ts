// import {} from "./about.js";
// import "./cart.js";
// import "./catalog.js";
// import "./contact.js";
// import "./home.js";
import {initProductPage} from "./product.js";

initProductPage();

// activate login modal
// const user_icon = document.querySelector();




// toggle password visibility 
const input = document.querySelector<HTMLInputElement>("#password");
const toggle = document.querySelector(".password-field__toggle");

toggle?.addEventListener("click", () => {
  if (!input) return;

  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";
});
import {initLoginModal} from "./components/loginModal.js";
import {initHomePage} from "./home.js";
import {initAboutPage} from "./about.js";
import {initCartPage} from "./cart.js";
import {initCatalogPage} from "./catalog.js";
import {initContactPage} from "./contact.js";
import {initProductPage} from "./product.js";

const appPage = document.body.dataset.page;

initLoginModal();

switch (appPage) {
  case 'home':
    initHomePage();
    break;
  case 'about':
    initAboutPage();
    break;
  case 'cart':
    initCartPage();
    break;
  case 'catalog':
    initCatalogPage();
    break;
  case "contact":
    initContactPage();
    break;
  case 'product':
    initProductPage();
    break;
}

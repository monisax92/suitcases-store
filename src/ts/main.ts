import {initLoginModal} from "./components/loginModal.js";
import {updateCartCounter} from "./components/cartCounter.js";
import {initGoToCatalogBtns} from "./utils/goToCatalogBtns.js";
import {initHomePage} from "./home.js";
import {initAboutPage} from "./about.js";
import {initCartPage} from "./cart.js";
import {initCatalogPage} from "./catalog.js";
import {initContactPage} from "./contact.js";
import {initProductPage} from "./product-details.js";

const appPage = document.body.dataset.page;

initLoginModal();
updateCartCounter(0);
initGoToCatalogBtns();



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

import {initLoginModal} from "./components/loginModal.js";
import {updateCartCounter} from "./components/cartCounter.js";
import {initCatalogTabDropdown} from "./components/dropdown.js";
import {initGoToCatalogBtns} from "./utils/goToCatalogBtns.js";
import {initHomePage} from "./home.js";
import {initAboutPage} from "./about.js";
import {initCartPage} from "./cart.js";
import {initCatalogPage} from "./catalog.js";
import {initContactPage} from "./contact.js";
import {initProductPage} from "./product-details.js";
import {cart} from "./core/Cart.js";

const appPage = document.body.dataset.page;

initCatalogTabDropdown();
initLoginModal();
initGoToCatalogBtns();

cart.setOnChange(() => {
  updateCartCounter(cart.getCount());
});
updateCartCounter(cart.getCount());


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

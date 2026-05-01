import {cart} from "./core/Cart.js";
import {showToast} from "./components/toast.js";

export function initCartPage () {
  renderCartPage();

  cart.setOnChange(() => {
    renderCartPage();
  });

  initCartControls();
}

function renderCartPage() {
  const tbody = document.querySelector<HTMLTableSectionElement>(
    ".cart-table tbody"
  );

  if (!tbody) return;

  const items = cart.getItems();

  tbody.innerHTML = "";

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">Your cart is empty. Use the catalog to add new items.</td>
      </tr>
    `;
    updateSummary();
    return;
  }

  items.forEach(item => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td class="product-img">
        <img src="${item.product.imageUrl}" alt="product photo">
      </td>
      <td>${item.product.name}</td>
      <td>$${item.product.price}</td>
      <td>
        <div class="quantity">
          <button type="button" class="quantity-btn minus">−</button>
          <span class="quantity-value">${item.quantity}</span>
          <button type="button" class="quantity-btn plus">+</button>
        </div>
      </td>
      <td>$${item.product.price * item.quantity}</td>
      <td>
        <img src="../assets/icons/delete-icon.svg" class="delete-btn" alt="delete">
      </td>
    `;

    tr.querySelector(".minus")?.addEventListener("click", () => {
      cart.updateQuantity(
        item.product.id,
        item.quantity - 1,
        item.size,
        item.color
      );
    });

    tr.querySelector(".plus")?.addEventListener("click", () => {
      cart.updateQuantity(
        item.product.id,
        item.quantity + 1,
        item.size,
        item.color
      );
    });

    tr.querySelector(".delete-btn")?.addEventListener("click", () => {
      cart.removeProduct(item.product.id, item.size, item.color);
    });

    tbody.appendChild(tr);
  });

  updateSummary();
}

function updateSummary() {
  const subtotalEl = document.querySelector<HTMLElement>(
    ".checkout-table tbody tr:nth-child(1) td:last-child"
  );

  const discountRow = document.querySelector<HTMLElement>(
    ".checkout-table tbody tr:nth-child(2)"
  );

  const discountEl = discountRow?.querySelector<HTMLElement>("td:last-child");

  const shippingEl = document.querySelector<HTMLElement>(
    ".checkout-table tbody tr:nth-child(3) td:last-child"
  );

  const totalEl = document.querySelector<HTMLElement>(
    ".checkout-table tfoot td:last-child"
  );

  if (!subtotalEl || !discountRow || !discountEl || !shippingEl || !totalEl) return;

  const subtotal = cart.getTotalPrice();

  const discount = subtotal >= 3000 ? subtotal * 0.1 : 0;
  const shipping = subtotal > 0 ? 30 : 0;
  const total = subtotal - discount + shipping;

  subtotalEl.textContent = `$${subtotal}`;
  discountEl.textContent = `$${discount}`;
  shippingEl.textContent = `$${shipping}`;
  totalEl.textContent = `$${total}`;

  discountRow.style.display = discount > 0 ? "" : "none";
}

function initCartControls() {
  const clearBtn = document.querySelector(".btns-group .btn:last-child");
  const checkoutBtn = document.querySelector(".checkout .btn");

  clearBtn?.addEventListener("click", () => {
    cart.clear();
  });

  checkoutBtn?.addEventListener("click", () => {
    cart.clear();
    showToast("Thank you for your purchase.", "success");
  });
}

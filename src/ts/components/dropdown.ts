export function initCatalogTabDropdown() {
  const catalogLi = document.querySelectorAll("header nav ul li")[1] as HTMLElement;

  if (!catalogLi) return;

  const dropdown = document.createElement("div");
  dropdown.className = "catalog-dropdown";

  dropdown.innerHTML = `
    <ul>
      <li>Carry-ons</li>
      <li>Suitcases</li>
      <li>Luggage sets</li>
      <li>Kids' luggage</li>
    </ul>
  `;

  catalogLi.appendChild(dropdown);

  const open = () => {
    dropdown.classList.add("active");
  };

  const close = () => {
    dropdown.classList.remove("active");
  };

  catalogLi.addEventListener("mouseenter", open);
  catalogLi.addEventListener("mouseleave", close);
}
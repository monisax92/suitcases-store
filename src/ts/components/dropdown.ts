export function initCatalogTabDropdown() {
  const catalogLi = document.querySelectorAll("header nav ul li")[1] as HTMLElement;

  if (!catalogLi) return;

  // const catalogLink = catalogLi.querySelector("a") as HTMLElement;

  // create dropdown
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

  // let isOpen = false;

  const open = () => {
    dropdown.classList.add("active");
    // isOpen = true;
  };

  const close = () => {
    dropdown.classList.remove("active");
    // isOpen = false;
  };

  // desktop hover behavior
  catalogLi.addEventListener("mouseenter", open);
  catalogLi.addEventListener("mouseleave", close);

  // mobile fallback (click toggles)
  // catalogLink.addEventListener("click", (e) => {
  //   const isMobile = window.matchMedia("(max-width: 768px)").matches;
  //   if (!isMobile) return;

  //   e.preventDefault();

  //   isOpen ? close() : open();
  // });

  // close on outside click
  document.addEventListener("click", (e) => {
    if (!catalogLi.contains(e.target as Node)) {
      close();
    }
  });
}
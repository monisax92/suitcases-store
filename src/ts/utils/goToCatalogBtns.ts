export function initGoToCatalogBtns() {
  const goToCatalogBtns = document.querySelectorAll(".go-to-catalog");

  goToCatalogBtns.forEach(b => {
    b.addEventListener("click", () => {
      window.location.href = "/src/html/catalog.html";
    })
  })
}
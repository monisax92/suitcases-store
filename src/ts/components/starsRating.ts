const STAR_EMPTY = "/src/assets/icons/star-empty.svg";
const STAR_FULL = "/src/assets/icons/star-full.svg";
const STAR_BORDER = "/src/assets/icons/star-border.svg";

type InteractiveStars = {
  el: HTMLElement;
  reset: () => void;
};

export function createStarsRating(rating: number): HTMLElement {
  const container = document.createElement("div");
  container.className = "stars-rating";

  const normalized = normalizeRating(rating);

  for (let i = 1; i <= 5; i++) {
    const img = document.createElement("img");
    img.src = i <= normalized ? STAR_FULL : STAR_EMPTY;
    img.alt = "star";
    container.appendChild(img);
  }

  return container;
}

export function createInteractiveStars(initialValue = 0): InteractiveStars {
  const container = document.createElement("div");
  container.className = "stars-rating stars-rating--interactive";

  let currentValue = initialValue;

  const stars: HTMLImageElement[] = [];

  function render(value: number) {
    stars.forEach((star, index) => {
      star.src = index < value ? STAR_FULL : STAR_BORDER;
    });
  }

  for (let i = 1; i <= 5; i++) {
    const img = document.createElement("img");
    img.src = STAR_BORDER;
    img.alt = "star";

    // set value on click
    img.addEventListener("click", () => {
      currentValue = i;
      render(currentValue);
    });

    stars.push(img);
    container.appendChild(img);
  }

  // initial render
  if (initialValue > 0) {
    render(initialValue);
  }

  return {
    el: container,
    reset: () => {
      render(0);
    }
  };
}

function normalizeRating(value: number): number {
  if (value < 1) return 1;
  if (value > 5) return 5;

  return Math.round(value);
}

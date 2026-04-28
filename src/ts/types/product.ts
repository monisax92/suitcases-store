type ProductBlock = "You May Also Like" | "New Products Arrival" | "Selected Products";

type Category = "carry-ons" | "suitcases" | "luggage sets" | "kids' luggage";

type Color = "red" | "blue" | "green" | "black" | "grey" | "yellow" | "pink";

type Size = "S" | "M" | "L" | "XL" | "S-L" | "S, M, XL";

export type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: Category;
  color: Color;
  size: Size;
  salesStatus: boolean;
  rating: number;
  popularity: number;
  blocks: ProductBlock[];
};
# BEST SHOP
Multi-page suitcase e-shop built using HTML, SASS, and TypeScript.

**[Live demo](https://best-shop-three.vercel.app)**

[<img width="1574" height="874" alt="best-shop" src="https://github.com/user-attachments/assets/7cac9506-6bb2-4966-b8e2-42b0f1bb06d6" />](https://best-shop-three.vercel.app)

## Setup

1. Install dependencies:

```
npm install
```
2. Compile and launch the project:
```
npm run dev
```
This command runs TypeScript compilation and SASS compilation in parallel using `concurrently`, allowing both processes to run simultaneously under a single development command.


## Comments

* Cart merging logic uses product `id` instead of product `name`. Although requirements mention merging by `name`, `id` was used as a unique identifier to prevent incorrect merging of different products that may share the same `name` but differ in other attributes (e.g. `price` or `imageURL`).

* The `salesStatus` field is used for UI labeling only. Pricing discounts are applied globally based on cart total, as specified in requirements.

* Search functionality performs a case-insensitive partial match on product `name` within local JSON data. In case of multiple matches, the first matching product is used for redirection to the Product Details page.

* A reusable Toast component was implemented for user feedback (e.g. "Product not found", "Thank you for your purchase.").

* To maintain usability on mobile devices, the cart table is wrapped in a scrollable container. This allows horizontal scrolling only within the table, ensuring the overall page layout remains responsive without global overflow.

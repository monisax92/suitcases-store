# BEST SHOP
Multi-page suitcase e-shop built using HTML, SASS, and TypeScript.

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
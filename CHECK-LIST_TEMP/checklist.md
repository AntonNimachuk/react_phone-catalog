# Phone Catalog — Progress Checklist

Mark items with `[x]` when done. Leave as `[ ]` when not done.

---

## Project structure

- [ ] Put components into `src/components`
- [ ] Each component is a folder with `index.ts`, `ComponentName.tsx`, `ComponentName.module.scss`
- [ ] Use CSS Modules
- [ ] Keep `.module.scss` files together with their components
- [ ] Advanced structure: `src/modules` with per-page modules (`HomePage`, `CartPage`, etc.)
- [ ] `shared` folder for content shared between modules
- [ ] Inside each module: own `components` folder (+ optional `hooks`, `constants`, etc.)

---

## Layout & global UI

- [ ] Sticky header with logo, navigation, favorites, and cart
- [ ] Footer with link to the GitHub repo
- [ ] Footer “Back to top” button
- [ ] Footer content limited to the same width as the page content
- [ ] Back to top scrolls smoothly
- [ ] NotFoundPage with text “Page not found” for unknown URLs
- [ ] Link to HomePage on NotFoundPage
- [ ] All hover effects are smooth
- [ ] Scale all image links by 10% on hover
- [ ] Form elements and icons match the UI Kit

---

## Home page (`/`)

- [ ] Home page available at `/`
- [ ] `<h1>Product Catalog</h1>` is visually hidden
- [ ] PicturesSlider with own/custom images
- [ ] PicturesSlider auto-changes every 5 seconds
- [ ] Next after last image shows the first image
- [ ] Dashes at the bottom choose an exact picture
- [ ] Hot prices: ProductsSlider with discounted products (biggest absolute discount first)
- [ ] Hot prices: `<` / `>` buttons scroll products
- [ ] Shop by category: links to `/phones`, `/tablets`, `/accessories`
- [ ] Brand new: ProductsSlider with newest products by `year`

---

## Product pages (`/phones`, `/tablets`, `/accessories`)

- [ ] Separate pages for phones, tablets, accessories
- [ ] Each page loads data of the required type
- [ ] `h1` with “Phones” / “Tablets” / “Accessories”
- [ ] ProductsList shows all products
- [ ] Loader while waiting for data
- [ ] Loading error: “something went wrong” + reload button
- [ ] Empty state: “There are no phones/tablets/accessories yet”
- [ ] Sort `<select>`: Newest, Alphabetically, Cheapest
- [ ] Sort by age / title / price (after discount)
- [ ] Save sort in URL `?sort=age` and apply after reload
- [ ] Pagination buttons
- [ ] Items on page select: 4, 8, 16, all
- [ ] Pagination limits products shown
- [ ] Save pagination in URL `?page=2&perPage=8`
- [ ] Default `page=1` and `perPage=all` are NOT added to the URL
- [ ] Hide pagination when it does not make sense

---

## Product details page (`/product/:productId`)

- [ ] ProductDetailsPage at `/product/:productId`
- [ ] ProductCard image links to details page
- [ ] ProductCard title links to details page
- [ ] Loader while fetching product details
- [ ] Colors from `colorsAvailable` as radio inputs
- [ ] Capacities from `capacityAvailable` as radio inputs
- [ ] About section: subheader + description
- [ ] Tech specs section
- [ ] Ability to choose a picture
- [ ] “You may also like” with random products
- [ ] `getSuggestedProducts` method
- [ ] Back button works like browser Back
- [ ] Breadcrumbs: Home link
- [ ] Breadcrumbs: category link (Phones / Tablets / Accessories)
- [ ] Breadcrumbs: product name as text
- [ ] “Product was not found” when id is missing on server

---

## Shopping Cart (`/cart`)

- [ ] Cart page at `/cart`
- [ ] CartItem: `id`, `quantity`, `product`
- [ ] Store cart with Context or Redux
- [ ] Add to cart from ProductCard
- [ ] If already in cart: button says “Added to cart” and does nothing
- [ ] Remove item with `x` button
- [ ] Empty message: “Your cart is empty”
- [ ] Change quantity with `-` / `+` (quantity > 0)
- [ ] Total amount calculated automatically
- [ ] Total quantity calculated automatically
- [ ] Quantity badge on Cart icon in header
- [ ] Save cart to `localStorage` on each change
- [ ] Read cart from `localStorage` on page load
- [ ] Checkout shows confirm: “Checkout is not implemented yet. Do you want to clear the Cart?”
- [ ] Confirm → clear cart
- [ ] Cancel → keep items and close

---

## Favorites (`/favorites`)

- [ ] Favorites page at `/favorites`
- [ ] ProductsList of favorite products
- [ ] Heart button adds/removes favorite in ProductCard
- [ ] Heart highlighted when product is in favorites
- [ ] Store favorites with Context or Redux
- [ ] Favorites count on header icon
- [ ] Save favorites to `localStorage` on each change
- [ ] Load favorites from `localStorage` on page load

---

## Search

- [ ] Search input in header when page has ProductList
- [ ] Save search in URL `?query=value` and apply on load
- [ ] Empty search result message (phones/tablets/accessories/products)
- [ ] Debounce on the search field

---

## Advanced (*)

- [ ] Color theme switching
- [ ] Skeletons for loading
- [ ] Change page language

---

## Notes

- Design: Original / Original Dark / Rounded Blue / Rounded Purple / Rounded Orange
- Data: `/public/api`, images: `/public/img`

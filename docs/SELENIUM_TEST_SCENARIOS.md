# Selenium Test Scenarios (Python)

## Setup

```bash
python -m pip install -r selenium/requirements.txt
```

Start the backend and frontend first (see the main [README](../README.md)), then run:

```bash
cd selenium
python -m unittest test_coffee_shop.py -v
```

Selenium 4.11+ downloads the matching driver automatically (Selenium Manager). Chrome or Edge must be installed. Change `BASE_URL` in the test file if the frontend runs on a different port.

> Because the UI loads data from the REST API, always use `WebDriverWait` (as in the sample test) instead of `time.sleep`.

## Stable element IDs

### Login / Registration

| Element | ID |
| --- | --- |
| Email input | `email` |
| Password input | `password` |
| Name input (registration) | `name` |
| Confirm password (registration) | `confirm-password` |
| Show/Hide password | `show-password-btn` |
| Login tab / button | `login-tab-btn` / `login-btn` |
| Sign Up tab / button | `register-tab-btn` / `register-btn` |
| Back to login | `back-to-login-btn` |
| Error message | `form-error` |
| Test credentials hint | `test-credentials` |

### Navigation

| Element | ID |
| --- | --- |
| Café logo | `coffee-logo` |
| Home / Menu / My Orders | `nav-home` / `nav-menu` / `nav-orders` |
| Cart link and count | `cart-btn` / `cart-count` |
| Logout | `logout-btn` |

### Home and Menu

| Element | ID |
| --- | --- |
| Welcome message | `welcome-message` |
| Home banner | `home-banner` |
| Featured section | `featured-coffee` |
| Menu grid | `coffee-menu` |
| Product card | `product-card-1` … `product-card-6` |
| Add to cart button | `add-to-cart-1` … `add-to-cart-6` |
| Product name / price | `product-name-1` / `product-price-1` |

### Cart and Orders

| Element | ID |
| --- | --- |
| Cart table | `cart-table` |
| Cart row | `cart-item-{productId}` |
| Increase / decrease quantity | `increase-qty-{productId}` / `decrease-qty-{productId}` |
| Quantity value | `cart-quantity-{productId}` |
| Remove from cart | `remove-from-cart-{productId}` |
| Cart total | `cart-total` |
| Checkout button / confirmation | `checkout-btn` / `order-confirmation` |
| Empty cart / empty orders | `empty-cart-message` / `no-orders-message` |
| Orders table | `orders-table` |
| Status cell | `order-status-0-0` (first order, first item) |

Seeded product IDs: `1` Cappuccino ₹120, `2` Espresso ₹80, `3` Latte ₹140, `4` Americano ₹100, `5` Mocha ₹160, `6` Cold Coffee ₹130.

## Test scenarios

### Authentication

1. **Login page loads** — open `/login`; assert `email`, `password`, `login-tab-btn`, `register-tab-btn`, `login-btn` are displayed.
2. **Empty login** — click `login-btn`; assert `form-error` = `Email is required.`
3. **Invalid email format** — enter `test`, any password ≥ 6 chars, click `login-btn`; assert valid-email message.
4. **Short password** — valid email + password shorter than 6; assert password-length message.
5. **Invalid credentials** — `wrong@gmail.com` / `wrong123`; assert `Invalid email or password. Please try again.`
6. **Successful login** — `test@gmail.com` / `Test123`; assert URL contains `/home` and `welcome-message` is displayed.
7. **Show/hide password** — click `show-password-btn`; assert `password` type becomes `text`, then `password` again.
8. **Switch to Sign Up** — click `register-tab-btn`; assert `register-form`, `name`, `confirm-password`, `register-btn`.
9. **Successful registration** — fill a unique email, click `register-btn`; assert redirect to `/home`.
10. **Duplicate registration** — try `test@gmail.com`; assert duplicate-account error in `form-error`.
11. **Password mismatch** — different confirm password; assert `Passwords do not match.`

### Menu and cart

12. **Menu navigation** — click `nav-menu`; assert `/menu` and `coffee-menu` displayed.
13. **All products displayed** — assert 6 `product-card-*` elements and 6 `add-to-cart-*` buttons.
14. **Add single item** — click `add-to-cart-1`; wait until `cart-count` = `1`.
15. **Add same item again** — click `add-to-cart-1`; assert `cart-count` = `2` and `cart-quantity-1` = `2`.
16. **Increase quantity** — open `cart-btn`, click `increase-qty-1`; assert `cart-quantity-1` = `3`.
17. **Decrease quantity** — click `decrease-qty-1`; assert `cart-quantity-1` = `2`.
18. **Remove item** — click `remove-from-cart-1`; assert `empty-cart-message` displayed.
19. **Cart total calculation** — add Latte (3) and Mocha (5); open cart; assert `cart-total` = `₹300`.
20. **Persistence across reload** — with items in cart, reload the page; assert `cart-count` and cart rows are preserved (the cart is stored in `localStorage`).
21. **Checkout** — click `checkout-btn`; assert `order-confirmation` contains an `BB...` order ID and the cart is empty.
22. **Empty checkout** — with empty cart, click checkout is impossible because the button is hidden; verify `empty-cart-message` instead.

### Orders and session

23. **Order history** — click `nav-orders`; assert `orders-table` contains the product name, quantity, total, and status `Pending`.
24. **No orders state** — register a brand-new user, open `/orders`; assert `no-orders-message`.
25. **Logout** — click `logout-btn`; assert redirect to `/login` with `email` and `login-btn`.
26. **Protected route** — after logout, navigate directly to `/cart`; assert redirect to `/login`.

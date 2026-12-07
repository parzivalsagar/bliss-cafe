# Brew Bliss Café — Simple Backend (Express + MongoDB Atlas)

A small, beginner-friendly backend for the existing React coffee ordering app. It stores **users**, **products**, and **orders** in MongoDB Atlas and is easy to test with Postman.

No JWT, no admin module, no cart collection. Just three collections and simple REST APIs.

## Stack

Node.js · Express.js · MongoDB Atlas · Mongoose · bcrypt · dotenv · CORS

## Project structure

```text
backend/
├── config/
│   └── db.js                 MongoDB Atlas connection
├── models/
│   ├── User.js               name, email, password (hashed)
│   ├── Product.js            name, description, price, category
│   └── Order.js              userId, products, totalAmount, status, orderDate
├── routes/
│   ├── userRoutes.js         register, login
│   ├── productRoutes.js      full CRUD
│   └── orderRoutes.js        full CRUD
├── seed/
│   └── seedProducts.js       inserts 6 sample coffees
├── .env
├── .env.example
├── server.js
└── package.json
```

## 1. MongoDB Atlas setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access → Add New Database User**: create a user and password.
3. **Network Access → Add IP Address**: add your current IP (or `0.0.0.0/0` for testing).
4. **Database → Connect → Connect your application**: copy the connection string.
5. Replace `<password>` with your user's password and set the database name to `brew_bliss`.

Example:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.XXXXXX.mongodb.net/brew_bliss?retryWrites=true&w=majority
```

> If Node cannot resolve `mongodb+srv` in your environment, use the explicit replica-set form with your shard hostnames (the working form is saved in `backend/.env`).

## 2. Install and run

```bash
cd backend
npm install
copy .env.example .env     # Windows
# cp .env.example .env     # macOS/Linux
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.XXXXXX.mongodb.net/brew_bliss?retryWrites=true&w=majority
```

Start the server:

```bash
npm start          # or: npm run dev  for auto-restart
```

You should see:

```text
Connected to MongoDB Atlas: brew_bliss
Server running at http://localhost:5000
```

Health check: `GET http://localhost:5000/api/health`

## 3. Insert the sample coffee products

```bash
npm run seed
```

This inserts/updates 6 products in the `products` collection:

| Name | Price | Category |
| --- | --- | --- |
| Cappuccino | 120 | Hot Coffee |
| Espresso | 80 | Hot Coffee |
| Latte | 140 | Hot Coffee |
| Americano | 100 | Hot Coffee |
| Mocha | 160 | Hot Coffee |
| Cold Coffee | 130 | Cold Coffee |

The seed script is safe to run more than once.

## 4. APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/users/register` | Register user (bcrypt hash) |
| POST | `/api/users/login` | Login (verify password) |
| GET | `/api/products` | All products |
| GET | `/api/products/:id` | One product |
| POST | `/api/products` | Add product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| POST | `/api/orders` | Place order |
| GET | `/api/orders` | All orders |
| GET | `/api/orders/:id` | One order |
| PUT | `/api/orders/:id` | Update order status |
| DELETE | `/api/orders/:id` | Delete order |

Full request/response examples: [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)

## 5. Frontend connection

The React frontend is in `frontend/`. It already points to `http://localhost:5000/api` (see `frontend/.env.example`). Start it in another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Products and orders come from MongoDB; the shopping cart is kept in `localStorage`.

## 6. Postman testing

1. Import `postman/Brew-Bliss-Cafe.postman_collection.json` and `postman/Brew-Bliss-Cafe.postman_environment.json`.
2. Select the **Brew Bliss Cafe - Local Backend** environment.
3. Run the requests in order: register → login → products → orders.

Details: [docs/POSTMAN_GUIDE.md](docs/POSTMAN_GUIDE.md)

## 7. Selenium testing

The frontend keeps stable element IDs (`email`, `password`, `login-btn`, `add-to-cart-1` … `add-to-cart-6`, `cart-btn`, `checkout-btn`, `logout-btn`, etc.).

See [docs/SELENIUM_TEST_SCENARIOS.md](docs/SELENIUM_TEST_SCENARIOS.md) and [selenium/test_coffee_shop.py](selenium/test_coffee_shop.py).

## Notes

- Passwords are stored as bcrypt hashes, never in plain text.
- Duplicate emails are rejected.
- Invalid MongoDB IDs return `400`; missing records return `404`.
- Every response is JSON with a `success` flag and a `message`.

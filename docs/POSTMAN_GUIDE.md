# Postman Guide

## Setup

1. Start the backend:

```bash
cd backend
npm start
```

2. Confirm the health check works: `GET http://localhost:5000/api/health`

3. In Postman, import both files from `postman/`:

   - `Brew-Bliss-Cafe.postman_collection.json`
   - `Brew-Bliss-Cafe.postman_environment.json`

4. Select environment **Brew Bliss Cafe - Local Backend**.

No Authorization header or Bearer token is needed. The only required header for POST/PUT is:

```text
Content-Type: application/json
```

## Recommended run order

| # | Folder | Request | What it checks |
| --- | --- | --- | --- |
| 1 | Users | Register user (success) | Creates a user; saves `userId` |
| 2 | Users | Register user (duplicate email) | Duplicate email → `400` |
| 3 | Users | Login (correct password) | `200` + user data |
| 4 | Users | Login (wrong password) | `401` |
| 5 | Products | Get all products | The 6 seeded products |
| 6 | Products | Get product by ID | One product; invalid ID → `400` |
| 7 | Products | Add product | `201`; saves `productId` |
| 8 | Products | Update product | `200` with new price |
| 9 | Products | Delete product | `200` |
| 10 | Orders | Create order | `201`; saves `orderId` |
| 11 | Orders | Get all orders | `200` |
| 12 | Orders | Get order by ID | `200`; invalid ID → `400` |
| 13 | Orders | Update order status | `200` with `Confirmed` |
| 14 | Orders | Delete order | `200` |

The register/login/create requests include small test scripts that copy `userId`, `productId`, and `orderId` into environment variables so later requests can use them.

## Test cases covered

- Successful registration, duplicate registration, missing fields.
- Successful login, incorrect password.
- Adding, retrieving, updating, deleting a product.
- Creating and retrieving orders.
- Invalid MongoDB IDs (`400`) and missing records (`404`).

## Example request

`POST http://localhost:5000/api/users/register`

Headers: `Content-Type: application/json`

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Test123"
}
```

Expected success `201`:

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": { "id": "665f...", "name": "Jane Doe", "email": "jane@example.com" }
}
```

Expected error `400`:

```json
{ "success": false, "message": "An account with this email already exists." }
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Connection refused | Backend not running or wrong `baseUrl` |
| `querySrv ECONNREFUSED` / server selection timeout | Check Atlas Network Access (IP whitelist) and your `MONGO_URI` |
| Duplicate email | Use a new email or delete the test user in Atlas |
| Invalid ID | Use a real MongoDB ObjectId copied from a GET response |

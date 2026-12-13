# Experiment 4 - Node.js HTTP Server and Express REST API for Products

**Course outcome:** 22CDL71.2 | **Tech:** Node.js `http` module, Express.js, REST, JSON, Postman

## Prerequisites
- Node.js LTS + npm (`node -v`, `npm -v`), Postman

## Run
```powershell
cd 04-product-api
npm install
```
1. **Built-in HTTP server:**
   ```powershell
   npm run http
   ```
   Open http://localhost:3000/api/products in a browser. Stop with `Ctrl+C`.
2. **Express REST API:**
   ```powershell
   npm run express
   ```
   API runs at http://localhost:3001/api/products.
3. In Postman create the requests below (for POST/PUT choose **Body > raw > JSON**), or import `postman_collection.json`.

| Method | URL | Body / expected result |
|---|---|---|
| GET | `/api/products` | Returns all products |
| GET | `/api/products/1` | Returns product with ID 1 |
| POST | `/api/products` | `{"name":"Phone","price":25000}` |
| PUT | `/api/products/1` | `{"name":"Laptop Pro","price":60000}` |
| DELETE | `/api/products/1` | Deletes product 1 (204 response) |

Data is stored in an in-memory array, so changes reset when the server restarts.

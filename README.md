# Arvind Fashions API Lab

A hands-on REST API practice environment for preparing for a technical Customer Success / AI Success interview.

This is a **simulated training project**, not a production integration and not affiliated with Shopify, Shiprocket, DevRev, or Arvind Fashions. It uses fictional sample records and mock endpoints.

## What you'll practise

- HTTP methods: GET, POST, PUT, PATCH, DELETE
- Request headers, JSON bodies, query parameters and Bearer authentication
- Reading status codes and troubleshooting API failures
- Retrieving customer, order and shipment information
- Combining records into a customer-support context
- Using Postman and ChatGPT to investigate unfamiliar APIs

## Requirements

- Node.js 18 or later
- Postman desktop app or Postman web agent

## Run the mock API

```bash
npm install
npm start
```

The API runs at `http://localhost:3000`.

Health check (no authentication required):

```http
GET http://localhost:3000/health
```

## Import into Postman

1. Import `postman/Arvind-Fashions-API-Collection.json`.
2. Import `postman/Arvind-Fashions-Local-Environment.json`.
3. Select the **Arvind Fashions - Local** environment.
4. The environment includes a training token. It is fictional and only works with this local mock server.
5. Run the requests in the collection.

## Training tokens

Use these only with this local practice server:

| Token | Access |
|---|---|
| `training-token-readwrite` | Read and write |
| `training-token-readonly` | Read only |
| `invalid-token` | Invalid credential example |

Do not use real customer data, production credentials, or real API tokens in this repository.

## Main endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/customers/:id` | Retrieve a customer |
| GET | `/orders/:id` | Retrieve an order |
| GET | `/orders?customer_id=101` | List a customer's orders |
| GET | `/shipments/:id` | Retrieve shipment tracking |
| GET | `/shipments?order_id=5001` | Find shipments for an order |
| POST | `/tickets` | Create a support ticket |
| GET | `/tickets/:id` | Retrieve a support ticket |
| PATCH | `/tickets/:id` | Update selected ticket fields |
| PUT | `/tickets/:id` | Replace a ticket |
| DELETE | `/tickets/:id` | Delete a ticket |

All endpoints except `/health` require:

```http
Authorization: Bearer training-token-readwrite
Content-Type: application/json
```

## Suggested practice order

1. Retrieve customer 101.
2. Retrieve order 5001.
3. List orders for customer 101.
4. Retrieve shipment 7001.
5. Create a support ticket for a delayed order.
6. Try the read-only token on a write request and explain the 403 response.
7. Try an invalid token and explain the 401 response.
8. Request a non-existent order and explain the 404 response.
9. Combine customer, order and shipment data into a concise answer for the customer.

## Project structure

- `server.js` — Express mock API and training authentication
- `data/db.json` — fictional customer, order, shipment and ticket records
- `postman/` — importable Postman collection and environment
- `docs/` — endpoint reference and troubleshooting guide
- `exercises/` — guided interview practice tasks

## Important interview note

This project is deliberately a mock API. Be transparent in an interview: explain that you are demonstrating REST API reasoning and troubleshooting with simulated data, not claiming to have built or operated the real Shopify or Shiprocket APIs.

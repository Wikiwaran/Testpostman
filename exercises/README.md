# Guided exercises

Attempt each task in Postman before reading the troubleshooting guide.

## Exercise 1 — Retrieve a customer

- Send `GET /customers/101`.
- Identify the customer's name, email, city and preferred channel.
- Explain which fields could help a support agent personalize a response.

## Exercise 2 — Retrieve an order

- Send `GET /orders/5001`.
- Identify the order number, payment status, total and line items.
- Then retrieve `GET /orders?customer_id=101`.

## Exercise 3 — Track a shipment

- Send `GET /shipments/7001`.
- Identify the carrier, tracking number, latest event and estimated delivery.
- Explain what you would do if the shipment record were missing.

## Exercise 4 — Create a support ticket

- Send `POST /tickets` with a valid customer ID, subject and description.
- Confirm the response is `201 Created`.
- Save the returned ticket ID and retrieve it.

## Exercise 5 — Diagnose authentication and permissions

- Remove the Authorization header: expect 401.
- Use `invalid-token`: expect 401.
- Use `training-token-readonly` for a GET: expect success.
- Use the read-only token to create a ticket: expect 403.
- Explain the difference between authentication and authorization.

## Exercise 6 — Diagnose bad input and missing data

- Omit the subject from a ticket creation request: expect 400.
- Request order 5999: expect 404.
- Explain how you distinguish invalid input from a missing resource.

## Exercise 7 — Build customer context

Retrieve customer 101, order 5001 and shipment 7001. Summarize the records as a concise answer to: "Where is my order?"

Separate confirmed facts from assumptions.

## Exercise 8 — Interview narration

Screen-share Postman and narrate your approach. State the expected outcome, inspect the request, execute it, interpret the response, test a hypothesis and explain the business impact.

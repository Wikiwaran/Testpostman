# Troubleshooting playbook

Use this sequence during an interview:

1. Clarify the expected business outcome.
2. Reproduce the request in Postman.
3. Check method, URL, path/query parameters, headers and body.
4. Inspect the HTTP status and response body.
5. Form a hypothesis and change one thing at a time.
6. Retest and validate the returned data.
7. Explain root cause, impact, fix and prevention.

## Common scenarios

| Symptom | Likely area to inspect | This lab's expected behaviour |
|---|---|---|
| 401 Unauthorized | Authorization header, Bearer scheme, token validity | Missing or invalid token |
| 403 Forbidden | Role/scope/permission | Read-only token attempts POST/PUT/PATCH/DELETE |
| 400 Bad Request | Required fields, JSON syntax, field types | Create ticket without subject or description |
| 404 Not Found | URL, resource ID, environment/base URL | Request unknown order such as 5999 |
| 429 Too Many Requests | Rate limits, retry/backoff | Discuss strategy; this starter does not simulate 429 |
| 500 Internal Server Error | Server logs, dependency health, correlation ID | Discuss investigation; not deliberately injected |

## Useful distinction: 401 vs 403

- 401: the request is not successfully authenticated.
- 403: the caller is authenticated but does not have permission for the action.

## Customer-support integration reasoning

For a "Where is my order?" question:

1. Identify the customer and relevant order.
2. Retrieve the order.
3. Use its ID to retrieve shipment information.
4. Check the latest tracking event and estimated delivery.
5. Communicate only facts supported by the API response.
6. If data is missing or stale, explain the limitation and investigate the source connector.

Do not assume that an HTTP 200 means the returned data is complete, current, or visible to every user.

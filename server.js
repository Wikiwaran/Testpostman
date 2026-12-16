const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "data", "db.json");

app.use(express.json());

const TOKENS = {
  "training-token-readwrite": "readwrite",
  "training-token-readonly": "readonly"
};

function loadDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function saveDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2) + "\n");
}

function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ error: "unauthorized", message: "Missing Bearer token in Authorization header." });
  }
  const role = TOKENS[match[1]];
  if (!role) {
    return res.status(401).json({ error: "unauthorized", message: "The supplied token is invalid." });
  }
  req.role = role;
  next();
}

function requireWrite(req, res, next) {
  if (req.role !== "readwrite") {
    return res.status(403).json({ error: "forbidden", message: "This token has read-only access. Use a token with write permission." });
  }
  next();
}

app.get("/health", (req, res) => res.json({ status: "ok", service: "Arvind Fashions API Lab", mode: "mock" }));

app.use(authenticate);

app.get("/customers", (req, res) => {
  const db = loadDb();
  res.json({ data: db.customers, count: db.customers.length });
});

app.get("/customers/:id", (req, res) => {
  const customer = loadDb().customers.find(x => x.id === req.params.id);
  if (!customer) return res.status(404).json({ error: "not_found", message: `Customer ${req.params.id} was not found.` });
  res.json({ data: customer });
});

app.get("/orders", (req, res) => {
  const db = loadDb();
  let orders = db.orders;
  if (req.query.customer_id) orders = orders.filter(x => x.customer_id === String(req.query.customer_id));
  res.json({ data: orders, count: orders.length });
});

app.get("/orders/:id", (req, res) => {
  const order = loadDb().orders.find(x => x.id === req.params.id);
  if (!order) return res.status(404).json({ error: "not_found", message: `Order ${req.params.id} was not found.` });
  res.json({ data: order });
});

app.get("/shipments", (req, res) => {
  const db = loadDb();
  let shipments = db.shipments;
  if (req.query.order_id) shipments = shipments.filter(x => x.order_id === String(req.query.order_id));
  res.json({ data: shipments, count: shipments.length });
});

app.get("/shipments/:id", (req, res) => {
  const shipment = loadDb().shipments.find(x => x.id === req.params.id);
  if (!shipment) return res.status(404).json({ error: "not_found", message: `Shipment ${req.params.id} was not found.` });
  res.json({ data: shipment });
});

app.post("/tickets", requireWrite, (req, res) => {
  const { customer_id, order_id, subject, description, priority } = req.body || {};
  if (!customer_id || !subject || !description) {
    return res.status(400).json({
      error: "validation_error",
      message: "customer_id, subject and description are required.",
      required_fields: ["customer_id", "subject", "description"]
    });
  }
  const db = loadDb();
  if (!db.customers.some(x => x.id === String(customer_id))) {
    return res.status(400).json({ error: "validation_error", message: "customer_id does not match an existing customer." });
  }
  if (order_id && !db.orders.some(x => x.id === String(order_id))) {
    return res.status(400).json({ error: "validation_error", message: "order_id does not match an existing order." });
  }
  const ticket = {
    id: String(9000 + db.tickets.length + 1),
    customer_id: String(customer_id),
    order_id: order_id ? String(order_id) : null,
    subject,
    description,
    priority: priority || "normal",
    status: "open",
    created_at: new Date().toISOString()
  };
  db.tickets.push(ticket);
  saveDb(db);
  res.status(201).json({ data: ticket });
});

app.get("/tickets/:id", (req, res) => {
  const ticket = loadDb().tickets.find(x => x.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: "not_found", message: `Ticket ${req.params.id} was not found.` });
  res.json({ data: ticket });
});

app.patch("/tickets/:id", requireWrite, (req, res) => {
  const db = loadDb();
  const ticket = db.tickets.find(x => x.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: "not_found", message: `Ticket ${req.params.id} was not found.` });
  const allowed = ["subject", "description", "priority", "status"];
  const updates = Object.keys(req.body || {});
  const invalid = updates.filter(key => !allowed.includes(key));
  if (invalid.length) return res.status(400).json({ error: "validation_error", message: "Unsupported fields.", fields: invalid });
  Object.assign(ticket, req.body);
  saveDb(db);
  res.json({ data: ticket });
});

app.put("/tickets/:id", requireWrite, (req, res) => {
  const db = loadDb();
  const index = db.tickets.findIndex(x => x.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "not_found", message: `Ticket ${req.params.id} was not found.` });
  const { customer_id, subject, description, priority, status } = req.body || {};
  if (!customer_id || !subject || !description || !status) {
    return res.status(400).json({ error: "validation_error", message: "customer_id, subject, description and status are required for replacement." });
  }
  const existing = db.tickets[index];
  db.tickets[index] = {
    id: existing.id,
    customer_id: String(customer_id),
    order_id: req.body.order_id ? String(req.body.order_id) : null,
    subject,
    description,
    priority: priority || "normal",
    status,
    created_at: existing.created_at
  };
  saveDb(db);
  res.json({ data: db.tickets[index] });
});

app.delete("/tickets/:id", requireWrite, (req, res) => {
  const db = loadDb();
  const index = db.tickets.findIndex(x => x.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "not_found", message: `Ticket ${req.params.id} was not found.` });
  db.tickets.splice(index, 1);
  saveDb(db);
  res.status(204).send();
});

app.use((req, res) => res.status(404).json({ error: "not_found", message: "Route not found." }));

app.listen(PORT, () => console.log(`Arvind Fashions API Lab listening on http://localhost:${PORT}`));
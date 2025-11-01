const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [];
let nextId = 1;

// Root route
app.get("/", (req, res) => {
  res.send("Welcome! Use /items to view all items.");
});

// Get all items
app.get("/items", (req, res) => res.json(items));

// Add new item
app.post("/items", (req, res) => {
  const item = { id: nextId++, name: req.body.name };
  items.push(item);
  res.status(201).json(item);
});

// Update item
app.patch("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  item.name = req.body.name;
  res.json(item);
});

// Delete item
app.delete("/items/:id", (req, res) => {
  items = items.filter(i => i.id != req.params.id);
  res.json({ message: "Item deleted" });
});

// Start server
app.listen(5000, () => console.log("✅ Server is succesfully  running on port 5000"));

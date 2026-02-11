const db = require("../config/db");

exports.getProducts = (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(results);
  });
};


exports.createProduct = (req, res) => {
  const { name, price, description } = req.body;

  // Basic validation
  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const sql =
    "INSERT INTO products (name, price, description) VALUES (?, ?, ?)";

  db.query(sql, [name, price, description], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.status(201).json({
      message: "Product created successfully",
      productId: result.insertId
    });
  });
};


exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const sql =
    "UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?";

  db.query(sql, [name, price, description, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully" });
  });
};


exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  });
};







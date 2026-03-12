console.log("Server started");
const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

console.log(process.env.MONGO_URI);

dns.setServers(["1.1.1.1","8.8.8.8"]);
dns.setDefaultResultOrder("ipv4first");

const Product = require("./models/product.js");

const app = express();
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Product Inventory API is running 🚀");
});


// ================= DATABASE CONNECTION =================

mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("MongoDB Connected");

  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

})
.catch(err => console.log(err));


// ================= ROUTES =================


// 1️⃣ Add Product
app.post("/products", async (req, res) => {
  try {

    const product = new Product(req.body);

    const savedProduct = await product.save();

    res.status(201).json(savedProduct);

  } catch (err) {

    res.status(400).json({ error: err.message });

  }
});


// 2️⃣ Get All Products
app.get("/products", async (req, res) => {
  try {

    const products = await Product.find();

    res.status(200).json(products);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
});


// 3️⃣ Get Product by ID
app.get("/products/:id", async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
});


// 4️⃣ Update Product
app.put("/products/:id", async (req, res) => {
  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);

  } catch (err) {

    res.status(400).json({ error: err.message });

  }
});


// 5️⃣ Delete Product
app.delete("/products/:id", async (req, res) => {
  try {

    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
});


// 6️⃣ Search Product by Name
app.get("/products/search", async (req, res) => {
  try {

    const name = req.query.name;

    const products = await Product.find({
      productName: { $regex: name, $options: "i" }
    });

    res.status(200).json(products);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
});


//7️⃣ Filter Products by Category
app.get("/products/category", async (req, res) => {
  try {

    const category = req.query.cat;

    const products = await Product.find({ category: category });

    res.status(200).json(products);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
});
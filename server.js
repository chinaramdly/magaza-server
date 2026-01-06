const express = require("express");
const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Telefon", price: 800, quantity: 5 },
  { id: 2, name: "Noutbuk", price: 1500, quantity: 3 },
  { id: 3, name: "Qulaqliq", price: 50, quantity: 20 },
  { id: 4, name: "Mouse", price: 25, quantity: 15 },
  { id: 5, name: "Klaviatura", price: 70, quantity: 10 },
  { id: 6, name: "Monitor", price: 300, quantity: 7 },
  { id: 7, name: "Printer", price: 200, quantity: 4 },
  { id: 8, name: "Planşet", price: 600, quantity: 6 },
  { id: 9, name: "Smart saat", price: 250, quantity: 8 },
  { id: 10, name: "Powerbank", price: 40, quantity: 25 }
]

app.get("/products", (req, res) => {
  res.json(products);
})

app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id)

  if (!product) {
    res.status(404).json({ message: "Məhsul tapılmadi" })
  } else {
    res.json(product)
  }
});

app.listen(PORT, () => {
  console.log(`Server işləyir: http://localhost:${PORT}`)
});

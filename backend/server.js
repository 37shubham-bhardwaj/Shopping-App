import express from "express"

const app = express()
const PORT = process.env.PORT || 8000

const products = [
  { id: 1, name: "Headphones", price: 1499, description: "Wireless, clear sound." },
  { id: 2, name: "Smart Watch", price: 2499, description: "Tracks steps and sleep." },
  { id: 3, name: "Backpack", price: 999, description: "Fits a 15-inch laptop." },
  { id: 4, name: "Water Bottle", price: 399, description: "Steel, 1 litre." },
]

app.get("/api/products", (req, res) => {
  res.json(products)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

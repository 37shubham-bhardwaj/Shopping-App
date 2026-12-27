import products from "./products"
import ProductCard from "./components/ProductCard"

function App() {
  return (
    <main>
      <h1>Quikart</h1>
      <div className="grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </main>
  )
}

export default App
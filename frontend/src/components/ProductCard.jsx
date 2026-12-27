function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={`https://placehold.co/300x200?text=${product.name}`} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>₹{product.price}</strong>
      <div>
        <button>View Details</button>
        <button>Add to Cart</button>
      </div>
    </div>
  )
}

export default ProductCard
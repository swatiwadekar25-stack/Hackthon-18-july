
function ProductCard({product,deleteProduct}) {
  return (
    <div className="product-card" >
        <h3>{product.name}</h3>
        <p>price:₹{product.price}</p>
        <p>Category: {product.category}</p>
        
        <button onClick={()=>deleteProduct(product.id)}>Delete</button>
    </div>
  )
}

export default ProductCard;
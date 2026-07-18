import ProductCard from "./ProductCard";

function ProductList({products , deleteProduct}) {
  return (
    <>
    <h2>Product</h2>
    <div className="product-container">
        {
            products.map((product)=>( 
                 <ProductCard 
                key={product.id}
                product={product}
                deleteProduct={deleteProduct}
                 />
            ))
        }
       </div>

       </>
  )
}

export default ProductList
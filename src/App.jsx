 import {useState} from 'react'
 import "./App.css";
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
 
 function App() {
  const [products,setProducts]=useState([
  {
    id:1,
    name:"iphone 15",
    price:"800000",
    category: "Mobile"

  },

  {
    id:2,
    name:"Laptop",
    price:"60000",
    category: "Computer"

  },
  {
    id:3,
    name:"Headphones",
    price:"3000",
    category: "Accessories"

  },
  {
    id: 4,
    name: "Smart Watch",
    price: 5000,
    category: "Wearables"

  },
  {
    id: 5,
    name: "Keyboard",
    price: 2000,
    category: "Accessories"

  },
  {
    id: 6,
    name: "Mouse",
    price: 1000,
    category: "Accessories"

  },
  {
    id: 7,
    name: "Tablet",
    price: 25000,
    category: "Mobile"

  },
  {
    id: 8,
    name: "Camera",
    price: 45000,
    category: "Electronics"

  },
{
    id: 9,
    name: "Speaker",
    price: 7000,
    category: "Audio"

  },
  {
    id: 10,
    name: "Monitor",
    price: 15000,
    category: "Computer"

  },
  {
    id:11,
    name: "Shoes",
    price: 3000,
    category: "Fashion"
  }
   ])
// ====================ADD PRODUCT============================
   const addProduct =(newProduct)=>{
    setProducts([
      ...products,
      newProduct
    ]);
   };
// ==============================DELETE PRODUCT==========================
const deleteProduct =(id)=>{
  const updateProducts = products.filter((products)=>products.id!==id);
  setProducts(updateProducts);
}
   return (
     <div>
      <h1>Product Store</h1>

      <ProductForm addProduct={addProduct}/>
      <ProductList
      products={products}
      deleteProduct={deleteProduct} />
     </div>
   )
 }
 
 export default App
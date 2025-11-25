import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import CartProvider from "./context/CartContext";

function App() {
  const [products, setProducts] = useState([]);
  // const [cart, setCart] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(response => response.json())
      .then(data => {
        console.log(data)
        setProducts(data.products)
      })
      .catch(error => console.error("Error fetching data: ", error))

    console.log(products)
  }, [])

  const categories = ["all"];
  products.forEach(product => {
    if (!categories.includes(product.category)) {
      categories.push(product.category)
    };
  });

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <CartProvider>
          <BrowserRouter>
            <Header categories={categories} searchInput={searchInput}
              setSearchInput={setSearchInput} filters={filters}
              setFilters={setFilters} />
            <Routes>
              <Route path="/" element={
                <Home products={products}
                  searchInput={searchInput} filters={filters} />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </div>
    </div>
  )
}

export default App;

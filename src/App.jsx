import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Card from "./components/Card";
import outfits from "./data/outfits";

import Women from "./pages/Women";
import Men from "./pages/Men";
import Trending from "./pages/Trending";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredOutfits = outfits.filter((outfit) => {
    const matchSearch = outfit.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ||
      outfit.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Manshi Fashion</h1>
              <p>Designed & Developed by Divyanshu</p>

              <div className="hero">
                <div className="hero-text">
                  <h2>✨ Discover Your Perfect Style</h2>
                  <p>Explore Trending Fashion Collections</p>

                  <button
                    className="hero-btn"
                    onClick={() => (window.location.href = "/product")}
                  >
                    Shop Now
                  </button>
                </div>
              </div>

              <input
                type="text"
                placeholder="🔍 Search Outfit..."
                className="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="categories">
                <button onClick={() => setSelectedCategory("All")}>All</button>
                <button onClick={() => setSelectedCategory("Casual")}>Casual</button>
                <button onClick={() => setSelectedCategory("Party")}>Party</button>
                <button onClick={() => setSelectedCategory("Office")}>Office</button>
                <button onClick={() => setSelectedCategory("Summer")}>Summer</button>
                <button onClick={() => setSelectedCategory("Winter")}>Winter</button>
              </div>

              <div className="cards">
                {filteredOutfits.map((outfit) => (
                  <Card
                    key={outfit.id}
                    image={outfit.image}
                    title={outfit.title}
                    isNew={outfit.isNew}
                    height={outfit.height}
                    price={outfit.price}
                  />
                ))}
              </div>
            </>
          }
        />

        <Route path="/women" element={<Women />} />
        <Route path="/men" element={<Men />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/product" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
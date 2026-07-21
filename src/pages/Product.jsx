function Product() {
  return (
    <div className="container">

      <h1>👗 Street Style Outfit</h1>

      <img
        src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700"
        alt="Street Style"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "20px",
          display: "block",
          margin: "20px auto",
        }}
      />

      <h2 style={{ color: "#ff2d75" }}>₹999</h2>

      <h3>⭐⭐⭐⭐☆ (4.5 / 5)</h3>

      <p>
        Premium quality fashion outfit made with soft fabric.
        Perfect for casual wear, parties and daily styling.
      </p>

      <ul
        style={{
          maxWidth: "500px",
          margin: "20px auto",
          lineHeight: "35px",
        }}
      >
        <li>✔ Premium Cotton Fabric</li>
        <li>✔ Comfortable Fit</li>
        <li>✔ Free Delivery</li>
        <li>✔ 7 Days Return Policy</li>
      </ul>

      <button className="hero-btn">
        🛒 Buy Now
      </button>

    </div>
  );
}

export default Product;
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="container">
      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <>
          <p>Your cart is empty.</p>

          <Link to="/">
            <button className="hero-btn">
              Continue Shopping
            </button>
          </Link>
        </>
      ) : (
        <>
          <h3>Total Items: {cart.length}</h3>

          <h2
            style={{
              color: "#ff2d75",
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            Total Price: ₹{totalPrice}
          </h2>

          <div className="cards">
            {cart.map((item, index) => (
              <div className="card" key={index}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ height: "350px", objectFit: "cover" }}
                />

                <h3>{item.title}</h3>

                <h2
                  style={{
                    color: "#ff2d75",
                    textAlign: "center",
                  }}
                >
                  ₹{item.price}
                </h2>

                <button
                  className="cart-btn"
                  onClick={() => removeFromCart(index)}
                >
                  🗑️ Remove
                </button>
              </div>
            ))}
          </div>

          <h2
            style={{
              textAlign: "center",
              color: "green",
              marginTop: "30px",
            }}
          >
            Grand Total: ₹{totalPrice}
          </h2>

          <button className="hero-btn">
            💳 Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
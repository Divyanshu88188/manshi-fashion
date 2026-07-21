import { useState, useContext } from "react";
import Modal from "./Modal";
import { CartContext } from "../context/CartContext";

function Card({ image, title, isNew, height, price }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const { addToCart } = useContext(CartContext);

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikes(0);
    } else {
      setLiked(true);
      setLikes(1);
    }
  };

  const handleCart = () => {
    addToCart({
      image,
      title,
      price,
    });

    alert(`${title} added to cart 🛒`);
  };

  return (
    <>
      <div className="card">
        <div className="card-image">
          <img
            src={image}
            alt={title}
            style={{ height: `${height}px` }}
            onClick={() => setShowModal(true)}
          />

          {isNew && <span className="new-badge">🔥 NEW</span>}

          <button className="heart-btn" onClick={handleLike}>
            {liked ? "❤️" : "🤍"}
          </button>
        </div>

        <h3>{title}</h3>

        <h2 style={{ color: "#ff2d75", textAlign: "center" }}>
          ₹{price}
        </h2>

        <button className="like-btn" onClick={handleLike}>
          {liked ? `❤️ Liked (${likes})` : `🤍 Like (${likes})`}
        </button>

        <button className="cart-btn" onClick={handleCart}>
          🛒 Add to Cart
        </button>
      </div>

      {showModal && (
        <Modal
          image={image}
          title={title}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default Card;
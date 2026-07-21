import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h2>Manshi Fashion</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/women">Women</Link>
        <Link to="/men">Men</Link>
        <Link to="/trending">Trending</Link>
        <Link to="/cart">🛒 Cart</Link>
      </nav>
    </header>
  );
}

export default Navbar;
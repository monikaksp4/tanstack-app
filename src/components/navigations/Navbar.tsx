import { Link } from "@tanstack/react-router";

export function Navbar() {
  return (
    <nav>
      <Link to="/">Products</Link> | <Link to="/cart">Cart</Link>
    </nav>
  );
}

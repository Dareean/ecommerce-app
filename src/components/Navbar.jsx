import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getCart } from "../utils/cartUtils";

export default function Navbar() {
  const [cart, setCart] = useState([]);

  // Load cart dari localStorage
  useEffect(() => {
    setCart(getCart());

    // Listen untuk cart updates
    const handleCartUpdate = () => {
      setCart(getCart());
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  // Hitung total items di cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold hover:text-blue-200 transition"
          >
            🛒 ShopApp
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-blue-200 transition font-medium">
              Home
            </Link>
            <Link
              to="/products"
              className="hover:text-blue-200 transition font-medium"
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="relative hover:text-blue-200 transition font-medium"
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
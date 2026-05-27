import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

function CartProvider({ children }) {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  // Dynamically load the Isolated Cart for the logged-in user
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`cart_${user._id || user.id}`);
      setCart(saved ? JSON.parse(saved) : []);
    } else {
      setCart([]);
    }
  }, [user]);

  // Persist the Isolated Cart dynamically in localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user._id || user.id}`, JSON.stringify(cart));
    } else {
      localStorage.removeItem("cart");
    }
  }, [cart, user]);

  const addToCart = (product) => {
    setCart((prev) => {
      const pId = product._id || product.id;
      const existing = prev.find((item) => (item._id || item.id) === pId);
      if (existing) {
        return prev.map((item) =>
          (item._id || item.id) === pId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => (item._id || item.id) !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        (item._id || item.id) === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";

function Cart() {
  const { cart, updateQuantity, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.18; // 18% GST/Tax
  const total = subtotal + tax;

  const handleCheckoutClick = () => {
    if (!user) {
      navigate("/login", { state: { message: "Please log in to complete checkout." } });
    } else {
      navigate("/checkout");
    }
  };

  return (
    <div className="page-container">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <h1>Your Cart</h1>
          <p>Review items before proceeding to checkout</p>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem", background: "var(--bg-card)", border: "2px solid var(--border)" }}>
            <h2 style={{ marginBottom: "1rem" }}>Your cart is empty</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="btn-register-nav" style={{ display: "inline-block" }}>
              Shop Products
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-card">
              <h3>Cart Items ({cart.length})</h3>
              <div style={{ marginTop: "1rem" }}>
                {cart.map((item) => {
                  const itemId = item._id || item.id;
                  return (
                    <div className="cart-item" key={itemId}>
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <span className="cart-item-price">₹{item.price} each</span>
                      </div>

                      <div className="cart-quantity-controls">
                        <button
                          className="btn-qty"
                          onClick={() => updateQuantity(itemId, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          className="btn-qty"
                          onClick={() => updateQuantity(itemId, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>

                      <div style={{ minWidth: "90px", textAlign: "right", fontWeight: "600" }}>
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>

                      <button
                        className="btn-remove"
                        onClick={() => removeFromCart(itemId)}
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cart-summary-card">
              <h3>Order Summary</h3>
              <div style={{ marginTop: "1.5rem" }}>
                <div className="summary-row">
                  <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span style={{ color: "var(--text-muted)" }}>Est. GST (18%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="summary-row summary-total">
                  <span>Total Amount</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  className="btn-primary-glow"
                  style={{ display: "block", width: "100%", textAlign: "center", textDecoration: "none", marginTop: "1.5rem" }}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Cart;
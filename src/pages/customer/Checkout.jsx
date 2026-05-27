import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { placeOrder } from "../../services/orderService";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Strict unauthenticated routing guard redirecting guests immediately
  useEffect(() => {
    if (!user) {
      navigate("/login", { state: { message: "Please log in to complete checkout." } });
    }
  }, [user, navigate]);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError("Please login to place an order.");
      return;
    }
    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (paymentMethod === "upi" && !upiId.trim()) {
      setError("Please enter your UPI ID.");
      return;
    }

    setError("");
    setLoading(true);

    const orderData = {
      user: user._id,
      products: cart.map((item) => ({
        product: item._id || item.id,
        quantity: item.quantity,
      })),
      totalAmount: total,
      paymentMethod,
      upiId: paymentMethod === "upi" ? upiId : undefined,
      status: paymentMethod === "upi" ? "Completed" : "Pending"
    };

    try {
      await placeOrder(orderData);
      clearCart();
      setSuccess(true);
      setTimeout(() => {
        navigate("/products");
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // let the guard redirect the user
  }

  if (success) {
    return (
      <div className="page-container">
        <Navbar />
        <main className="main-content" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="auth-card" style={{ textAlign: "center", borderColor: "var(--success)" }}>
            <div style={{ color: "var(--success)", fontSize: "3.5rem", marginBottom: "1rem" }}>✓</div>
            <h2>Order Placed Successfully!</h2>
            <p style={{ color: "var(--text-muted)", margin: "1rem 0" }}>
              Thank you for shopping at TrustMart. Your order has been placed.
            </p>
            <p style={{ color: "var(--primary)", fontSize: "0.9rem" }}>
              Redirecting you to products in a few seconds...
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <h1>Checkout Summary</h1>
          <p>Complete your delivery address and contact information</p>
        </div>

        {error && <div className="alert-error" style={{ maxWidth: "600px", margin: "0 auto 2rem auto" }}>{error}</div>}

        <div className="cart-layout" style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div className="cart-items-card">
            <h3>Shipping & Payment Details</h3>
            <form onSubmit={handleSubmit} style={{ marginTop: "1.5rem" }}>
              <div className="form-group">
                <label>Full Delivery Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Street name, Building, Apartment, City, Postal Code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{ resize: "none" }}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Choose Payment Option</label>
                <select
                  className="form-control form-select"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="cod">Cash on Delivery (COD)</option>
                  <option value="upi">UPI (Unified Payments Interface)</option>
                </select>
              </div>

              {paymentMethod === "upi" && (
                <div className="form-group">
                  <label>Your UPI ID (VPA)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="example@okaxis"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    required
                  />
                </div>
              )}

              <button type="submit" className="btn-primary-glow" disabled={loading || cart.length === 0}>
                {loading ? "Processing Order..." : "Confirm & Place Order"}
              </button>
            </form>
          </div>

          <div className="cart-summary-card">
            <h3>Summary</h3>
            <div style={{ marginTop: "1.5rem" }}>
              <div style={{ maxHeight: "150px", overflowY: "auto", marginBottom: "1.5rem", borderBottom: "2px solid var(--border)", paddingBottom: "1rem" }}>
                {cart.map((item) => (
                  <div key={item._id || item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                    <span style={{ color: "var(--text-muted)" }}>
                      {item.name} x {item.quantity}
                    </span>
                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="summary-row">
                <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span style={{ color: "var(--text-muted)" }}>GST (18%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total Amount</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Checkout;
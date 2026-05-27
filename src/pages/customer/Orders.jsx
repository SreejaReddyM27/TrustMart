import { useState, useEffect, useContext } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { AuthContext } from "../../context/AuthContext";
import { getOrders, updateOrderStatus } from "../../services/orderService";

function Orders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchMyOrders();
    }
  }, [user]);

  const fetchMyOrders = async () => {
    try {
      const response = await getOrders();
      // Filter orders to show only this customer's purchases
      const filtered = response.data.filter((order) => order.user === user._id);
      setOrders(filtered);
    } catch (err) {
      console.error("Error fetching customer orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOrder = async (orderId) => {
    try {
      await updateOrderStatus(orderId, "Completed");
      fetchMyOrders();
    } catch (err) {
      alert("Failed to confirm payment and delivery. Please try again.");
    }
  };

  const getEstimatedReachDate = (createdAtStr) => {
    // Fallback to order date or current date
    const baseDate = createdAtStr ? new Date(createdAtStr) : new Date();
    // Delivery estimated as exactly 2 days after order placement
    const reachDate = new Date(baseDate);
    reachDate.setDate(baseDate.getDate() + 2);
    
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    return reachDate.toLocaleDateString("en-US", options);
  };

  const getStepperStatus = (status) => {
    const steps = [
      { label: "Order Placed", completed: true, active: true },
      { label: "Vetted & Packed", completed: false, active: false },
      { label: "In Transit", completed: false, active: false },
      { label: "Escrow Finalized", completed: false, active: false }
    ];

    if (status === "Pending") {
      steps[1].active = true;
    } else if (status === "Delivered") {
      steps[1].completed = true;
      steps[2].completed = true;
      steps[2].active = true;
    } else if (status === "Completed") {
      steps[1].completed = true;
      steps[2].completed = true;
      steps[3].completed = true;
      steps[3].active = true;
    }

    return steps;
  };

  const renderStepper = (status) => {
    const steps = getStepperStatus(status);
    return (
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        margin: "2.5rem 0",
        position: "relative",
        padding: "0 10px"
      }}>
        {/* Progress Connecting Line */}
        <div style={{
          position: "absolute",
          top: "14px",
          left: "20px",
          right: "20px",
          height: "4px",
          background: "var(--border)",
          zIndex: 0
        }} />
        
        {/* Progress Active Color Indicator */}
        <div style={{
          position: "absolute",
          top: "14px",
          left: "20px",
          width: status === "Completed" ? "calc(100% - 40px)" : status === "Delivered" ? "66%" : "33%",
          height: "4px",
          background: "var(--primary)",
          zIndex: 1,
          transition: "all 0.3s ease"
        }} />

        {steps.map((step, idx) => (
          <div key={idx} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 2,
            position: "relative"
          }}>
            {/* Dot Indicator */}
            <div style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: step.completed || step.active ? "var(--primary)" : "#ffffff",
              border: `3px solid ${step.completed || step.active ? "var(--primary)" : "var(--border)"}`,
              color: step.completed || step.active ? "#ffffff" : "var(--text-muted)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "800",
              fontSize: "0.85rem",
              boxShadow: "0 2px 4px rgba(0,0,0,0.08)"
            }}>
              {step.completed ? "✓" : idx + 1}
            </div>
            
            {/* Step Label text */}
            <span style={{
              marginTop: "8px",
              fontSize: "0.7rem",
              fontWeight: "800",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              color: step.completed || step.active ? "var(--text-main)" : "var(--text-muted)",
              textAlign: "center"
            }}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <div className="page-header">
          <h1>Track Your Orders</h1>
          <p>Monitor your active deliveries, total payments, and shipping updates</p>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <h3 style={{ color: "var(--text-muted)" }}>Loading order tracking logs...</h3>
          </div>
        ) : orders.length === 0 ? (
          <div style={{ 
            textAlign: "center", 
            padding: "4rem 1rem", 
            background: "#ffffff", 
            border: "2px solid var(--border)" 
          }}>
            <h2 style={{ marginBottom: "1rem" }}>No orders placed yet</h2>
            <p style={{ color: "var(--text-muted)" }}>
              Explore our dynamic product catalog and complete your first checkout!
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "900px", margin: "0 auto" }}>
            {orders.map((order) => (
              <div 
                key={order._id || order.id} 
                style={{ 
                  background: "#ffffff", 
                  border: "3px solid var(--border)", 
                  padding: "2rem"
                }}
              >
                {/* Header Information */}
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center",
                  borderBottom: "2px solid var(--border)",
                  paddingBottom: "1rem",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                  gap: "10px"
                }}>
                  <div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>ORDER ID</span>
                    <h4 style={{ fontSize: "1.1rem", color: "#0f172a" }}>{order._id || order.id}</h4>
                  </div>
                  
                  <div>
                    <span style={{
                      background: order.status === "Completed" 
                        ? "#ecfdf5" 
                        : order.status === "Delivered" 
                          ? "#fffbeb" 
                          : "#eff6ff",
                      border: `1px solid ${
                        order.status === "Completed" 
                          ? "#10b981" 
                          : order.status === "Delivered" 
                            ? "#f59e0b" 
                            : "#3b82f6"
                      }`,
                      color: order.status === "Completed" 
                        ? "#059669" 
                        : order.status === "Delivered" 
                          ? "#b45309" 
                          : "#1d4ed8",
                      padding: "6px 14px",
                      fontWeight: "700",
                      fontSize: "0.85rem",
                      textTransform: "uppercase"
                    }}>
                      {order.status === "Completed" 
                        ? "Completed (Paid ✓)" 
                        : order.status === "Delivered" 
                          ? "Delivered (Awaiting Your Approval)" 
                          : "Pending Delivery (COD)"}
                    </span>
                  </div>
                </div>

                {/* Progress Stepper tracking */}
                {renderStepper(order.status)}

                {/* Approximate Reach Day Box */}
                <div style={{
                  margin: "1.5rem 0",
                  padding: "1.25rem",
                  background: order.status === "Completed" ? "#f0fdf4" : "#f0f7ff",
                  border: `2px solid ${order.status === "Completed" ? "#bbf7d0" : "#93c5fd"}`
                }}>
                  <span style={{ color: order.status === "Completed" ? "#15803d" : "#1d4ed8", fontSize: "0.75rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    {order.status === "Completed" ? "✓ Package Delivered" : "📅 Estimated Reach Day"}
                  </span>
                  <p style={{ margin: "4px 0 0 0", fontSize: "1rem", color: "var(--text-main)", fontWeight: "700" }}>
                    {order.status === "Completed" ? (
                      <>Your parcel was successfully delivered and checked on <strong>{getEstimatedReachDate(order.createdAt)}</strong>.</>
                    ) : (
                      <>Estimated Delivery Date: <strong style={{ color: "var(--primary)" }}>{getEstimatedReachDate(order.createdAt)}</strong> (Within 48 hours).</>
                    )}
                  </p>
                </div>

                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  flexWrap: "wrap", 
                  gap: "1.5rem",
                  marginTop: "1.5rem"
                }}>
                  <div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>DELIVERY DETAIL</span>
                    <p style={{ fontWeight: "600", fontSize: "0.95rem", color: "var(--text-main)", marginTop: "0.25rem" }}>
                      Marketplace Parcel Delivery
                    </p>
                  </div>
                  
                  <div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>PAYMENT METHOD</span>
                    <p style={{ fontWeight: "700", fontSize: "0.95rem", color: "#0f172a", textTransform: "uppercase", marginTop: "0.25rem" }}>
                      {order.paymentMethod || "COD"}
                    </p>
                  </div>

                  <div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>TOTAL INVOICE</span>
                    <p style={{ fontWeight: "800", fontSize: "1.2rem", color: "#0f172a", marginTop: "0.25rem" }}>
                      ₹{order.totalAmount?.toFixed(2)}
                    </p>
                  </div>
                </div>

                {order.status === "Delivered" && (
                  <div style={{ 
                    marginTop: "1.5rem", 
                    paddingTop: "1rem", 
                    borderTop: "2px solid var(--border)", 
                    display: "flex", 
                    justifyContent: "flex-end" 
                  }}>
                    <button
                      onClick={() => handleApproveOrder(order._id || order.id)}
                      className="btn-primary-glow"
                      style={{ 
                        margin: 0, 
                        padding: "0.65rem 1.5rem", 
                        background: "#10b981", 
                        borderColor: "#10b981", 
                        color: "#ffffff", 
                        fontWeight: "700",
                        fontSize: "0.9rem" 
                      }}
                    >
                      💳 Pay & Confirm Delivery
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Orders;
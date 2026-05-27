import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import API from "../../services/api";
import { getProducts } from "../../services/productService";
import { getOrders } from "../../services/orderService";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Admin pricing and discount edits
  const [editPrice, setEditPrice] = useState("");
  const [editOriginalPrice, setEditOriginalPrice] = useState("");

  const handleInspectProductClick = (item) => {
    setSelectedProduct(item);
    setEditPrice(item.price || "");
    setEditOriginalPrice(item.originalPrice || "");
  };

  const handleUpdatePrice = async (e) => {
    e.preventDefault();
    if (!editPrice) {
      alert("Regular Selling Price is required.");
      return;
    }
    try {
      await API.put(`/products/${selectedProduct._id}`, {
        price: Number(editPrice),
        originalPrice: editOriginalPrice ? Number(editOriginalPrice) : undefined
      });
      alert("Product pricing and discount updated successfully! ✓");
      fetchProducts(); // Refresh catalog
      setSelectedProduct(null); // Close modal
    } catch (err) {
      console.error("Error updating price:", err);
      alert("Failed to update product pricing. Please try again.");
    }
  };

  useEffect(() => {
    if (activeTab === "users") {
      fetchUsers();
    } else if (activeTab === "products") {
      fetchProducts();
    } else if (activeTab === "orders") {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await getProducts();
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <div className="page-header" style={{ textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1>Admin Control Portal</h1>
            <p>Monitor system user accounts, audit live catalogs, and track checkout transactions across TrustMart</p>
          </div>
          <span style={{ 
            background: "#fee2e2", 
            border: "2px solid var(--border)", 
            color: "var(--danger)", 
            padding: "0.5rem 1rem", 
            fontWeight: "700" 
          }}>
            Super Admin
          </span>
        </div>

        {/* Tab Headers */}
        <div style={{ 
          display: "flex", 
          borderBottom: "2px solid var(--border)", 
          marginBottom: "2rem",
          gap: "10px" 
        }}>
          <button 
            onClick={() => setActiveTab("users")}
            style={{
              padding: "1rem 2rem",
              background: activeTab === "users" ? "var(--primary)" : "transparent",
              color: activeTab === "users" ? "#ffffff" : "var(--text-main)",
              border: "none",
              borderBottom: activeTab === "users" ? "none" : "2px solid transparent",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            👥 User Directory
          </button>
          <button 
            onClick={() => setActiveTab("products")}
            style={{
              padding: "1rem 2rem",
              background: activeTab === "products" ? "var(--primary)" : "transparent",
              color: activeTab === "products" ? "#ffffff" : "var(--text-main)",
              border: "none",
              borderBottom: activeTab === "products" ? "none" : "2px solid transparent",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            📋 Catalog Audit
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            style={{
              padding: "1rem 2rem",
              background: activeTab === "orders" ? "var(--primary)" : "transparent",
              color: activeTab === "orders" ? "#ffffff" : "var(--text-main)",
              border: "none",
              borderBottom: activeTab === "orders" ? "none" : "2px solid transparent",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            📦 Platform Orders
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "users" && (
          <div style={{ background: "#ffffff", border: "2px solid var(--border)", padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Registered System Users ({users.length})</h2>
            {loading ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>Loading user accounts...</p>
            ) : users.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>No user accounts found in MongoDB.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--border)", background: "#f8fafc" }}>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>User ID</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Full Name</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Email Address</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Account Type / Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((item) => (
                      <tr key={item._id || item.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                          {item._id || item.id}
                        </td>
                        <td style={{ padding: "12px", fontWeight: "700" }}>{item.name}</td>
                        <td style={{ padding: "12px", color: "var(--text-main)" }}>{item.email}</td>
                        <td style={{ padding: "12px" }}>
                          <span style={{
                            background: item.role === "admin" ? "#fef2f2" : item.role === "manager" || item.role === "vendor" ? "#eff6ff" : "#f0fdf4",
                            border: `1px solid ${item.role === "admin" ? "#fca5a5" : item.role === "manager" || item.role === "vendor" ? "#bfdbfe" : "#bbf7d0"}`,
                            color: item.role === "admin" ? "#dc2626" : item.role === "manager" || item.role === "vendor" ? "#1d4ed8" : "#15803d",
                            padding: "4px 10px",
                            fontWeight: "700",
                            fontSize: "0.8rem",
                            textTransform: "uppercase"
                          }}>
                            {item.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "products" && (
          <div style={{ background: "#ffffff", border: "2px solid var(--border)", padding: "2rem" }}>
            {(() => {
              const filteredProducts = products.filter((product) => {
                const query = searchQuery.toLowerCase().trim();
                if (!query) return true;
                const nameMatch = product.name?.toLowerCase().includes(query);
                const vendorMatch = product.vendor?.name?.toLowerCase().includes(query);
                return nameMatch || vendorMatch;
              });

              return (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "15px" }}>
                    <div>
                      <h2 style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>Global Marketplace Products ({filteredProducts.length})</h2>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: 0 }}>
                        💡 Click on any product row below to inspect its detailed specifications, stock levels, and vetted supplier details
                      </p>
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="🔍 Search by product name or supplier name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ padding: "0.6rem 1rem", fontSize: "0.9rem", border: "2px solid var(--border)", width: "100%", maxWidth: "380px", margin: 0 }}
                    />
                  </div>

                  {loading ? (
                    <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>Loading active catalog...</p>
                  ) : filteredProducts.length === 0 ? (
                    <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>No products match your search.</p>
                  ) : (
                    <div style={{ overflowX: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                          <tr style={{ borderBottom: "2px solid var(--border)", background: "#f8fafc" }}>
                            <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Product ID</th>
                            <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Name</th>
                            <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Price</th>
                            <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Inventory Stock</th>
                            <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Associated Supplier</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredProducts.map((item) => (
                            <tr 
                              key={item._id || item.id} 
                              onClick={() => handleInspectProductClick(item)}
                              style={{ 
                                borderBottom: "1px solid var(--border)", 
                                cursor: "pointer", 
                                transition: "background 0.2s" 
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                            >
                              <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                                {item._id || item.id}
                              </td>
                              <td style={{ padding: "12px", fontWeight: "700", color: "var(--primary)" }}>{item.name}</td>
                              <td style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>₹{item.price}</td>
                              <td style={{ padding: "12px" }}>
                                <span style={{
                                  background: item.stock > 0 ? "#f0fdf4" : "#fef2f2",
                                  border: `1px solid ${item.stock > 0 ? "#bbf7d0" : "#fca5a5"}`,
                                  color: item.stock > 0 ? "#15803d" : "#dc2626",
                                  padding: "4px 10px",
                                  fontWeight: "700",
                                  fontSize: "0.8rem"
                                }}>
                                  {item.stock > 0 ? `${item.stock} Available` : "Out of Stock"}
                                </span>
                              </td>
                              <td style={{ padding: "12px", color: "var(--text-main)", fontWeight: "600", fontSize: "0.9rem" }}>
                                {item.vendor?.name || "System Allocated"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              );
            })()}

            {/* Product Details Modal Overlay */}
            {selectedProduct && (
              <div style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(15, 23, 42, 0.4)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
                padding: "1rem",
                boxSizing: "border-box"
              }}>
                <div style={{
                  background: "#ffffff",
                  border: "2px solid var(--border)",
                  width: "100%",
                  maxWidth: "680px",
                  padding: "2.5rem",
                  position: "relative"
                }}>
                  {/* Header */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "2px solid var(--border)",
                    paddingBottom: "1rem",
                    marginBottom: "2rem"
                  }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", fontWeight: "800", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Platform Product Audit
                      </span>
                      <h2 style={{ fontSize: "1.6rem", margin: "4px 0 0 0", color: "#0f172a" }}>Product Details</h2>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      style={{
                        background: "transparent",
                        border: "2px solid var(--border)",
                        color: "var(--text-main)",
                        fontWeight: "800",
                        padding: "6px 12px",
                        cursor: "pointer",
                        fontSize: "0.9rem"
                      }}
                    >
                      ✕ Close
                    </button>
                  </div>

                  {/* Grid Content */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                    {/* Left Side: Image Preview */}
                    <div style={{
                      border: "2px solid var(--border)",
                      height: "220px",
                      background: "#f8fafc",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden"
                    }}>
                      {selectedProduct.image && selectedProduct.image.startsWith("http") && selectedProduct.image !== "undefined" ? (
                        <img 
                          src={selectedProduct.image} 
                          alt={selectedProduct.name} 
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", color: "var(--text-muted)", padding: "1.5rem" }}>
                          <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                            <line x1="12" y1="22.08" x2="12" y2="12" />
                          </svg>
                          <span style={{ fontSize: "0.7rem", fontWeight: "800", textTransform: "uppercase", marginTop: "0.5rem", color: "#64748b" }}>
                            Package Placeholder
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Right Side: Details fields */}
                    <div>
                      <h3 style={{ fontSize: "1.3rem", margin: "0 0 0.5rem 0", color: "#0f172a" }}>{selectedProduct.name}</h3>
                      <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--primary)", marginBottom: "1rem" }}>
                        ₹{selectedProduct.price}
                      </div>

                      <div style={{ marginBottom: "1rem" }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Stock Status:</span>
                        <div style={{ marginTop: "4px" }}>
                          <span style={{
                            background: selectedProduct.stock > 0 ? "#f0fdf4" : "#fef2f2",
                            border: `1px solid ${selectedProduct.stock > 0 ? "#bbf7d0" : "#fca5a5"}`,
                            color: selectedProduct.stock > 0 ? "#15803d" : "#dc2626",
                            padding: "4px 10px",
                            fontWeight: "700",
                            fontSize: "0.8rem"
                          }}>
                            {selectedProduct.stock > 0 ? `${selectedProduct.stock} Units Available` : "Out of Stock"}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Product Description:</span>
                        <p style={{ margin: "4px 0 0 0", fontSize: "0.9rem", color: "var(--text-main)", lineHeight: "1.4" }}>
                          {selectedProduct.description || "Premium quality product selected from TrustMart catalog."}
                        </p>
                      </div>

                      {/* Admin Discount Control Panel */}
                      <div style={{
                        marginTop: "1.5rem",
                        padding: "1rem",
                        background: "#fffbeb",
                        border: "2px solid #fef3c7"
                      }}>
                        <h4 style={{ margin: "0 0 0.75rem 0", fontSize: "0.8rem", fontWeight: "800", color: "#b45309", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                          🛠️ Adjust Discount & Price Drop
                        </h4>
                        <form onSubmit={handleUpdatePrice} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          <div style={{ display: "flex", gap: "0.75rem" }}>
                            <div style={{ flex: 1 }}>
                              <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "700" }}>Selling Price (₹) *</label>
                              <input
                                type="number"
                                className="form-control"
                                style={{ padding: "4px 8px", fontSize: "0.85rem", border: "2px solid var(--border)", width: "100%", marginTop: "4px" }}
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                required
                              />
                            </div>
                            <div style={{ flex: 1 }}>
                              <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "700" }}>Original Retail (₹)</label>
                              <input
                                type="number"
                                className="form-control"
                                style={{ padding: "4px 8px", fontSize: "0.85rem", border: "2px solid var(--border)", width: "100%", marginTop: "4px" }}
                                value={editOriginalPrice}
                                onChange={(e) => setEditOriginalPrice(e.target.value)}
                                placeholder="None"
                              />
                            </div>
                          </div>
                          <button
                            type="submit"
                            style={{
                              background: "#ea580c",
                              color: "#ffffff",
                              border: "none",
                              padding: "6px 12px",
                              fontWeight: "700",
                              fontSize: "0.85rem",
                              textTransform: "uppercase",
                              cursor: "pointer",
                              textAlign: "center",
                              transition: "background 0.2s"
                            }}
                            onMouseEnter={(e) => e.target.style.background = "#c2410c"}
                            onMouseLeave={(e) => e.target.style.background = "#ea580c"}
                          >
                            Update Discount & Price
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>

                  {/* Vendor Attribution Panel */}
                  <div style={{
                    marginTop: "2rem",
                    padding: "1.25rem",
                    background: "#f8fafc",
                    border: "2px solid var(--border)"
                  }}>
                    <h4 style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", fontWeight: "800", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      🏪 Vetted Supplier Information
                    </h4>
                    {selectedProduct.vendor ? (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", fontSize: "0.9rem" }}>
                        <div>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Vendor Name:</span>
                          <p style={{ margin: "2px 0 0 0", fontWeight: "700" }}>{selectedProduct.vendor.name}</p>
                        </div>
                        <div>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Vendor Email:</span>
                          <p style={{ margin: "2px 0 0 0", fontWeight: "700" }}>{selectedProduct.vendor.email}</p>
                        </div>
                        <div style={{ gridColumn: "span 2" }}>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Reference DB ID:</span>
                          <p style={{ margin: "2px 0 0 0", fontFamily: "monospace", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                            {selectedProduct.vendor._id || selectedProduct.vendor}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: "600" }}>
                        System Allocated / Seeded Catalog Product (No specific Vendor profile assigned)
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div style={{ background: "#ffffff", border: "2px solid var(--border)", padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Global Platform Transactions ({orders.length})</h2>
            {loading ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>Loading purchase logs...</p>
            ) : orders.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>No customer transactions recorded yet.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--border)", background: "#f8fafc" }}>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Order ID</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Customer ID</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Items Quantity</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Total Amount</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Method</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Transaction Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id || order.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                          {order._id || order.id}
                        </td>
                        <td style={{ padding: "12px", color: "var(--text-main)" }}>
                          {order.user || "Guest User"}
                        </td>
                        <td style={{ padding: "12px", fontWeight: "700" }}>
                          {order.products?.reduce((acc, p) => acc + p.quantity, 0) || 0} units
                        </td>
                        <td style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>
                          ₹{order.totalAmount?.toFixed(2)}
                        </td>
                        <td style={{ padding: "12px", textTransform: "uppercase", fontSize: "0.85rem", fontWeight: "700" }}>
                          {order.paymentMethod || "cod"}
                        </td>
                        <td style={{ padding: "12px" }}>
                          <span style={{
                            background: "#eff6ff",
                            border: "1px solid #3b82f6",
                            color: "#1d4ed8",
                            padding: "4px 10px",
                            fontWeight: "700",
                            fontSize: "0.8rem"
                          }}>
                            {order.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default AdminDashboard;
import { useState, useEffect, useContext } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { AuthContext } from "../../context/AuthContext";
import { getProducts, addProduct, updateProduct } from "../../services/productService";
import { getOrders, updateOrderStatus } from "../../services/orderService";

function VendorDashboard() {
  const { user } = useContext(AuthContext);
  
  const [activeTab, setActiveTab] = useState("inventory");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form States for Add/Edit Product
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [formSuccess, setFormSuccess] = useState("");
  const [formError, setFormError] = useState("");

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch (err) {
      alert("Failed to update status. Please try again.");
    }
  };

  // Load Inventory & Orders
  useEffect(() => {
    if (activeTab === "inventory") {
      fetchProducts();
    } else if (activeTab === "orders") {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await getProducts();
      // Filter out products so only this specific vendor's products are displayed
      const isolated = response.data.filter((product) => {
        const productVendorId = product.vendor?._id || product.vendor;
        return productVendorId === user?._id;
      });
      setProducts(isolated);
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
      // Keep only orders that contain at least one product supplied by this vendor
      const isolatedOrders = response.data.filter((order) => {
        return order.products?.some((p) => {
          const productVendorId = p.product?.vendor?._id || p.product?.vendor || p.product;
          return productVendorId === user?._id;
        });
      });
      setOrders(isolatedOrders);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProductClick = (product) => {
    setEditingProduct(product);
    setName(product.name || "");
    setPrice(product.price || "");
    setOriginalPrice(product.originalPrice || "");
    setDescription(product.description || "");
    setStock(product.stock || "");
    setImage(product.image || "");
    setFormSuccess("");
    setFormError("");
    setActiveTab("edit-product");
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    setFormSuccess("");
    setFormError("");

    if (!name || !price) {
      setFormError("Name and Price are required.");
      return;
    }

    const payload = {
      name,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      description,
      stock: Number(stock) || 0,
      image: image || undefined,
      vendor: user?._id
    };

    try {
      await addProduct(payload);
      setFormSuccess("Product Added Successfully! ✓");
      
      // Clear Form Fields
      setName("");
      setPrice("");
      setOriginalPrice("");
      setDescription("");
      setStock("");
      setImage("");

      // Switch to Inventory Tab after 1.5 seconds
      setTimeout(() => {
        setFormSuccess("");
        setActiveTab("inventory");
      }, 1500);

    } catch (err) {
      setFormError("Failed to add product. Please check your connection.");
    }
  };

  const handleEditProductSubmit = async (e) => {
    e.preventDefault();
    setFormSuccess("");
    setFormError("");

    if (!name || !price) {
      setFormError("Name and Price are required.");
      return;
    }

    const payload = {
      name,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      description,
      stock: Number(stock) || 0,
      image: image || undefined,
      vendor: user?._id
    };

    try {
      await updateProduct(editingProduct._id || editingProduct.id, payload);
      setFormSuccess("Product Updated Successfully! ✓");
      
      // Clear Form Fields & edit state
      setEditingProduct(null);
      setName("");
      setPrice("");
      setOriginalPrice("");
      setDescription("");
      setStock("");
      setImage("");

      // Switch to Inventory Tab after 1.5 seconds
      setTimeout(() => {
        setFormSuccess("");
        setActiveTab("inventory");
      }, 1500);

    } catch (err) {
      setFormError("Failed to update product. Please check your connection.");
    }
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <div className="page-header" style={{ textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1>Vendor/Partner Dashboard</h1>
            <p>Manage your inventory catalog, add new products, and track customer purchases</p>
          </div>
          <span style={{ 
            background: "#eff6ff", 
            border: "2px solid var(--border)", 
            color: "var(--primary)", 
            padding: "0.5rem 1rem", 
            fontWeight: "700" 
          }}>
            Vetted Partner: {user?.name || "Vendor"}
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
            onClick={() => {
              setActiveTab("inventory");
              setEditingProduct(null);
            }}
            style={{
              padding: "1rem 2rem",
              background: activeTab === "inventory" ? "var(--primary)" : "transparent",
              color: activeTab === "inventory" ? "#ffffff" : "var(--text-main)",
              border: "none",
              borderBottom: activeTab === "inventory" ? "none" : "2px solid transparent",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            📋 Manage Inventory
          </button>
          <button 
            onClick={() => {
              setActiveTab("add-product");
              setEditingProduct(null);
              setName("");
              setPrice("");
              setDescription("");
              setStock("");
              setImage("");
            }}
            style={{
              padding: "1rem 2rem",
              background: activeTab === "add-product" ? "var(--primary)" : "transparent",
              color: activeTab === "add-product" ? "#ffffff" : "var(--text-main)",
              border: "none",
              borderBottom: activeTab === "add-product" ? "none" : "2px solid transparent",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            ➕ Add Product
          </button>

          {activeTab === "edit-product" && editingProduct && (
            <button 
              style={{
                padding: "1rem 2rem",
                background: "var(--primary)",
                color: "#ffffff",
                border: "none",
                fontWeight: "700",
                textTransform: "uppercase",
                fontSize: "0.9rem",
                cursor: "pointer"
              }}
            >
              ✏️ Edit Product
            </button>
          )}

          <button 
            onClick={() => {
              setActiveTab("orders");
              setEditingProduct(null);
            }}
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
            📦 Customer Orders
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "inventory" && (
          <div style={{ background: "#ffffff", border: "2px solid var(--border)", padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Live Store Catalog</h2>
            {loading ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>Loading store inventory...</p>
            ) : products.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontWeight: "600" }}>No products added yet. Head to "Add Product" to get started.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--border)", background: "#f8fafc" }}>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Product ID</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Name</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Price</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Description</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Stock Status</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((item) => (
                      <tr key={item._id || item.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                          {item._id || item.id}
                        </td>
                        <td style={{ padding: "12px", fontWeight: "700" }}>{item.name}</td>
                        <td style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>₹{item.price}</td>
                        <td style={{ padding: "12px", color: "var(--text-muted)", maxWidth: "250px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {item.description || "N/A"}
                        </td>
                        <td style={{ padding: "12px" }}>
                          <span style={{
                            background: item.stock > 0 ? "#ecfdf5" : "#fef2f2",
                            border: `1px solid ${item.stock > 0 ? "#10b981" : "#ef4444"}`,
                            color: item.stock > 0 ? "#059669" : "#dc2626",
                            padding: "4px 10px",
                            fontWeight: "700",
                            fontSize: "0.8rem"
                          }}>
                            {item.stock > 0 ? `${item.stock} Available` : "Out of Stock"}
                          </span>
                        </td>
                        <td style={{ padding: "12px" }}>
                          <button
                            onClick={() => handleEditProductClick(item)}
                            style={{
                              padding: "4px 10px",
                              background: "#eff6ff",
                              border: "1px solid #3b82f6",
                              color: "#1d4ed8",
                              fontWeight: "700",
                              fontSize: "0.8rem",
                              cursor: "pointer",
                              transition: "all 0.2s"
                            }}
                          >
                            Edit ✏️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "add-product" && (
          <div style={{ maxWidth: "600px", background: "#ffffff", border: "2px solid var(--border)", padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Add New Store Product</h2>
            
            <div style={{
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              padding: "1rem",
              marginBottom: "1.5rem",
              fontSize: "0.85rem",
              color: "#1d4ed8",
              lineHeight: "1.4"
            }}>
              💡 <strong>Discount Price Drop Tip:</strong> Want to offer a discount? Just enter the crossed-out <strong>Original Price</strong> next to your selling price. The system will automatically calculate and display the discount tag (e.g. -25% Drop) in the customer catalog!
            </div>
            
            {formSuccess && (
              <div className="alert-error" style={{ background: "#d1fae5", borderColor: "#10b981", color: "#065f46" }}>
                {formSuccess}
              </div>
            )}
            {formError && <div className="alert-error">{formError}</div>}

            <form onSubmit={handleAddProductSubmit}>
              <div className="form-group">
                <label>Product Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Wireless Ergonomic Keyboard"
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group" style={{ display: "flex", gap: "1rem" }}>
                <div style={{ flex: 1 }}>
                  <label>Price (INR) *</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="₹ 999"
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    required 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Original Price (Crossed-out) - Optional</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="e.g. ₹ 1200"
                    value={originalPrice} 
                    onChange={(e) => setOriginalPrice(e.target.value)} 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Initial Stock (Units)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="e.g. 50"
                    value={stock} 
                    onChange={(e) => setStock(e.target.value)} 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Product Image URL</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="https://example.com/product-image.jpg"
                  value={image} 
                  onChange={(e) => setImage(e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Short Product Description</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  placeholder="Explain key features, materials, and warranty specifications..."
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ resize: "none" }}
                />
              </div>

              <button type="submit" className="btn-primary-glow">
                Save & Add to Catalog
              </button>
            </form>
          </div>
        )}

        {activeTab === "edit-product" && editingProduct && (
          <div style={{ maxWidth: "600px", background: "#ffffff", border: "2px solid var(--border)", padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Edit Product Details</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1rem" }}>
              Modify fields below and save to update item in the live catalog
            </p>
            
            <div style={{
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              padding: "1rem",
              marginBottom: "1.5rem",
              fontSize: "0.85rem",
              color: "#1d4ed8",
              lineHeight: "1.4"
            }}>
              💡 <strong>Discount Price Drop Tip:</strong> Want to offer a discount? Just enter the crossed-out <strong>Original Price</strong> next to your selling price. The system will automatically calculate and display the discount tag (e.g. -25% Drop) in the customer catalog!
            </div>
            
            {formSuccess && (
              <div className="alert-error" style={{ background: "#d1fae5", borderColor: "#10b981", color: "#065f46" }}>
                {formSuccess}
              </div>
            )}
            {formError && <div className="alert-error">{formError}</div>}

            <form onSubmit={handleEditProductSubmit}>
              <div className="form-group">
                <label>Product Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group" style={{ display: "flex", gap: "1rem" }}>
                <div style={{ flex: 1 }}>
                  <label>Price (INR) *</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    required 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Original Price (Crossed-out) - Optional</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={originalPrice} 
                    onChange={(e) => setOriginalPrice(e.target.value)} 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Stock Count (Units)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={stock} 
                    onChange={(e) => setStock(e.target.value)} 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Product Image URL</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={image} 
                  onChange={(e) => setImage(e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Product Description</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ resize: "none" }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" className="btn-primary-glow" style={{ flex: 1, marginTop: 0 }}>
                  Save & Update Catalog
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    setEditingProduct(null);
                    setActiveTab("inventory");
                  }}
                  style={{
                    padding: "0.9rem 1.5rem",
                    border: "2px solid var(--border)",
                    color: "var(--text-main)",
                    fontWeight: "700",
                    background: "transparent",
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === "orders" && (
          <div style={{ background: "#ffffff", border: "2px solid var(--border)", padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Customer Purchase Transactions</h2>
            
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
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Items Count</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Total Price</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Payment Option</th>
                      <th style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>Transaction Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      // Filter products belonging to this vendor
                      const myProducts = order.products?.filter((p) => {
                        const productVendorId = p.product?.vendor?._id || p.product?.vendor || p.product;
                        return productVendorId === user?._id;
                      }) || [];

                      const myItemsCount = myProducts.reduce((acc, p) => acc + p.quantity, 0);
                      const mySubtotal = myProducts.reduce((acc, p) => acc + (p.product?.price || 0) * p.quantity, 0);
                      const myInvoiceTotal = mySubtotal * 1.18; // Apply 18% GST share

                      return (
                        <tr key={order._id || order.id} style={{ borderBottom: "1px solid var(--border)" }}>
                          <td style={{ padding: "12px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                            {order._id || order.id}
                          </td>
                          <td style={{ padding: "12px", color: "var(--text-main)" }}>
                            {order.user || "Guest User"}
                          </td>
                          <td style={{ padding: "12px", fontWeight: "700" }}>
                            {myItemsCount} items
                          </td>
                          <td style={{ padding: "12px", fontWeight: "700", color: "#0f172a" }}>
                            ₹{myInvoiceTotal.toFixed(2)}
                          </td>
                          <td style={{ padding: "12px", textTransform: "uppercase", fontSize: "0.85rem", fontWeight: "700" }}>
                            {order.paymentMethod || "cod"}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {order.status === "Completed" ? (
                              <span style={{
                                background: "#ecfdf5",
                                border: "1px solid #10b981",
                                color: "#059669",
                                padding: "6px 12px",
                                fontWeight: "700",
                                fontSize: "0.8rem",
                                display: "inline-block"
                              }}>
                                Completed (Paid ✓)
                              </span>
                            ) : (
                              <select
                                value={order.status || "Pending"}
                                onChange={(e) => handleStatusChange(order._id || order.id, e.target.value)}
                                style={{
                                  padding: "6px 10px",
                                  fontWeight: "700",
                                  fontSize: "0.85rem",
                                  border: "2px solid var(--border)",
                                  background: order.status === "Delivered" ? "#fffbeb" : "#eff6ff",
                                  color: order.status === "Delivered" ? "#b45309" : "#1d4ed8",
                                  outline: "none",
                                  cursor: "pointer"
                                }}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            )}
                          </td>
                        </tr>
                      );
                    })}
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

export default VendorDashboard;
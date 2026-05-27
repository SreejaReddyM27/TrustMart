import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { getProducts } from "../../services/productService";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [discountFilter, setDiscountFilter] = useState(null); // null, 10, 25, 50
  
  // New Category & Price Filter States
  const [maxPrice, setMaxPrice] = useState(100000);
  const [absoluteMax, setAbsoluteMax] = useState(100000);
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  const [loading, setLoading] = useState(true);

  const categories = [
    "Food & Groceries",
    "Electronics & Recreation",
    "Apparel & Fashion",
    "Household & Living",
    "General"
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();
      const sorted = (response.data || []).sort((a, b) => {
        const salesA = a.salesCount || 0;
        const salesB = b.salesCount || 0;
        return salesB - salesA;
      });
      setProducts(sorted);
      
      // Calculate dynamic max price limit based on actual catalog prices
      if (sorted.length > 0) {
        const prices = sorted.map(p => p.price);
        const peakPrice = Math.max(...prices);
        setMaxPrice(peakPrice);
        setAbsoluteMax(peakPrice);
      }
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.filter((item) => item !== cat);
      } else {
        return [...prev, cat];
      }
    });
  };

  const filteredProducts = products.filter((product) => {
    // 1. Search filter
    const query = searchQuery.toLowerCase();
    const nameMatch = product.name?.toLowerCase().includes(query);
    const descMatch = product.description?.toLowerCase().includes(query);
    if (!nameMatch && !descMatch) return false;

    // 2. Deals discount filter
    if (discountFilter !== null) {
      const hasPriceDrop = product.originalPrice && product.originalPrice > product.price;
      const discountPercentage = hasPriceDrop ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
      if (discountPercentage < discountFilter) return false;
    }

    // 3. Price budget filter (below this much money)
    if (product.price > maxPrice) return false;

    // 4. Category checkbox filter (tick required category)
    if (selectedCategories.length > 0) {
      const productCat = product.category || "General";
      if (!selectedCategories.includes(productCat)) return false;
    }

    return true;
  });

  return (
    <div className="page-container">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <h1>Product Catalog</h1>
          <p>Explore our premium collections curated just for you</p>
        </div>

        {/* Dynamic Search Bar */}
        <div style={{ maxWidth: "600px", margin: "0 auto 1.5rem auto" }}>
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search products by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: "0.85rem 1.25rem", fontSize: "1.05rem", border: "2px solid var(--border)" }}
          />
        </div>

        {/* Deals & Discount Quick Filters */}
        <div style={{ 
          display: "flex", 
          flexDirection: "row", 
          flexWrap: "wrap", 
          justifyContent: "center", 
          alignItems: "center", 
          gap: "1rem", 
          marginBottom: "3rem" 
        }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "800", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.5px" }}>
            🏷️ Deals Filter:
          </span>
          <button
            onClick={() => setDiscountFilter(null)}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "0.85rem",
              fontWeight: "800",
              textTransform: "uppercase",
              cursor: "pointer",
              background: discountFilter === null ? "var(--primary)" : "transparent",
              color: discountFilter === null ? "#ffffff" : "var(--text-main)",
              border: discountFilter === null ? "2px solid var(--primary)" : "2px solid var(--border)",
              transition: "all 0.2s ease"
            }}
          >
            All Products
          </button>
          <button
            onClick={() => setDiscountFilter(10)}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "0.85rem",
              fontWeight: "800",
              textTransform: "uppercase",
              cursor: "pointer",
              background: discountFilter === 10 ? "var(--primary)" : "transparent",
              color: discountFilter === 10 ? "#ffffff" : "var(--text-main)",
              border: discountFilter === 10 ? "2px solid var(--primary)" : "2px solid var(--border)",
              transition: "all 0.2s ease"
            }}
          >
            10% Off & More
          </button>
          <button
            onClick={() => setDiscountFilter(25)}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "0.85rem",
              fontWeight: "800",
              textTransform: "uppercase",
              cursor: "pointer",
              background: discountFilter === 25 ? "var(--primary)" : "transparent",
              color: discountFilter === 25 ? "#ffffff" : "var(--text-main)",
              border: discountFilter === 25 ? "2px solid var(--primary)" : "2px solid var(--border)",
              transition: "all 0.2s ease"
            }}
          >
            25% Off & More
          </button>
          <button
            onClick={() => setDiscountFilter(50)}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "0.85rem",
              fontWeight: "800",
              textTransform: "uppercase",
              cursor: "pointer",
              background: discountFilter === 50 ? "var(--primary)" : "transparent",
              color: discountFilter === 50 ? "#ffffff" : "var(--text-main)",
              border: discountFilter === 50 ? "2px solid var(--primary)" : "2px solid var(--border)",
              transition: "all 0.2s ease"
            }}
          >
            50% Off & More
          </button>
        </div>

        {/* Catalog Main Layout */}
        <div style={{ display: "flex", gap: "2.5rem", marginTop: "1rem", flexWrap: "wrap", alignItems: "flex-start" }}>
          {/* Left Sidebar Filter Section */}
          <aside style={{ 
            flex: "1 1 280px",
            maxWidth: "320px",
            background: "#ffffff", 
            border: "3px solid var(--border)", 
            padding: "2rem",
            boxSizing: "border-box"
          }}>
            <h3 style={{ fontSize: "1.2rem", borderBottom: "2px solid var(--border)", paddingBottom: "0.5rem", marginBottom: "1.5rem" }}>
              🛒 Filter Options
            </h3>
            
            {/* Price Slider Budget Filter */}
            <div style={{ marginBottom: "2rem" }}>
              <h4 style={{ fontSize: "0.95rem", color: "var(--text-main)", fontWeight: "800", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                💵 Max Budget (₹)
              </h4>
              <input
                type="range"
                min="0"
                max={absoluteMax}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: "100%", cursor: "pointer", accentColor: "var(--primary)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: "700", color: "var(--text-muted)", marginTop: "0.5rem" }}>
                <span>₹0</span>
                <span style={{ color: "var(--primary)", fontWeight: "800", fontSize: "0.95rem" }}>Below ₹{maxPrice}</span>
              </div>
            </div>

            {/* Category Checkboxes */}
            <div>
              <h4 style={{ fontSize: "0.95rem", color: "var(--text-main)", fontWeight: "800", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                📦 Food & Categories
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {categories.map((cat) => (
                  <label 
                    key={cat} 
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "0.5rem", 
                      fontSize: "0.95rem", 
                      fontWeight: "600",
                      color: selectedCategories.includes(cat) ? "var(--primary)" : "var(--text-main)",
                      cursor: "pointer" 
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryChange(cat)}
                      style={{ 
                        width: "18px", 
                        height: "18px", 
                        cursor: "pointer",
                        accentColor: "var(--primary)"
                      }}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>
            
            {/* Reset Filters Option */}
            {(selectedCategories.length > 0 || maxPrice < absoluteMax || discountFilter !== null) && (
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setMaxPrice(absoluteMax);
                  setDiscountFilter(null);
                }}
                style={{
                  width: "100%",
                  marginTop: "2rem",
                  padding: "0.6rem",
                  background: "#eff6ff",
                  border: "2px solid #3b82f6",
                  color: "#1d4ed8",
                  fontWeight: "800",
                  fontSize: "0.85rem",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#3b82f6";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#eff6ff";
                  e.currentTarget.style.color = "#1d4ed8";
                }}
              >
                Reset Filters ↺
              </button>
            )}
          </aside>

          {/* Right Product Grid */}
          <div style={{ flex: "1 1 500px" }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
                <h3>Loading premium catalog...</h3>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div style={{ 
                textAlign: "center", 
                padding: "4rem 2rem", 
                background: "#ffffff", 
                border: "3px solid var(--border)"
              }}>
                <h3 style={{ color: "var(--text-main)", marginBottom: "0.5rem" }}>No products match your filters</h3>
                <p style={{ color: "var(--text-muted)", margin: 0 }}>
                  Try relaxing your price limits or adjusting ticked categories to find items.
                </p>
              </div>
            ) : (
              <div className="product-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id || product.id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Products;
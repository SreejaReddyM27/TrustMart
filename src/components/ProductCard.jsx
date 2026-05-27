import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [added, setAdded] = useState(false);

  const url = product.image ? product.image.trim() : "";
  const isValidUrl = url && url.startsWith("http") && url !== "undefined";
  
  const [imgSrc, setImgSrc] = useState(isValidUrl ? url : "");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const freshUrl = product.image ? product.image.trim() : "";
    const freshIsValid = freshUrl && freshUrl.startsWith("http") && freshUrl !== "undefined";
    setImgSrc(freshIsValid ? freshUrl : "");
    setHasError(false);
  }, [product.image]);

  const handleImageError = () => {
    setHasError(true);
  };

  const isStaff = user && (user.role === "admin" || user.role === "manager" || user.role === "vendor");

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const hasPriceDrop = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasPriceDrop ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="product-card" style={{ position: "relative" }}>
      {product.salesCount >= 15 && (
        <div style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          background: "#fff",
          border: "2px solid #ea580c",
          color: "#ea580c",
          padding: "4px 8px",
          fontSize: "0.7rem",
          fontWeight: "800",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          zIndex: 1
        }}>
          🔥 TRENDING ({product.salesCount} sold)
        </div>
      )}

      <div className="product-img-wrapper">
        {imgSrc && !hasError ? (
          <img 
            src={imgSrc} 
            alt={product.name} 
            onError={handleImageError} 
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{
            width: "100%",
            height: "100%",
            background: "#f8fafc",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "var(--text-muted)",
            padding: "2rem",
            boxSizing: "border-box"
          }}>
            <svg 
              width="48" 
              height="48" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              style={{ color: "#94a3b8", marginBottom: "0.5rem" }}
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <span style={{ 
              fontSize: "0.75rem", 
              fontWeight: "800", 
              textTransform: "uppercase", 
              letterSpacing: "0.05em", 
              color: "#64748b" 
            }}>
              TrustMart Package
            </span>
          </div>
        )}
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">
          {product.description || "Premium quality product selected from TrustMart catalog."}
        </p>
        
        <div className="product-footer" style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "stretch", marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
            {hasPriceDrop && (
              <span style={{ textDecoration: "line-through", color: "var(--text-muted)", marginRight: "8px", fontSize: "0.9rem" }}>
                ₹{product.originalPrice}
              </span>
            )}
            <span className="product-price" style={{ color: hasPriceDrop ? "var(--danger)" : "var(--primary)", fontWeight: "800" }}>
              ₹{product.price}
            </span>
            {hasPriceDrop && (
              <span style={{
                background: "rgba(220, 38, 38, 0.1)",
                color: "var(--danger)",
                fontSize: "0.7rem",
                fontWeight: "800",
                padding: "2px 6px",
                marginLeft: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                -{discountPercentage}% Drop
              </span>
            )}
          </div>

          {!isStaff && (
            <button 
              className={`btn-add-cart ${added ? "btn-add-cart-success" : ""}`} 
              onClick={handleAdd}
              disabled={added}
              style={{ width: "100%", marginTop: 0 }}
            >
              {added ? "Added Successfully! ✓" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
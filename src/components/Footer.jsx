import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [activeModal, setActiveModal] = useState(null);

  const renderModal = () => {
    if (!activeModal) return null;

    let title = "";
    let content = null;

    if (activeModal === "tos") {
      title = "Terms of Service";
      content = (
        <div>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
            Welcome to TrustMart. By accessing our platform, you agree to comply with the following operational policies.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>1. Escrow & Double-Approval</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                All payments for delivered items are held in escrow. Customers retain the right to inspect goods upon delivery and reject the delivery if it does not meet quality expectations.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>2. Vendor Obligations</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Verified suppliers must provide accurate stock descriptions, high-quality images, and maintain actual inventory counts. Counterfeits or expired items are strictly prohibited.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>3. Fair Platform Conduct</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Any form of artificial review inflation, delivery coordination manipulation, or system exploitation will result in immediate supplier termination and catalog exclusion.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (activeModal === "privacy") {
      title = "Privacy Assurance";
      content = (
        <div>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
            At TrustMart, your personal privacy and data safety are our top priorities. We protect your information with state-of-the-art measures.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>1. Zero-Data Sale Guarantee</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                We will never sell, lease, or monetize your search behaviors, purchases, or profile metrics to third-party advertising companies.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>2. Strict Data Minimization</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                We only collect information required for standard shipping operations: name, phone number, and physical delivery address.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>3. Delivery Safeguard</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Your shipping address and contact number are only disclosed to the specific vendor fulfilling your current order, and are automatically masked post-delivery.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (activeModal === "vetting") {
      title = "Supplier Vetting Guidelines";
      content = (
        <div>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
            TrustMart ensures every vendor on our network meets rigorous quality and authenticity standards.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>1. Document Verification</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                All merchants undergo thorough identity audits, government tax registration checks, and food hygiene licensing inspections (where applicable).
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>2. Continuous Quality Metrics</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                We maintain active performance ratings for return frequencies, delivery speed, and customer satisfaction. Failure to meet standard thresholds triggers automated catalog suspension.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>3. Transparent Sourcing</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Suppliers are required to declare where their products are packaged and sourced, keeping our community informed about local origin claims.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (activeModal === "deals") {
      title = "Featured Deals & Campaigns";
      content = (
        <div>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
            Explore special purchase offers and catalog campaigns currently running live across our multi-vendor directory.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>1. Direct-From-Farm Morning Discounts</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Fresh agricultural goods and perishables uploaded by verified farmers between 6:00 AM and 9:00 AM feature an automatic 10% direct discount.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>2. Unified Shipping Bundles</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Order multiple products from the same verified merchant in a single transaction to automatically qualify for unified shipping discounts and custom packaging.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>3. Weekend Free Escrow Delivery</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Every Saturday and Sunday, home delivery coordinates qualify for free delivery fees, fully sponsored by the TrustMart logistics fund.
              </p>
            </div>
          </div>
        </div>
      );
    } else if (activeModal === "partner") {
      title = "Partner Registration Guide";
      content = (
        <div>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
            Become a verified local merchant on TrustMart and showcase your catalog to thousands of shoppers.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>Step 1: Account Registration</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Click "Register" in the main Navbar, fill out your company email, and select the **Vendor** role.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>Step 2: Profile Audit</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Our operations team will review your business credentials and verify your identity within 24 hours.
              </p>
            </div>
            <div>
              <h5 style={{ fontSize: "1.1rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: "800" }}>Step 3: Go Live</h5>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                Once verified, access your high-fidelity Vendor Dashboard to add products, adjust stock levels, and fulfill incoming orders!
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(15, 23, 42, 0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "1rem"
      }} onClick={() => setActiveModal(null)}>
        <div style={{
          backgroundColor: "#ffffff",
          border: "3px solid var(--border)",
          maxWidth: "600px",
          width: "100%",
          padding: "2rem",
          position: "relative",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        }} onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid var(--border)",
            paddingBottom: "1rem",
            marginBottom: "1.5rem"
          }}>
            <h3 style={{ margin: 0, fontSize: "1.5rem", color: "#0f172a" }}>{title}</h3>
            <button
              onClick={() => setActiveModal(null)}
              style={{
                background: "transparent",
                border: "2px solid var(--border)",
                cursor: "pointer",
                padding: "6px 12px",
                fontWeight: "800",
                fontSize: "0.85rem",
                color: "var(--text-main)",
                textTransform: "uppercase",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--danger)";
                e.currentTarget.style.color = "var(--danger)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-main)";
              }}
            >
              ✕ CLOSE
            </button>
          </div>

          {/* Content Area */}
          <div style={{ maxHeight: "350px", overflowY: "auto", paddingRight: "5px" }}>
            {content}
          </div>
        </div>
      </div>
    );
  };

  return (
    <footer style={{
      background: "#dbeafe",
      borderTop: "2px solid var(--border)",
      padding: "4rem 4% 2rem 4%",
      color: "var(--text-main)",
      marginTop: "auto"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "3rem",
        marginBottom: "3rem"
      }}>
        {/* Brand Section */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: "var(--primary)" }}
            >
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span style={{ fontWeight: 800, color: "var(--primary)", fontSize: "1.25rem" }}>TrustMart</span>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6", margin: 0 }}>
            The trusted multi-vendor marketplace verified for authentic local quality, fresh goods, and double-approval safe deliveries.
          </p>
        </div>

        {/* Catalog Links */}
        <div>
          <h4 style={{ margin: "0 0 1rem 0", fontSize: "0.95rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.05em", color: "#0f172a" }}>
            Shop Catalog
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <li>
              <Link to="/products" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}>
                All Products
              </Link>
            </li>
            <li>
              <button
                onClick={() => setActiveModal("deals")}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
              >
                Featured Deals
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveModal("partner")}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
              >
                Partner Registration
              </button>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4 style={{ margin: "0 0 1rem 0", fontSize: "0.95rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.05em", color: "#0f172a" }}>
            Platform Info
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <li>
              <button
                onClick={() => setActiveModal("tos")}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
              >
                Terms of Service
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveModal("privacy")}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
              >
                Privacy Assurance
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveModal("vetting")}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary)"}
                onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
              >
                Vetting Guidelines
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ margin: "0 0 1rem 0", fontSize: "0.95rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.05em", color: "#0f172a" }}>
            Contact Support
          </h4>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6", margin: "0 0 0.5rem 0" }}>
            📍 TrustMart HQ, Hyderabad, India
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6", margin: "0 0 0.5rem 0" }}>
            📧 support@trustmart.com
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6", margin: 0 }}>
            📞 +91 9032997146
          </p>
        </div>
      </div>

      {/* Copyright Line */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        borderTop: "2px solid var(--border)",
        paddingTop: "1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px"
      }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 }}>
          © 2026 TrustMart marketplace. Vetted, Vouched, and Delivered securely.
        </p>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem" }}>
          <span style={{ color: "var(--text-muted)" }}>Created by person who saw dreams to fulfill dreams of real families</span>
        </div>
      </div>

      {/* Render interactive modal */}
      {renderModal()}
    </footer>
  );
}

export default Footer;
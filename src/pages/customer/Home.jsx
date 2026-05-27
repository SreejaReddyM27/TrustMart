import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Home() {
  const [activeTab, setActiveTab] = useState("tos");

  const tabContents = {
    tos: {
      title: "Terms of Service",
      subtitle: "Platform policies governing double-approval operations and buyer safety.",
      emoji: "📄",
      items: [
        {
          title: "1. Escrow & Double-Approval Delivery",
          desc: "All buyer funds are held securely in escrow. Transactions are only finalized when the buyer physically inspects and approves the order upon delivery."
        },
        {
          title: "2. Merchant Conduct & Standards",
          desc: "All verified sellers are legally bound to deliver products exactly as pictured and described. Expired or duplicate listing uploads result in immediate ban."
        },
        {
          title: "3. Prohibited Exploitation Guidelines",
          desc: "Artificial rating manipulation, rating farming, or coordinate spoofing are strictly forbidden and monitored by automated administrative scripts."
        }
      ]
    },
    privacy: {
      title: "Privacy Assurance",
      subtitle: "How we secure and protect our user data with state-of-the-art measures.",
      emoji: "🛡️",
      items: [
        {
          title: "1. Zero Third-Party Advertising Sharing",
          desc: "We guarantee that your purchase records, browsing habits, and profiles will never be sold, leased, or distributed to advertisers."
        },
        {
          title: "2. Minimal Address & Contact Disclosures",
          desc: "We only record details essential for shipping. Merchant fulfillment logs are strictly restricted to name, phone number, and delivery location."
        },
        {
          title: "3. Complete Database Data Encryption",
          desc: "Sensitive merchant records, order history tokens, and profile datasets are protected using standard bank-grade database security."
        }
      ]
    },
    vetting: {
      title: "Merchant Vetting Criteria",
      subtitle: "The strict validation workflows TrustMart uses to confirm quality.",
      emoji: "🔍",
      items: [
        {
          title: "1. Mandatory Physical Site Inspections",
          desc: "Every applicant vendor is subject to physical verification of store properties, stock storage quality, and food preparation hygiene before going live."
        },
        {
          title: "2. Automated Performance Audits",
          desc: "Merchants maintaining order cancellation rates above 5% or delivery delays over 48 hours are placed under auto-review and temporarily suspended."
        },
        {
          title: "3. Verified Product Traceability",
          desc: "All suppliers are required to declare packaging origins, harvesting dates, and material sources to promote transparent local supply chains."
        }
      ]
    },
    deals: {
      title: "Featured Active Campaigns",
      subtitle: "Unified multi-vendor discounts and regional shipping promo programs.",
      emoji: "🎁",
      items: [
        {
          title: "1. Morning Harvest Farm Discounts",
          desc: "Purchase perishables, fresh farm products, and dairy uploaded by farmers between 6:00 AM and 9:00 AM to enjoy a flat 10% direct discount."
        },
        {
          title: "2. Verified Supplier Delivery Bundles",
          desc: "Combine multiple items from the same supplier in one transaction to automatically merge shipping logistics and lower delivery fees."
        },
        {
          title: "3. Weekend Free Logistics Sponsorship",
          desc: "Every Saturday and Sunday, home delivery orders enjoy free standard delivery fees, fully subsidized by the TrustMart regional merchant fund."
        }
      ]
    },
    partner: {
      title: "Supplier Onboarding Walkthrough",
      subtitle: "Simple step-by-step guidance on how local merchants register and set up.",
      emoji: "📈",
      items: [
        {
          title: "Step 1: Complete Portal Registration",
          desc: "Click 'Register' in the navbar, select the 'Vendor' role in the system dropdown, and input your merchant profile details."
        },
        {
          title: "Step 2: Operations Audit Verification",
          desc: "Our verification compliance crew will check store credentials, licensing files, and identity declarations within 24 hours."
        },
        {
          title: "Step 3: Upload Inventory & Receive Payouts",
          desc: "Gain access to your high-fidelity merchant dashboard, upload catalog packages with stock figures, and fulfill orders with automatic payouts."
        }
      ]
    }
  };

  const currentTab = tabContents[activeTab];

  return (
    <div className="page-container">
      <Navbar />
      
      <main className="main-content" style={{ padding: "3rem 4%", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Hero Section */}
        <section style={{ 
          display: "flex", 
          flexDirection: "row", 
          flexWrap: "wrap", 
          alignItems: "center", 
          gap: "3rem", 
          padding: "3rem 0",
          borderBottom: "2px solid var(--border)"
        }}>
          <div style={{ flex: "1 1 500px" }}>
            <h1 style={{ 
              fontSize: "3.5rem", 
              lineHeight: "1.1", 
              color: "#0f172a", 
              marginBottom: "1.5rem" 
            }}>
              The Trusted <span style={{ color: "var(--primary)" }}>Multi-Vendor</span> Marketplace.
            </h1>
            <p style={{ 
              fontSize: "1.25rem", 
              color: "var(--text-muted)", 
              marginBottom: "2rem",
              lineHeight: "1.6"
            }}>
              Discover premium products verified for quality, safety, and authentic craftsmanship. Shop securely with zero complications.
            </p>
            <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
              <Link to="/products" className="btn-primary-glow" style={{ 
                padding: "1rem 2.5rem", 
                fontSize: "1.1rem", 
                textDecoration: "none", 
                textAlign: "center",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                width: "auto",
                marginTop: 0,
                boxSizing: "border-box",
                color: "#ffffff"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#ffffff";
              }}
              >
                Browse Products
              </Link>
              <Link to="/register" style={{ 
                padding: "1rem 2.5rem", 
                fontSize: "1.1rem", 
                textDecoration: "none", 
                textAlign: "center",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                border: "2px solid var(--border)",
                color: "var(--text-main)",
                fontWeight: "800",
                width: "auto",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                background: "transparent",
                boxSizing: "border-box",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--primary)";
                e.currentTarget.style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-main)";
              }}
              >
                Create Account
              </Link>
            </div>
          </div>
          
          <div style={{ flex: "1 1 400px", textAlign: "center" }}>
            <img 
              src="/marketplace_banner.png" 
              alt="TrustMart Marketplace Illustration" 
              style={{ 
                width: "100%", 
                maxHeight: "380px", 
                objectFit: "contain", 
                border: "2px solid var(--border)", 
                padding: "10px",
                background: "#ffffff"
              }} 
            />
          </div>
        </section>

        {/* Feature Grid / Core Values */}
        <section style={{ padding: "4rem 0", borderBottom: "2px solid var(--border)" }}>
          <h2 style={{ fontSize: "2.25rem", textAlign: "center", marginBottom: "3.5rem", color: "#0f172a" }}>
            Why Families & Shoppers Trust TrustMart
          </h2>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
            gap: "2.5rem" 
          }}>
            <div style={{ 
              background: "#ffffff", 
              border: "3px solid var(--border)", 
              padding: "2.5rem 2rem",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
            }}>
              <div style={{ fontSize: "2.75rem", marginBottom: "1rem" }}>🥗</div>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.85rem", color: "#0f172a", fontWeight: "800" }}>Guaranteed Quality & Freshness</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Every single local merchant is manually verified by us. We guarantee authentic items, delicious groceries, and honest descriptions with zero duplicates.
              </p>
            </div>

            <div style={{ 
              background: "#ffffff", 
              border: "3px solid var(--border)", 
              padding: "2.5rem 2rem",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
            }}>
              <div style={{ fontSize: "2.75rem", marginBottom: "1rem" }}>🛡️</div>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.85rem", color: "#0f172a", fontWeight: "800" }}>Double-Approval Delivery Safety</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Never worry about lost cash or packages again. For home deliveries, the transaction is only finalized when you inspect the goods and confirm the payment yourself.
              </p>
            </div>

            <div style={{ 
              background: "#ffffff", 
              border: "3px solid var(--border)", 
              padding: "2.5rem 2rem",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
            }}>
              <div style={{ fontSize: "2.75rem", marginBottom: "1rem" }}>👵</div>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.85rem", color: "#0f172a", fontWeight: "800" }}>Simple & Stress-Free Shopping</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>
                No complex dropdowns, heavy downloads, or frustrating password restrictions. A clean, clear interface built so grandparents and kids can shop with ease.
              </p>
            </div>
          </div>
        </section>

        {/* Stateful Information Hub Hub Section */}
        <section style={{ padding: "4rem 0 2rem 0" }}>
          <h2 style={{ fontSize: "2.25rem", textAlign: "center", marginBottom: "0.5rem", color: "#0f172a" }}>
            Platform Standards & Information Hub
          </h2>
          <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "3rem" }}>
            Select a directory tab below to read verified guidelines and policies.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* Tabs Row */}
            <div style={{ 
              display: "flex", 
              flexWrap: "wrap", 
              gap: "1rem", 
              justifyContent: "center",
              borderBottom: "2px solid var(--border)",
              paddingBottom: "1.5rem"
            }}>
              {Object.keys(tabContents).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  style={{
                    padding: "0.85rem 1.75rem",
                    fontSize: "0.95rem",
                    fontWeight: "800",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    cursor: "pointer",
                    background: activeTab === key ? "#dbeafe" : "transparent",
                    color: activeTab === key ? "var(--primary)" : "var(--text-muted)",
                    border: activeTab === key ? "3px solid var(--primary)" : "2px solid var(--border)",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== key) {
                      e.currentTarget.style.borderColor = "var(--primary)";
                      e.currentTarget.style.color = "var(--primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== key) {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.color = "var(--text-muted)";
                    }
                  }}
                >
                  {tabContents[key].emoji} {tabContents[key].title}
                </button>
              ))}
            </div>

            {/* Content Display Card */}
            <div style={{
              background: "#ffffff",
              border: "3px solid var(--border)",
              padding: "3rem 2.5rem",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "2.5rem" }}>{currentTab.emoji}</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.75rem", color: "#0f172a" }}>{currentTab.title}</h3>
                  <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "1rem" }}>{currentTab.subtitle}</p>
                </div>
              </div>

              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
                gap: "2.5rem",
                marginTop: "2.5rem",
                borderTop: "2px solid var(--border)",
                paddingTop: "2rem"
              }}>
                {currentTab.items.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <h4 style={{ fontSize: "1.15rem", color: "#0f172a", fontWeight: "800", margin: 0 }}>
                      {item.title}
                    </h4>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6", margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
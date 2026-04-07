import React, { useEffect, useState } from "react";
import axios from "axios";

const SchemesPage = () => {
  const [schemes, setSchemes] = useState([]);
  const [category, setCategory] = useState("");
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch schemes list
  const fetchSchemes = async () => {
    setLoading(true);
    try {
      let url = "http://localhost:5000/api/schemes";

      if (category) {
        url = `http://localhost:5000/api/schemes/category/${category}`;
      }

      const res = await axios.get(url);
      setSchemes(res.data);
      setSelectedScheme(null);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Fetch full details
  const handleClick = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/schemes/${id}`
      );
      setSelectedScheme(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [category]);

  return (
    <div style={styles.container}>
      {/* LEFT PANEL */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h3 style={styles.headerTitle}>📂 Government Schemes</h3>
          <p style={styles.headerSubtitle}>Find schemes that match your needs</p>
        </div>

        <div style={styles.filterSection}>
          <label style={styles.filterLabel}>Filter by Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.dropdown}
          >
            <option value="">All Categories</option>
            <option value="Education">🎓 Education</option>
            <option value="Agriculture">🌾 Agriculture</option>
            <option value="Social">🤝 Social Welfare</option>
            <option value="Business">💼 Business & Entrepreneurship</option>
          </select>
        </div>

        <div style={styles.schemesHeader}>
          <h4 style={styles.schemesTitle}>Available Schemes</h4>
          <span style={styles.schemesCount}>{schemes.length} schemes</span>
        </div>

        {loading ? (
          <div style={styles.loaderContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Loading schemes...</p>
          </div>
        ) : (
          <div style={styles.list}>
            {schemes.length === 0 ? (
              <div style={styles.emptyState}>
                <p>No schemes found in this category</p>
              </div>
            ) : (
              schemes.map((s) => (
                <div
                  key={s._id}
                  style={{
                    ...styles.item,
                    ...(selectedScheme?._id === s._id ? styles.itemActive : {})
                  }}
                  onClick={() => handleClick(s._id)}
                >
                  <div style={styles.itemIcon}>📋</div>
                  <div style={styles.itemContent}>
                    <b style={styles.itemTitle}>{s.name}</b>
                    <p style={styles.small}>
                      {s.schemeCategory || "General"}
                    </p>
                  </div>
                  <div style={styles.itemArrow}>→</div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.details}>
        {selectedScheme ? (
          <div style={styles.detailsContent}>
            <div style={styles.detailsHeader}>
              <div style={styles.categoryBadge}>
                {selectedScheme.schemeCategory || "General"}
              </div>
              <h2 style={styles.detailsTitle}>{selectedScheme.name}</h2>
            </div>

            <div style={styles.detailsGrid}>
              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>✅</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoTitle}>Eligibility Criteria</h4>
                  <p style={styles.infoText}>{selectedScheme.eligibility}</p>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>🎁</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoTitle}>Benefits</h4>
                  <p style={styles.infoText}>{selectedScheme.benefits}</p>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>📝</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoTitle}>Application Process</h4>
                  <p style={styles.infoText}>{selectedScheme.application}</p>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={styles.infoIcon}>📄</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoTitle}>Required Documents</h4>
                  <p style={styles.infoText}>{selectedScheme.documents}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={styles.emptyDetails}>
            <div style={styles.emptyDetailsIcon}>👈</div>
            <h3 style={styles.emptyDetailsTitle}>Select a scheme to view details</h3>
            <p style={styles.emptyDetailsText}>Choose any scheme from the left panel to see complete information</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif",
    overflow: "hidden"
  },
  sidebar: {
    width: "340px",
    background: "white",
    boxShadow: "4px 0 20px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  },
  sidebarHeader: {
    padding: "28px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white"
  },
  headerTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "600",
    letterSpacing: "-0.3px"
  },
  headerSubtitle: {
    margin: "8px 0 0 0",
    fontSize: "13px",
    opacity: 0.9
  },
  filterSection: {
    padding: "20px 24px",
    borderBottom: "1px solid #eef2f6"
  },
  filterLabel: {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    color: "#8898aa",
    marginBottom: "8px"
  },
  dropdown: {
    width: "100%",
    padding: "10px 12px",
    fontSize: "14px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    background: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    outline: "none",
    fontFamily: "inherit"
  },
  dropdownHover: {
    borderColor: "#667eea"
  },
  schemesHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    background: "#f8fafc",
    borderBottom: "1px solid #eef2f6"
  },
  schemesTitle: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "600",
    color: "#2d3748"
  },
  schemesCount: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#667eea",
    background: "#eef2ff",
    padding: "4px 10px",
    borderRadius: "20px"
  },
  list: {
    flex: 1,
    overflowY: "auto",
    padding: "8px"
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 16px",
    marginBottom: "6px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    backgroundColor: "white",
    border: "1px solid transparent"
  },
  itemActive: {
    background: "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
    borderColor: "#667eea",
    transform: "translateX(4px)"
  },
  itemIcon: {
    fontSize: "20px",
    minWidth: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f1f5f9",
    borderRadius: "8px"
  },
  itemContent: {
    flex: 1
  },
  itemTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1e293b",
    display: "block",
    marginBottom: "4px"
  },
  small: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0
  },
  itemArrow: {
    fontSize: "14px",
    color: "#cbd5e1",
    transition: "transform 0.2s ease"
  },
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    gap: "12px"
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "3px solid #e2e8f0",
    borderTopColor: "#667eea",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite"
  },
  loadingText: {
    color: "#94a3b8",
    fontSize: "13px",
    margin: 0
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#94a3b8",
    fontSize: "13px"
  },
  details: {
    flex: 1,
    overflowY: "auto",
    padding: "40px"
  },
  detailsContent: {
    maxWidth: "900px",
    margin: "0 auto"
  },
  detailsHeader: {
    marginBottom: "32px",
    paddingBottom: "24px",
    borderBottom: "2px solid rgba(255, 255, 255, 0.2)"
  },
  categoryBadge: {
    display: "inline-block",
    background: "rgba(255, 255, 255, 0.2)",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    color: "white",
    marginBottom: "16px",
    backdropFilter: "blur(10px)"
  },
  detailsTitle: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "700",
    color: "white",
    lineHeight: "1.3",
    letterSpacing: "-0.5px"
  },
  detailsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  infoCard: {
    display: "flex",
    gap: "16px",
    background: "white",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease, boxShadow 0.2s ease"
  },
  infoIcon: {
    fontSize: "32px",
    minWidth: "48px"
  },
  infoContent: {
    flex: 1
  },
  infoTitle: {
    margin: "0 0 12px 0",
    fontSize: "16px",
    fontWeight: "600",
    color: "#1e293b"
  },
  infoText: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#475569"
  },
  emptyDetails: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    textAlign: "center"
  },
  emptyDetailsIcon: {
    fontSize: "64px",
    marginBottom: "20px",
    opacity: 0.9
  },
  emptyDetailsTitle: {
    margin: "0 0 12px 0",
    fontSize: "24px",
    fontWeight: "600",
    color: "white"
  },
  emptyDetailsText: {
    margin: 0,
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.8)",
    maxWidth: "320px"
  }
};

// Add keyframe animation
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .scheme-item:hover {
    background: #f8fafc;
    transform: translateX(4px);
  }
  
  .scheme-item:hover .item-arrow {
    transform: translateX(4px);
  }
  
  .info-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
  
  select:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  ::-webkit-scrollbar {
    width: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

document.head.appendChild(styleSheet);

export default SchemesPage;
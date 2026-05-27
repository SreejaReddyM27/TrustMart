import { useState, useContext } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const infoMessage = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginUser({ email, password });
      login(response.data);

      const role = response.data.role;
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "manager" || role === "vendor") {
        navigate("/vendor/dashboard");
      } else {
        navigate("/products");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="auth-wrapper">
        <div className="auth-card">
          <h1>Welcome Back</h1>
          <p>Login to your TrustMart account</p>

          {infoMessage && (
            <div 
              className="alert-error" 
              style={{ background: "#e0f2fe", borderColor: "#bae6fd", color: "#0369a1" }}
            >
              {infoMessage}
            </div>
          )}
          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary-glow" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="auth-footer">
            Don't have an account? <Link to="/register">Register here</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
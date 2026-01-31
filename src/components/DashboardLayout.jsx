import "./DashboardLayout.css";
import { useNavigate } from "react-router-dom";

export default function DashboardLayout({ title, menu, children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dash-layout">

      {/* ===== Sidebar ===== */}
      <div className="dash-sidebar">
        <h2 className="logo">AdminDashboard</h2>

        {menu.map(item => (
          <button
            key={item.label}
            onClick={item.onClick}
            className="menu-btn"
          >
            {item.label}
          </button>
        ))}

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* ===== Main Area ===== */}
      <div className="dash-main">

        <div className="dash-header">
          <h3>{title}</h3>
        </div>

        <div className="dash-content">
          {children}
        </div>

      </div>
    </div>
  );
}

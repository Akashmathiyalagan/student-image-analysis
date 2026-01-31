import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../styles/common.css";

export default function StudentGallery() {
  const { logout } = useAuth();
  const [images, setImages] = useState([]);

  useEffect(() => {
    api.get("/images/student").then(res => {
      setImages(res.data);
    });
  }, []);

  const handleLogout = () => {
    logout();
    window.location = "/";
  };

  return (
    <div className="container">
      <div style={{ textAlign: "right" }}>
        <button onClick={handleLogout}>Return to Login</button>
      </div>

      <h2>My Uploaded Images</h2>

      <div className="grid">
        {images.map(img => (
          <div key={img.id} className="card">
            <img
              src={`http://localhost:5000/${img.path.replace(/\\/g, "/")}`}
              alt="uploaded"
            />

            <p>
              <strong>Category:</strong>{" "}
              {img.category ? img.category : "Not specified"}
            </p>

            <span className={`status ${img.approved ? "approved" : "pending"}`}>
              {img.approved ? "Approved" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

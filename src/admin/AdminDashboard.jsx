import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminDashboard() {
  const [images, setImages] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  /* =========================
     LOAD IMAGES (FIXED URL)
  ========================= */
  const loadImages = async () => {
    const res = await api.get("/images/admin");
    setImages(res.data);
  };

  useEffect(() => {
    loadImages();
  }, []);

  /* =========================
     APPROVE / REJECT (FIXED URL + METHOD)
  ========================= */

  const approve = async (id) => {
    await api.post(`/images/approve/${id}`);
    loadImages();
  };

  const reject = async (id) => {
    const reason = prompt("Reject reason:");
    await api.post(`/images/reject/${id}`, { reason });
    loadImages();
  };

  /* =========================
     CATEGORY ADD (FIXED URL)
  ========================= */

  const addCategory = async () => {
    if (!newCategory.trim()) return;

    await api.post("/categories", {
      name: newCategory.trim()
    });

    alert("Category added");
    setNewCategory("");
  };

  /* ========================= */

  const menu = [
    { label: "All Uploads", onClick: loadImages },
    { label: "Refresh", onClick: loadImages }
  ];

  return (
    <DashboardLayout title="Admin Dashboard" menu={menu}>

      {/* ===== ADD CATEGORY ===== */}
      <div className="upload-box">
        <input
          placeholder="New Category"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
        />
        <button onClick={addCategory}>
          Add Category
        </button>
      </div>

      {/* ===== IMAGE REVIEW ===== */}
      {images.map(img => (
        <div key={img.id} className="card">

          {/* ✅ FIXED PATH FIELD */}
          <img
            src={`http://localhost:5000/${img.path.replace(/\\/g,"/")}`}
            alt=""
          />

          {/* ✅ DB JOIN FIELD */}
          <p><b>User:</b> {img.email}</p>

          <p><b>Category:</b> {img.category}</p>

          <p><b>Status:</b> {img.status}</p>

          {img.status === "pending" && (
            <>
              <button onClick={() => approve(img.id)}>
                Approve
              </button>

              <button onClick={() => reject(img.id)}>
                Reject
              </button>
            </>
          )}

          {img.status === "rejected" && (
            <p style={{color:"red"}}>
              {img.reject_reason}
            </p>
          )}

        </div>
      ))}

    </DashboardLayout>
  );
}

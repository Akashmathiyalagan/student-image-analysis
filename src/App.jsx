import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./auth/Login";
import UploadImage from "./student/UploadImage";
import StudentGallery from "./student/StudentGallery";
import AdminDashboard from "./admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/student/upload"
          element={
            <ProtectedRoute role="student">
              <UploadImage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/images"
          element={
            <ProtectedRoute role="student">
              <StudentGallery />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

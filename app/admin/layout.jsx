import AdminHeader from "../components/Admin/AdminHeader";
import AdminSidebar from "../components/Admin/AdminSidebar";
import "./admin.css";
import "./ScriptAdmin";

export default function AdminLayout({ children }) {
  return (
    <div className="admin-wrapper">
      <AdminSidebar />
      <div className="main-content" id="mainContent">
        <AdminHeader />
        <div className="content-area">
          <main className="mt-4">{children}</main>
        </div>
      </div>
    </div>
  );
}

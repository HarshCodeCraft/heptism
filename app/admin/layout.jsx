
import AdminSidebar from "../components/Admin/AdminSidebar";
import "./admin.css";

export default function AdminLayout({ children }) {
  return (
    <div className="admin-wrapper">
      {/* <AdminHeader /> */}
      <div className="d-flex">
        <AdminSidebar />
        <main className="flex-grow-1 p-4">{children}</main>
      </div>
    </div>
  );
}

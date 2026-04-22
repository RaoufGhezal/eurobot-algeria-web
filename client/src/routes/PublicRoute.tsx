import { Navigate, Outlet } from "react-router-dom";
import { useAdmin } from "../contexts/AdminContext";

export default function PublicRoute() {
  const { admin, loading } = useAdmin();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="loader" />
      </div>
    );
  }

  if (admin) return <Navigate to={"/admin/teams"} />;

  return <Outlet />;
}

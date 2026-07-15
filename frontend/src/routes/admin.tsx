import { Outlet, useLocation } from "react-router-dom";
import { Route as AdminIndexRoute } from "./admin.index";

export const Route = { component: AdminRoute };

const AdminIndex = AdminIndexRoute.component;

function AdminRoute() {
  const { pathname } = useLocation();
  return pathname === "/admin" ? <AdminIndex /> : <Outlet />;
}

import { Navigate, Outlet } from "react-router-dom";
import { STORAGE_KEYS } from "../constants/storage";

export function ProtectedRoute() {

    const isAuthenticated =
        localStorage.getItem(
            STORAGE_KEYS.IS_AUTHENTICATED
        ) === "true";

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
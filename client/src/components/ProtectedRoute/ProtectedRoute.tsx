import { Navigate } from "react-router-dom";

function ProtectedRoute( { loggedIn, children } : { loggedIn: boolean, children: React.ReactNode }) {
    return loggedIn ? <>{children}</> : <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
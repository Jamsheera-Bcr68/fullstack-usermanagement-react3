import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AdminProtected({ children }) {
  const isAuthenticated = useSelector(
    (state) => state.adminAuth.isAuthenticated
  );
  console.log("is auhenticated ", isAuthenticated);
  
 
 if(!isAuthenticated) return <Navigate to={'/admin/login'} replace/>
 return children
}
export default AdminProtected;

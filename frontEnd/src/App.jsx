import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserLogin from "./Components/User/Login/Login.jsx";
import UserRegister from "./Components/User/Register/Register.jsx";
import UserManagement from "./Components/Admin/userManagement/UserManagement.jsx";
import AdminProtected from "./ProtectedRoutes/AdminProtected.jsx";
import UserProtected from "./ProtectedRoutes/UserProtected.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./pages/User/Home.jsx";
import Profile from "./pages/User/Profile.jsx";
import AdminLogin from "./Components/Admin/Login/AdminLogin.jsx";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<UserRegister/>} path="/signup"/>
          <Route element={<UserLogin/>} path="/login"/>
          <Route element={<Home/>} path="/"/>
          <Route element={
            <UserProtected >
               <Profile/>
            </UserProtected>
           } path="/profile/:id"/>
          <Route element={<AdminLogin/>} path="/admin/login"/>
          <Route element={
            <AdminProtected>
            <UserManagement/>
            </AdminProtected>
            } path="/admin/users"/>
        </Routes>
      </BrowserRouter>
      
    
    </>
  );
}

export default App;

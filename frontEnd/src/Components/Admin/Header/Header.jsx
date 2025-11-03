import { Navbar, Container, Button } from "react-bootstrap";
import { adminlogout } from "../../../redux/adminSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Swal from "sweetalert2";

function AdminHeader() {
  const navigate=useNavigate()
  const dispatch = useDispatch();
  const handleLogout = () => {
    console.log("from logout");
    dispatch(adminlogout());
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Logout successful",
      showConfirmButton: false,
      timer: 1000,
    }).then(() => {
      navigate("/admin/login");
    });
  };
  return (
    <Navbar
      style={{ backgroundColor: "#136a8a", height: "80px" }}
      expand="lg"
      variant="light"
      fixed="top"
    >
      <Container fluid>
        <Navbar.Brand
          style={{ color: "white", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          UserManagement
        </Navbar.Brand>

        <Button
          style={{ position: "fixed", right: "50px" }}
          onClick={handleLogout}
          variant="outline-light"
        >
          Logout
        </Button>
      </Container>
    </Navbar>
  );
}
export default AdminHeader;

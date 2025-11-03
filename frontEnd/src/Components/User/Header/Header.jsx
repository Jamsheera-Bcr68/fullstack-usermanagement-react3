import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { logout } from "../../../redux/athStore";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const token=useSelector((state)=> state.auth.token)
  const userId=useSelector((state)=> state.auth.userId)
  console.log('user from header',userId,token)
  const dispatch = useDispatch();
  const handleLogout = () => {
    console.log("user logout button clicked");
    dispatch(logout());
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Logout successful",
      showConfirmButton: false,
      timer: 1000,
    }).then(() => {
      navigate("/login");
    });
  };
  const handleLogin=()=>{
    navigate('/login')
  }
  const profileClick = () => {
    console.log("profile button clicked");
    if(!userId){
      return Swal.fire("Please login first")
    }
    
    navigate(`/profile/${userId}`)
  };
  return (
    <Navbar
      style={{ backgroundColor: "#136a8a", height: "80px" }}
      expand="lg"
      variant="light"
      fixed="top"
    >
      <Container fluid>
        <Navbar.Brand style={{ color: "white" ,cursor:'pointer'}} onClick={()=>navigate('/')}>
          Home
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "120px" }}
            navbarScroll
          >
            <Nav.Link onClick={profileClick} style={{ color: "white" }} href="">
              Profile
            </Nav.Link>
            <NavDropdown title="More" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Form className="d-flex">
            {/* <p style={{color:'white',marginRight:'4rem',top:'1rem'}}>{userId?:null} </p> */}
            {token? <Button onClick={handleLogout} variant="outline-light">
              Logout
            </Button>: <Button onClick={handleLogin} variant="outline-light">
              Login
            </Button>}
           
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;

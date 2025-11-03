import axios from "axios";
import { useEffect, useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import Swal from "sweetalert2";

function AddModal({ show, handleClose, setUsers, editId }) {
  console.log("show", show);
  console.log("edit id form modal", editId);
  const [err, setError] = useState("");
  const [conf_password, setConfirmPassword] = useState("");
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
  });
  useEffect(() => {
    if (editId) {
      const fetchUser = async () => {
        try {
          const response = await axios.get(
            `http://localhost:7000/admin/user/${editId}`
          );
          if (response.data.success) {
            console.log("usr found", response.data.user);
            const user = response.data.user;
            setFormData({
              userName: user.userName || "",
              password: "",
              email: user.email || "",
              phone: user.phone || "",
            });
          } else {
            setError(response.data.message);
          }
        } catch (err) {
          console.log(err);
          setError(err.response.data.message);
        }
      };
      fetchUser();
    }
  }, [editId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("add form submitted", formData);

    //validation
    if (!formData.userName) {
      setError("Enter Name");
      return;
    } else if (!formData.email) {
      setError("Enter Email");
      return;
    } else if (!formData.phone) {
      setError("Enter Phone");
      return;
    }
    if (!editId && !formData.password) {
      setError("Enter Password");
      return;
    } else if (!editId && !conf_password) {
      setError("Enter Confirm password");
      return;
    } else if (
      formData.password &&
      conf_password &&
      conf_password !== formData.password
    ) {
      setError("Passwords are not matching");
      return;
    } else if (formData.password && formData.password.length < 4) {
      setError("Password Should have minimum 4 charectores");
      return;
    } else if (formData.password && formData.password.length > 6) {
      setError("Passwords should be less than 6 charecores");
      return;
    }
    if (formData.userName.length < 3 || formData.userName.length > 15) {
      setError("Enter valid name");
      return;
    } else {
      console.log("form submitted successfuly");
      setError(null);
    }

    const fetchData = async () => {
      try {
        const response=editId? await axios.put(
            `http://localhost:7000/admin/editUser/${editId}`,
            formData
          ):await axios.post(
            "http://localhost:7000/admin/addUser",
            formData
          );
        
        if (response.data.success) {
          const user = response.data.user;
          console.log("user from backend after adding admin", user);
          handleClose();
          Swal.fire({
            position: "center",
            icon: "success",
            title: response.data.message,
            showConfirmButton: false,
            timer: 1000,
          });
          if(!editId)setUsers((prev) => [...prev, user])
            else setUsers(prev=>prev.map((u=>u._id!==editId?u:user)))
        } else {
          console.log(response.data.message);
          Swal.fire(response.data.message);
        }
      } catch (err) {
        console.log(err);
        setError(err.response.data.message);
      }
    };
    fetchData();
  };
  return (
    <div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header className="text-center" closeButton>
          <Modal.Title>{editId ? "Edit User" : "Add New User"} </Modal.Title>{" "}
          <br />
        </Modal.Header>
        <div className="text-center">
          {" "}
          <h6 style={{ color: "red" }}>{err} </h6>
        </div>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control
                value={formData.userName}
                onChange={(e) =>
                  setFormData({ ...formData, userName: e.target.value })
                }
                type="text"
                placeholder="Enter user name"
              />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                type="email"
                placeholder="Enter email"
              />
            </Form.Group>
            <Form.Group className="mt-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                type="number"
                placeholder="Enter phone"
              />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                type="password"
                placeholder="Enter password"
              />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                value={conf_password}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                placeholder="re-Enter password"
              />
            </Form.Group>

            <Button type="submit" className="mt-3 w-100" variant="primary">
              {editId ? "Update User" : " Add User"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
export default AddModal;

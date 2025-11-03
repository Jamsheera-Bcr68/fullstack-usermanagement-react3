import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useSelector, useDispatch } from "react-redux";
import { loginSuccess } from "../../../redux/athStore";

function UserLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const [err, setErr] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("login form submitted", formData);
    if (!formData.email || !formData.password) {
      setErr("All fields are required");
      return;
    }
    if (formData.password.length < 4) {
      setErr("Password should atleast 4 charectors");
      return;
    }
    if (formData.password.length > 6) {
      setErr("Password should atmost 6 charectors");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      return setErr("Please enter a valid email address");
    }
    setErr("");
    const fetchData = async () => {
      try {
        const response = await axios.post(
          "http://localhost:7000/user/login",
          formData
        );
        if (response.data.success) {
          const { token, user } = response.data;
          console.log("token", token);
          console.log("user cam from backend", user );
          
          localStorage.setItem("token", token);
          localStorage.setItem("userId",user._id);
          const userId=user._id
          console.log('userId',userId)
          dispatch(loginSuccess({ token, userId }));
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Login successful",
            showConfirmButton: false,
            timer: 1000,
          }).then(() => {
            navigate("/");
          });
        }
      } catch (err) {
        console.log(err)
       // setErr(err.response.data.message);
      }
    };
    fetchData();
  };
  return (
    <>
      <div className="container">
        <section className="login" id="login">
          <div className="head">
            <h1 className="company">User Login</h1>
          </div>
          {err ? (
            <p style={{ color: "red" }} className="msg">
              {err}{" "}
            </p>
          ) : (
            <p className="msg">Welcome back</p>
          )}

          <div className="form">
            <form onSubmit={handleSubmit}>
              <input
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                type="text"
                placeholder="Email"
                className="text"
                id="username"
                required
              />
              <br />
              <input
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                type="password"
                placeholder="Password"
                className="password"
              />
              <br />
              <button type="submit" className="btn-login" id="do-login">
                Login
              </button>
            </form>
            <p>
              Don't have an account ?{" "}
              <span
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/signup")}
              >
                Signup
              </span>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
export default UserLogin;

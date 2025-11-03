import { useNavigate } from "react-router-dom";
import "./register.css";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function UserRegister() {
  const [err, setError] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(null);
  const [password, setPassword] = useState("");
  const [conf_password, setConfirmPassword] = useState("");
  

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted", name, email, password, conf_password, phone);
    if (!name) {
      setError("Enter Name");
      return;
    } else if (!email) {
      setError("Enter Email");
      return;
    } else if (!phone) {
      setError("Enter Phone");
      return;
    } else if (!password) {
      setError("Enter Password");
      return;
    } else if (!conf_password) {
      setError("Enter Confirm password");
      return;
    } else if (conf_password !== password) {
      setError("Passwords are not matching");
      return;
    } else if (password.length < 4 || conf_password.length < 4) {
      setError("Password Should have minimum 4 charectores");
      return;
    } else if (password.length > 6 || conf_password.length > 6) {
      setError("Passwords should be less than 6 charecores");
      return;
    }
    if (name.length < 3 || name.length > 15) {
      setError("Enter valid name");
      return;
    } else {
      console.log("form submitted successfuly");
      setError(null);
      const formData = {
        name: name,
        email: email,
        password: password,
        phone: phone,
      };
      const fetchData = async () => {
        try {
          const response = await axios.post(
            "http://localhost:7000/user/signup",
            formData
          );
          console.log("response.data", response);
          if (response.data.success) {
            Swal.fire({
              position: "center",
              icon: "success",
              title: "register successful",
              showConfirmButton: false,
              timer: 1000,
            }).then(()=>navigate('/login'))
          }else{
            setError(response.data.message)
          }
        } catch (err) {
          setError(err.response.data.message)
          
          console.log(err.message);
        }
      };
      fetchData();
    }
  };

  const navigate = useNavigate();
  return (
    <>
      <div className="container">
        <section className="login" id="login">
          <div className="head">
            <h1 className="company">User Register</h1>
          </div>
          {err ? (
            <p style={{ color: "red" }} className="msg">
              {err}
            </p>
          ) : (
            <p className="msg">Welcome</p>
          )}
          <div className="form">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                placeholder="Username"
                className="input-field"
                id="username"
                required
              />
              <br />
              <input
                type="text"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder="Email"
                className="input-field"
                id="email"
                required
              />
              <br />

              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Password"
                className="input-field"
                id="password"
              />
              <br />

              <input
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={conf_password}
                type="password"
                placeholder="Re-enter Password"
                className="input-field"
                id="conf-password"
              />
              <br />

              <input
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
                type="number"
                placeholder="Phone"
                className="input-field"
                id="phone"
                min={0}
              />
              <br />

              <button className="btn-login" id="do-login">
                Register
              </button>
            </form>
            <p>
              Already have an account ?{" "}
              <span
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/login")}
              >
                {" "}
                Login
              </span>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
export default UserRegister;

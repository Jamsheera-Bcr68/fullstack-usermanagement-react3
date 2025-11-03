import { useState } from 'react';
import './Adminlogin.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDispatch } from 'react-redux';
import { adminLoginSuccess } from '../../../redux/adminSlice';
function AdminLogin(){
  const dispatch=useDispatch()
  const [err,setErr]=useState('')
  const [formData,setFormData]=useState({
    email:'',
    password:''
  })
  const navigate=useNavigate()
  const handleSubmit=(e)=>{
    e.preventDefault()
    console.log('from admin handle submit')
    if(!formData.email.trim()||!formData.password.trim()){
      setErr('All fields are required')
      return
    }
    if(formData.password.length<4){
      setErr('Password should be atleast 4 charectores')
      return 
    }
       const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      return setErr("Please enter a valid email address");
    }
    setErr('')

    const fetchAdminData=async()=>{
      try{
        const response=await axios.post(`http://localhost:7000/admin/login`,formData)
        if(response.data.success){
          Swal.fire({
                      position: "center",
                      icon: "success",
                      title: "Login successful",
                      showConfirmButton: false,
                      timer: 1000,
                    }).then(() => {
                      const admin=response.data.admin
                      const token=response.data.token
                      console.log('admin,token',admin,token)
                      localStorage.setItem("adminToken",token)
                      localStorage.setItem("adminEmail",admin.email)
                      const adminEmail=admin.email
                      dispatch(adminLoginSuccess({token,email:adminEmail}))
                      navigate("/admin/users");
                    });
        }else{
          setErr(response.data.message)
        }
      }catch(err){
        console.log(err)
        setErr(err.response.data.message)
        
      }
    }
    fetchAdminData()
  }
    return (
    <>
      <div className="container">
        <section className="login" id="login">
          <div className="head">
            <h1 className="company">Admin Login</h1>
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
            
          </div>
        </section>
      </div>
    </>
  );
}
export default AdminLogin
import "./usermanagement.css";
import AdminHeader from "../Header/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import AddModal from "../../Modal/AddModal";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
function UserManagement() {
  console.log("from usermanagement");
  const [search,setSearch]=useState('')
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const navigate=useNavigate()
  const token=useSelector((state)=>state.adminAuth.token)
  console.log('admintoken from usermanagement',token)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:7000/admin/users",{
          headers:{Authorization:`Bearer ${token}`}
        });
        if (response.data.success) {
          console.log(response.data.users);
          setUsers(response.data.users);
          setAllUsers(response.data.users)
        } else {
          console.log(response.data.message)
          Swal.fire(response.data.message);
        }
      } catch (err) {
        console.log(err);
        Swal.fire(err.response.data.message)
        navigate('/admin/login')
      }
    };
    fetchUsers();
  }, []);
  const handleBlock = (id) => {
    console.log("admin user block", id);
    Swal.fire({
      title: "Do you want to block this user?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, block it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const fetchUser = async () => {
          try {
            const response = await axios.put(
              "http://localhost:7000/admin/blockUser",
              { id }
            );
            if (response.data.success) {
              Swal.fire({
                position: "center",
                icon: "success",
                title: "User Blocked",
                showConfirmButton: false,
                timer: 1000,
              }).then(() => {
                const user = response.data.user;
                console.log("user", user);
                const updated = users.map((user) =>
                  user._id != id ? user : { ...user, isBlocked: true }
                );
                console.log("Afer blocking", updated);
                setUsers(updated);
              });
            } else {
              Swal.fire(response.data.message);
            }
          } catch (err) {
            console.log(err);
            Swal.fire(err.response.data.message);
          }
        };
        fetchUser();
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
  };
  const handleUnblock = (id) => {
    console.log("admin user unblock", id);
    Swal.fire({
      title: "Do you want to unblock this user?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, unblock it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const fetchUser = async () => {
          try {
            const response = await axios.put(
              "http://localhost:7000/admin/unblockUser",
              { id }
            );
            if (response.data.success) {
              Swal.fire({
                position: "center",
                icon: "success",
                title: "User unBlocked",
                showConfirmButton: false,
                timer: 1000,
              }).then(() => {
                const user = response.data.user;
                console.log("user", user);
                const updated = users.map((user) =>
                  user._id != id ? user : { ...user, isBlocked: false }
                );
                console.log("Afer unblocking", updated);
                setUsers(updated);
              });
            } else {
              Swal.fire(response.data.message);
            }
          } catch (err) {
            console.log(err);
            Swal.fire(err.response.data.message);
          }
        };
        fetchUser();
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
  };
  const addUser = () => {
    console.log("from add user");
    setShow(true);
  };
  const handleClose = () => {
    console.log("from handle close");
    setShow(false);
  };
  const editUser=(id)=>{
    console.log('from edit user',id)
    setShow(true)
    setEditId(id)
  }
  const handleSearch=(e)=>{
    console.log('from handle search')
    const value=e.target.value
    setSearch(value)
    if(!value.trim())setUsers(allUsers)
      else{
     const filtered=allUsers.filter(user=>user.userName.toLowerCase().includes(value))
    console.log('filtered',filtered)
    setUsers(filtered)
    }
   
  }
  console.log("users", users);
  if (users.length == 0) {
    return(<h6>Loading..</h6>);
  }
  return (
    <div className="container">
      <AdminHeader />
      <h1>User Management</h1>

      <div className="top-bar">
        <input
        value={search}
        onChange={(e)=>handleSearch(e)}
          type="text"
          className="search-box"
          placeholder="Search users..."
        />
        <button  onClick={addUser} className="add-btn">
          + Add User
        </button>
      </div>

      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              {/* <th>Profile</th> */}
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr key={user._id}>
                  {/* <td>
                  <img src="https://i.pravatar.cc/40?img=1" className="avatar" />
                </td> */}
                  <td>{index + 1} </td>
                  <td>{user.userName} </td>
                  <td>{user.email} </td>
                  <td>{user.phone} </td>
                  <td>
                    <span
                      className={
                        user.isBlocked ? "status blocked" : "status active"
                      }
                    >
                      {user.isBlocked ? "Inactive" : "Active"}{" "}
                    </span>
                  </td>
                  <td>
                    <button onClick={ ()=>editUser(user._id)} className="edit-btn">Edit</button>
                    <button
                      onClick={
                        user.isBlocked
                          ? () => handleUnblock(user._id)
                          : () => handleBlock(user._id)
                      }
                      className={user.isBlocked?'unblock-btn':'block-btn'}
                    >
                      {user.isBlocked ? "Unblock" : "Block"}{" "}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <AddModal editId={editId} show={show} handleClose={handleClose} setUsers={setUsers} /> 
    </div>
  );
}
export default UserManagement;

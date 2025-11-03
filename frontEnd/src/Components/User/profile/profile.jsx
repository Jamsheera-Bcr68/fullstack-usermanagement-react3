import { useEffect, useRef, useState } from "react";
import "./profile.css";
import "cropperjs/dist/cropper.css";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import { adminlogout } from "../../../redux/adminSlice";
import { Cropper } from "react-cropper";

function UserProfile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
 

  const [show, setShow] = useState(false);
  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const { id } = useParams();
  const [user, setUser] = useState({});
  const token = useSelector((state) => state.auth.token);
  const cropperRef = useRef(null);

  //console.log("token from user profile", token);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `http://localhost:7000/user/userData/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (response.data.success) {
          if (response.data.user) {
            // console.log("user from backend ", response.data.user);
            setUser(response.data.user);
            //
          } else {
            Swal.fire("user not found");
          }
        }
      } catch (err) {
        console.log("error", err);
        Swal.fire(err.response.data.message);
        navigate("/");
      }
    };
    fetchUser();
  }, []);
  const handleImgClick = () => {
    console.log("image clicked");
    setShow(true);
  };
  const handleClose = () => {
    console.log("from handle close");
    setShow(false);
    setPreview(null);
    setImg(null);
  };
  const handleSelectImage = (e) => {
    console.log("e.target.value", e.target.files);
    const file = e.target.files[0];
    console.log("file", e.target.files[0]);
    setImg(file);
    setPreview(URL.createObjectURL(e.target.files[0]));
    console.log("file selected img", URL.createObjectURL(e.target.files[0]));
  };
  const handleLogout = () => {
    dispatch(adminlogout());
    Swal.fire({
      position: "center",
      icon: "success",
      title: "User Logout successful",
      showConfirmButton: false,
      timer: 1000,
    }).then(() => navigate("/login"));
  };
  const handleUpload = () => {
    console.log("from handle upload");
    const cropper = cropperRef.current?.cropper;
    console.log("cropper", cropper);
    if (!cropper) {
      Swal.fire("please select a image");
      return;
    }

    cropper.getCroppedCanvas().toBlob(async (blob) => {
      if (!blob) return;
      const formData = new FormData();
      console.log("blob", blob);
      formData.append("image", blob, "profile.jpg");
      console.log("formData", [...formData.entries()]);

      try {
        const response = await axios.post(
          `http://localhost:7000/user/image/${user._id}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        console.log("response", response);
        if (response.data.success) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: response.data.message,
            showConfirmButton: false,
            timer: 1000,
          });
          setShow(false);
          setPreview(null);
          setImg(null);
         
          setUser(response.data.user);
          console.log("user,", response.data.user);
        } else {
          Swal.fire(response.data.message);
        }
      } catch (err) {
        console.log(err);
        Swal.fire(err.response.data.message);
      }
    });
  };
  const handleRemveImg = () => {
    console.log("form image remove");
    const fetchUser = async () => {
      try {
        const response = await axios.put(
          `http://localhost:7000/user/removeImge/${user._id}`
        );
        if (response.data.success) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: response.data.message,
            showConfirmButton: false,
            timer: 1000,
          });
          setUser(response.data.user);
          setShow(false);
        } else {
          Swal.fire(response.data.message);
        }
      } catch (err) {
        console.log(err);
        Swal.fire(err.response.data.message);
      }
    };
    fetchUser();
  };
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <img
            onClick={handleImgClick}
            src={`http://localhost:7000/${user.image}`}
            alt=""
            className="profile-img"
          />
          <h2 className="user-name">Name : {user.userName} </h2>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <span className="label">Email : </span>
            <span className="value">{user.email} </span>
          </div>

          <div className="detail-item">
            <span className="label">Phone : </span>
            <span className="value">{user.phone} </span>
          </div>

          <div className="detail-item">
            <span className="label">Address:</span>
            <span className="value">Calicut, Kerala, India</span>
          </div>

          <div className="detail-item">
            <span className="label">Joined On:</span>
            <span className="value">
              {new Date(user.createdAt).toDateString()}{" "}
            </span>
          </div>
        </div>

        <div className="profile-actions">
          {/* <button className="btn edit-btn">Edit Profile</button> */}
          <button onClick={handleLogout} className="btn logout-btn">
            Logout
          </button>
        </div>

        {/* --- Modal Section --- */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>Change Profile Image</Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ textAlign: "center" }}>
            {preview ? (
              <>
                <Cropper
                  src={preview}
                  ref={cropperRef}
                  style={{ height: 300, width: "100%" }}
                  aspectRatio={1}
                  guides={false}
                  viewMode={1}
                  background={false}
                  responsive={true}
                  autoCropArea={1}
                  checkOrientation={false}
                  // onInitialized={(instance) => setCropper(instance)}
                />
                <Modal.Footer>
                  <Button variant="secondary" onClick={handleClose}>
                    Cancel
                  </Button>

                  <Button variant="primary" onClick={handleUpload}>
                    Crop & Upload
                  </Button>
                </Modal.Footer>
              </>
            ) : (
              <>
                {user.image ? (
                  <>
                    <img
                      src={`http://localhost:7000/${user.image}`}
                      className="profile-img"
                      alt="Current Profile"
                    />
                    <br />
                    <Button onClick={handleRemveImg} className="mt-1 bg-danger">
                      Remove image
                    </Button>
                    <br />
                  </>
                ) : (
                  <p>No profile image</p>
                )}
                <input
                  className="mt-2"
                  type="file"
                  accept="image/*"
                  onChange={handleSelectImage}
                />
              </>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
}
export default UserProfile;

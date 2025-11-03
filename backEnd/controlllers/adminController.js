import mongoose from "mongoose";
import Admin from "../Model/adminModel.js";
import User from "../Model/userModel.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

const JWT_TOKEN='Iamadmin'


const postLogin = async (req, res) => {
  console.log("from admin login");
  try {
    const { email, password } = req.body;
    console.log("email,password", email, password);
    const admin = await Admin.findOne({ email: email, password: password });
    if (!admin) {
      console.log("invalid credentials");
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }
    const token = jwt.sign(
            { id: admin._id, email: admin.email },
    
            JWT_TOKEN,
            { expiresIn: "1d" }
          );
    console.log("admin login success full");
    return res
      .status(200)
      .json({ success: true, message: "Login successfull", admin,token});
  } catch (err) {
    console.log(err, "internal server error");
    return res
      .status(500)
      .json({ success: false, message: "Internal serverError" });
  }
};
const getUsers = async (req, res) => {
  try {
    console.log('admn get users')
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, users });
  } catch (err) {
    console.log("error", err);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};
const blockUser = async (req, res) => {
  console.log("from block user");
  try {
    const { id } = req.body;
    console.log(id);
    const user = await User.findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!user) {
      console.log("user not found");
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    }
    console.log("user found", user);
    user.isBlocked = true;
    await user.save();
    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "server error" });
  }
};
const unblockUser = async (req, res) => {
  console.log("from unblock user");
  try {
    const { id } = req.body;
    console.log(id);
    const user = await User.findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!user) {
      console.log("user not found");
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    }
    console.log("user found", user);
    user.isBlocked = false;
    await user.save();
    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "server error" });
  }
};
const addUser = async (req, res) => {
  const userData = req.body;
  console.log("from add user ", userData);
  try {
    if (
      !userData.userName ||
      !userData.email ||
      !userData.phone ||
      !userData.password
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All fileds are required" });
    }
    const userExist = await User.findOne({ email: userData.email });
    if (userExist) {
      return res
        .status(400)
        .json({ success: false, message: "User Already exist" });
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = new User({
      userName: userData.userName,
      phone: userData.phone,
      hashedPassword: hashedPassword,
      email: userData.email,
      createdAt: Date.now(),
      isBlocked: false,
    });
    await newUser.save();
    return res.status(200).json({
      success: true,
      message: "User Added successfully",
      user: newUser,
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
};
const getUser = async (req, res) => {
  console.log("from admin get user");
  try {
    const { id } = req.params;
    if (!id) {
      console.log("id is not fount");
      return res
        .status(400)
        .json({ success: false, message: "Id is not found" });
    }

    const user = await User.findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "user is not found" });
    }

    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
const editUser = async (req, res) => {
  console.log("from edit user");
  try {
    const userData = req.body;
    console.log(userData);
    if (!userData.userName || !userData.email || !userData.phone) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are  required" });
    }
    const { id } = req.params;
    console.log("id", id);

    let user = await User.findOne({ _id: new mongoose.Types.ObjectId(id) });
    console.log("user", user);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    }
    const userExist=await User.findOne({email:userData.email,_id:{$ne:id}})
    if(userExist){
       return res
      .status(400)
      .json({ success: false, message: "User Already exist" });
  }
    
  
    const hashed=userData.password?await bcrypt.hash(userData.password,10):null
  console.log('hashed',hashed)

    user.userName = userData.userName || user.userName
      user.email = userData.email || user.email
      user.hashedPassword=hashed||user.hashedPassword
      user.phone = userData.phone || user.phone
      user.updatedAt = Date.now()
      await user.save();
      console.log('updated user',user)
    return res
      .status(200)
      .json({ success: true, message: "User updated successfully", user });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
export {
  postLogin,
  getUsers,
  blockUser,
  unblockUser,
  addUser,
  getUser,
  editUser,
};

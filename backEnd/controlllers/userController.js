import User from "../Model/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();
const JWT_TOKEN = "Iamuser";

const postSignup = async (req, res) => {
  console.log("from controllers");
  try {
    const data = req.body;

    if (!data.name || !data.email || !data.phone || !data.password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    if (data.password.length < 4) {
      return res.json({
        success: false,
        message: "Password should have minimum 4 characters",
      });
    }

    if (data.password.length > 6) {
      return res.json({
        success: false,
        message: "Password should be less than 6 characters",
      });
    }

    if (data.name.length < 3 || data.name.length > 15) {
      return res.json({ success: false, message: "Enter a valid name" });
    }

    const userExist = await User.findOne({ email: data.email });
    if (userExist) {
      console.log("User already exists");
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }
    console.log("hello");
    const hashedPassword = await bcrypt.hash(data.password, 10);
    console.log("hashedPassword", hashedPassword);

    const newUser = new User({
      userName: data.name,
      hashedPassword: hashedPassword,
      email: data.email,
      phone: data.phone,
      isDeleted: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    await newUser.save();
    console.log("New user saved:", newUser);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      newUser,
    });
  } catch (err) {
    console.error("Error in signup:", err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

const postLogin = async (req, res) => {
  console.log("from post login");
  try {
    const data = req.body;
    console.log("data", data);
    const user = await User.findOne({ email: data.email });
    if (!user) {
      console.log("user not found");
      return res
        .status(400)
        .json({ success: false, message: "Invalid Credentials" });
    }
    console.log("user", user);
    const isMatch = await bcrypt.compare(data.password, user.hashedPassword);
    if (isMatch) {
      const token = jwt.sign(
        { id: user.id, email: user.email },

        JWT_TOKEN,
        { expiresIn: "1d" }
      );
      console.log("login success full");
      return res
        .status(200)
        .json({ success: true, message: "Login successfull", token, user });
    } else {
      console.log("Invalid password");
      return res
        .status(400)
        .json({ success: false, message: "Invalid Password" });
    }
  } catch (err) {
    console.log("error in fetching data", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("from getuser", id);
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "userId is not found" });
    }
    const user = await User.findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "user is not found" });
    }
    console.log(user);
    return res.status(200).json({ success: true, user });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
const setProfileImage = async (req, res) => {
  console.log("from profile upload");
  try {
    const formData = req.file;
    console.log("form data ", formData);
    const imagePath = formData.path;
    const { id } = req.params;
    console.log("req.params", req.params);
    console.log("id", id);
    const user = await User.findByIdAndUpdate(
      { _id: new mongoose.Types.ObjectId(id) },
      { $set: { image: imagePath } },
      { new: true }
    );
    console.log("user ", user);
    if (!user)
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    return res
      .status(200)
      .json({
        success: true,
        message: "Profle image updated succeddfully",
        user,
      });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
const removeProfileImage = async (req, res) => {
  console.log("from remove profie image");
  try {
    const { id } = req.params;
    const user = await User.findOneAndUpdate(
      {_id:new mongoose.Types.ObjectId(id)},
      { $set: { image: "" } },
      { new: true }
    );
    console.log("user", user);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Image removed successfully", user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "server error" });
  }
};
export { postSignup, postLogin, getUser, setProfileImage, removeProfileImage };

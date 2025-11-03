import jwt from "jsonwebtoken";
const JWT_TOKEN = "Iamadmin";

const verifyAdminToken = (req, res, next) => {
  try {
    console.log('from admin auth')
    const token = req.headers.authorization?.split(" ")[1];

    console.log('token',token)
    if (!token) {
      return res.status(401).json({ success: false, message: "Token missing" });
    }
    const decoded = jwt.verify(token, JWT_TOKEN);
    req.admin = decoded;
    next();
  } catch (err) {
    console.log("error from middlewere", err);
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
export default verifyAdminToken;

import User from "../Models/userSchema.js";
import { generateToken } from "../Utils/generateToken.js";
import qr from "qr-image";
import cloudinary from "../Utils/cloudinary.js";


export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log(name, email, password, role);
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Please provide name, email, password and role" });
    }
    if (!["donor", "receiver"].includes(role)) {
      return res.status(400).json({ error: "Role must be 'donor' or 'receiver'" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const data = {
      name,
      email, 
      role
    };

    const text = JSON.stringify(data);
    const qr_svg = qr.imageSync(text, { type: "svg" });
    const base64 = Buffer.from(qr_svg).toString("base64");
    const dataUri = `data:image/svg+xml;base64,${base64}`;

    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      folder: "QRCodes",
    });
    const qrCode = uploadResult.secure_url;
    
    const newUser = new User({ name, email, password, role, qrCode });
    await newUser.save();

    generateToken(newUser, res);
    res.status(201).json({
      message: "User registered successfully",
      user: { 
        _id: newUser._id, 
        name: newUser.name, 
        email: newUser.email, 
        role: newUser.role ,
        avatar: newUser.avatar, 
        qrCode: newUser.qrCode
      }
    });
  } catch (error) {
    console.error("Register error:", error.message || error);
    res.status(500).json({ error: "Server error during registration" });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    if (!email || !password) return res.status(400).json({ error: "Provide email and password" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    generateToken(user, res);

     res.json({
      message: "Login successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        qrCode: user.qrCode
      }
    });
  } catch (error) {
    console.error("Login error:", error.message || error);
    res.status(500).json({ error: "Server error during login" });
  }
};

// Logout
export const logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict"
    });
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error.message || error);
    res.status(500).json({ error: "Server error during logout" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: "Not authenticated" });
    const {password} = req.body;
    console.log(req.file);
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (password) user.password = password;
    if (req.file) {
      const base64 = req.file.buffer.toString("base64");
      const dataUri = `data:${req.file.mimetype};base64,${base64}`;
      const uploadResult = await cloudinary.uploader.upload(dataUri, {
        folder: "Avatars",
      });
      user.avatar = uploadResult.secure_url;
    }
    await user.save();
     res.json({
      message: "Profile updated",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        qrCode: user.qrCode
      }
    });
  } catch (error) {
    console.error("UpdateProfile error:", error.message || error);
    res.status(500).json({ error: "Server error updating profile" });
  }
};

// Get current user (me)
export const getMe = async (req, res) => {
  try {
    // authMiddleware attaches req.user
    if (!req.user) return res.status(401).json({ error: "Not authenticated" });
    const u = req.user;
    res.json(u);
  } catch (error) {
    console.error("GetMe error:", error.message || error);
    res.status(500).json({ error: "Server error" });
  }
};

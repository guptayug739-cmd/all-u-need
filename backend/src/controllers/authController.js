const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {
  const { name, phone, email, password } = req.body;

  const existingUser = await User.findOne({ phone });
  if (existingUser) {
    return res.status(400).json({ success: false, message: "Phone number already registered" });
  }

  const hashedPassword = password ? await bcrypt.hash(password, 12) : undefined;

  const user = await User.create({
    name,
    phone,
    email,
    password: hashedPassword,
    isVerified: true,
  });

  const token = generateToken(user._id);

  res.status(201).json({
    success: true,
    token,
    user: { id: user._id, name: user.name, phone: user.phone, email: user.email, role: user.role },
  });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { phone, password } = req.body;

  if (!phone) {
    return res.status(400).json({ success: false, message: "Phone number is required" });
  }

  const user = await User.findOne({ phone }).select("+password");
  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  if (password && user.password) {
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  }

  const token = generateToken(user._id);

  res.json({
    success: true,
    token,
    user: { id: user._id, name: user.name, phone: user.phone, email: user.email, role: user.role },
  });
});

// POST /api/auth/send-otp
exports.sendOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({ phone, name: "User", otp, otpExpiry });
  } else {
    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();
  }

  console.log(`OTP for ${phone}: ${otp}`);

  res.json({ success: true, message: "OTP sent successfully", development_otp: otp });
});

// POST /api/auth/verify-otp
exports.verifyOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  const user = await User.findOne({ phone });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  if (user.otp !== otp || user.otpExpiry < new Date()) {
    return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
  }

  user.otp = undefined;
  user.otpExpiry = undefined;
  user.isVerified = true;
  await user.save();

  const token = generateToken(user._id);

  res.json({
    success: true,
    token,
    user: { id: user._id, name: user.name, phone: user.phone, email: user.email, role: user.role },
  });
});

// GET /api/auth/me
exports.getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: { id: req.user._id, name: req.user.name, phone: req.user.phone, email: req.user.email, role: req.user.role },
  });
});

import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// POST /api/users/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({ name, email, password });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
};

// POST /api/users/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
};

// GET /api/users/profile
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
};

// POST /api/users/forgot-password
// Step 1: user gives their email, we generate a reset link and email it
const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    // We don't reveal whether the email exists, for security
    return res.status(200).json({
      message: "If that email exists, a reset link has been sent.",
    });
  }

  const resetToken = user.getResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  const html = `
    <p>Hi ${user.name},</p>
    <p>You requested a password reset for your Wearza account.</p>
    <p><a href="${resetUrl}">Click here to reset your password</a> (valid for 30 minutes).</p>
    <p>If you didn't request this, you can safely ignore this email.</p>
  `;

  try {
    const previewUrl = await sendEmail({
      to: user.email,
      subject: "Wearza - Password Reset",
      html,
    });

    // previewUrl is included here ONLY because we're using a fake test
    // inbox (Ethereal) for learning. A real production app would NOT
    // send this back in the API response.
    res.status(200).json({
      message: "Reset link sent! (Since this is a test setup, open the previewUrl below to see the email)",
      previewUrl,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    res.status(500).json({ message: "Email could not be sent" });
  }
};

// PUT /api/users/reset-password/:token
// Step 2: user clicks the link, submits a new password
const resetPassword = async (req, res) => {
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() }, // token must not be expired
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired reset link" });
  }

  user.password = req.body.password; // will be auto-hashed by the pre-save hook
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  res.status(200).json({ message: "Password reset successful. You can now log in." });
};

export { registerUser, loginUser, getUserProfile, forgotPassword, resetPassword };

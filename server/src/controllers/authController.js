import jwt from "jsonwebtoken";
import User from "../models/User.js";
import OtpCode from "../models/OtpCode.js";

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone || "",
  role: user.role
});

const otpExpiryMinutes = Number(process.env.OTP_EXP_MINUTES || 10);

const normalizeIdentifier = (identifier, channel) => {
  if (channel === "email") return identifier.toLowerCase().trim();
  return identifier.replace(/\s+/g, "").trim();
};

const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const findUserByIdentifier = (identifier, channel) => {
  return channel === "email"
    ? User.findOne({ email: identifier })
    : User.findOne({ phone: identifier });
};

export const registerUser = async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email, and password are required" });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const normalizedPhone = phone ? phone.replace(/\s+/g, "").trim() : "";

  const existingEmail = await User.findOne({ email: normalizedEmail });
  if (existingEmail) {
    return res.status(409).json({ message: "Email already registered" });
  }

  if (normalizedPhone) {
    const existingPhone = await User.findOne({ phone: normalizedPhone });
    if (existingPhone) {
      return res.status(409).json({ message: "Phone already registered" });
    }
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    phone: normalizedPhone || undefined,
    password,
    role: "user"
  });
  const token = signToken(user);

  res.status(201).json({ token, user: userResponse(user) });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken(user);
  res.json({ token, user: userResponse(user) });
};

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim(), role: "admin" });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = signToken(user);
  res.json({ token, user: userResponse(user) });
};

export const requestOtp = async (req, res) => {
  const { identifier, channel = "email", purpose = "login" } = req.body;

  if (!identifier) {
    return res.status(400).json({ message: "identifier is required" });
  }

  if (!["email", "phone"].includes(channel)) {
    return res.status(400).json({ message: "channel must be email or phone" });
  }

  if (!["login", "reset"].includes(purpose)) {
    return res.status(400).json({ message: "purpose must be login or reset" });
  }

  const normalized = normalizeIdentifier(identifier, channel);
  const user = await findUserByIdentifier(normalized, channel);

  if (!user) {
    return res.status(404).json({ message: "No account found for this identifier" });
  }

  const code = generateOtp();
  const expiresAt = new Date(Date.now() + otpExpiryMinutes * 60 * 1000);

  await OtpCode.updateMany(
    { identifier: normalized, channel, purpose, consumed: false },
    { $set: { consumed: true } }
  );

  await OtpCode.create({
    identifier: normalized,
    channel,
    purpose,
    code,
    expiresAt
  });

  const response = {
    message: `OTP sent to your ${channel}`
  };

  if (process.env.NODE_ENV !== "production") {
    response.devOtp = code;
    response.note = "Development mode: use devOtp for testing";
  }

  res.json(response);
};

export const verifyOtpLogin = async (req, res) => {
  const { identifier, channel = "email", code } = req.body;

  if (!identifier || !code) {
    return res.status(400).json({ message: "identifier and code are required" });
  }

  const normalized = normalizeIdentifier(identifier, channel);

  const otpDoc = await OtpCode.findOne({
    identifier: normalized,
    channel,
    purpose: "login",
    consumed: false,
    expiresAt: { $gt: new Date() }
  }).sort({ createdAt: -1 });

  if (!otpDoc || otpDoc.code !== code) {
    return res.status(401).json({ message: "Invalid or expired OTP" });
  }

  const user = await findUserByIdentifier(normalized, channel);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  otpDoc.consumed = true;
  await otpDoc.save();

  const token = signToken(user);
  res.json({ token, user: userResponse(user) });
};

export const resetPasswordWithOtp = async (req, res) => {
  const { identifier, channel = "email", code, newPassword } = req.body;

  if (!identifier || !code || !newPassword) {
    return res
      .status(400)
      .json({ message: "identifier, code, and newPassword are required" });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const normalized = normalizeIdentifier(identifier, channel);

  const otpDoc = await OtpCode.findOne({
    identifier: normalized,
    channel,
    purpose: "reset",
    consumed: false,
    expiresAt: { $gt: new Date() }
  }).sort({ createdAt: -1 });

  if (!otpDoc || otpDoc.code !== code) {
    return res.status(401).json({ message: "Invalid or expired OTP" });
  }

  const user = await findUserByIdentifier(normalized, channel);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.password = newPassword;
  await user.save();

  otpDoc.consumed = true;
  await otpDoc.save();

  res.json({ message: "Password updated successfully" });
};

export const getMe = async (req, res) => {
  res.json({ user: userResponse(req.user) });
};

export const ensureDefaultAdmin = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || "Shop Admin";

  if (!adminEmail || !adminPassword) return;

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
    }
    return;
  }

  await User.create({
    name: adminName,
    email: adminEmail,
    password: adminPassword,
    role: "admin"
  });
};
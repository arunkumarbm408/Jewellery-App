import mongoose from "mongoose";

const otpCodeSchema = new mongoose.Schema(
  {
    identifier: { type: String, required: true, index: true },
    channel: { type: String, enum: ["email", "phone"], required: true },
    purpose: { type: String, enum: ["login", "reset"], required: true },
    code: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    consumed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("OtpCode", otpCodeSchema);
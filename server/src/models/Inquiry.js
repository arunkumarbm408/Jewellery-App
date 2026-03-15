import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    message: { type: String, required: true },
    type: { type: String, enum: ["Order", "Inquiry"], default: "Inquiry" },
    jewellery: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Jewellery",
      required: true
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Closed"],
      default: "New"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    conversationId: { type: String, required: true, index: true },
    sender: { type: String, enum: ["customer", "owner"], required: true },
    text: { type: String, required: true },
    jewelleryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Jewellery",
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
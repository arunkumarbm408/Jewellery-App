import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    jewelleryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Jewellery",
      required: true
    }
  },
  { timestamps: true }
);

wishlistSchema.index({ sessionId: 1, jewelleryId: 1 }, { unique: true });

export default mongoose.model("Wishlist", wishlistSchema);
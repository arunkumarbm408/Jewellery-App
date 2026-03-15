import mongoose from "mongoose";

const jewellerySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Gold Rings",
        "Chains",
        "Necklaces",
        "Earrings",
        "Bangles",
        "Bridal Jewellery",
        "Custom Designs"
      ]
    },
    price: { type: Number, default: null },
    description: { type: String, default: "" },
    imageUrl: { type: String, required: true },
    cloudinaryId: { type: String, default: "" },
    likes: { type: Number, default: 0 },
    tags: [{ type: String }],
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Jewellery", jewellerySchema);
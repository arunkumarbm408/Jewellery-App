import Wishlist from "../models/Wishlist.js";

export const getWishlist = async (req, res) => {
  const { sessionId } = req.params;
  const wishlist = await Wishlist.find({ sessionId }).populate("jewelleryId");
  const items = wishlist.map((entry) => entry.jewelleryId).filter(Boolean);
  res.json(items);
};

export const addToWishlist = async (req, res) => {
  const { sessionId, jewelleryId } = req.body;

  if (!sessionId || !jewelleryId) {
    return res.status(400).json({ message: "sessionId and jewelleryId are required" });
  }

  await Wishlist.findOneAndUpdate(
    { sessionId, jewelleryId },
    { sessionId, jewelleryId },
    { upsert: true, setDefaultsOnInsert: true, new: true }
  );

  res.status(201).json({ message: "Added to wishlist" });
};

export const removeFromWishlist = async (req, res) => {
  const { sessionId, jewelleryId } = req.body;

  if (!sessionId || !jewelleryId) {
    return res.status(400).json({ message: "sessionId and jewelleryId are required" });
  }

  await Wishlist.findOneAndDelete({ sessionId, jewelleryId });
  res.json({ message: "Removed from wishlist" });
};
import Jewellery from "../models/Jewellery.js";
import { cloudinaryClient } from "../config/cloudinary.js";

const categories = [
  "Gold Rings",
  "Chains",
  "Necklaces",
  "Earrings",
  "Bangles",
  "Bridal Jewellery",
  "Custom Designs"
];

export const getCategories = (_req, res) => {
  res.json({ categories });
};

export const getJewellery = async (req, res) => {
  const { category, featured } = req.query;
  const query = {};

  if (category && category !== "All" && categories.includes(category)) {
    query.category = category;
  }

  if (featured === "true") {
    query.isFeatured = true;
  }

  const items = await Jewellery.find(query).sort({ createdAt: -1 });
  res.json(items);
};

export const getJewelleryById = async (req, res) => {
  const item = await Jewellery.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Design not found" });
  }
  res.json(item);
};

export const createJewellery = async (req, res) => {
  const { name, category, price, description, tags, isFeatured, imageUrl } = req.body;
  if (!category) {
    return res.status(400).json({ message: "Category is required" });
  }

  let finalImageUrl = imageUrl;
  let cloudinaryId = "";

  if (req.file && process.env.CLOUDINARY_CLOUD_NAME) {
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinaryClient.uploader.upload_stream(
        { folder: "jewellery-shop" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    finalImageUrl = uploadResult.secure_url;
    cloudinaryId = uploadResult.public_id;
  }

  if (!finalImageUrl) {
    return res.status(400).json({ message: "Image is required" });
  }

  const item = await Jewellery.create({
    name: name?.trim() || `${category} Design`,
    category,
    price: price ? Number(price) : null,
    description: description || "",
    imageUrl: finalImageUrl,
    cloudinaryId,
    tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
    isFeatured: isFeatured === "true" || isFeatured === true
  });

  res.status(201).json(item);
};

export const updateJewellery = async (req, res) => {
  const item = await Jewellery.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Design not found" });
  }

  const updates = req.body;

  if (req.file && process.env.CLOUDINARY_CLOUD_NAME) {
    if (item.cloudinaryId) {
      await cloudinaryClient.uploader.destroy(item.cloudinaryId);
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinaryClient.uploader.upload_stream(
        { folder: "jewellery-shop" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    updates.imageUrl = uploadResult.secure_url;
    updates.cloudinaryId = uploadResult.public_id;
  }

  if (updates.tags && typeof updates.tags === "string") {
    updates.tags = updates.tags.split(",").map((tag) => tag.trim());
  }

  if (updates.price) {
    updates.price = Number(updates.price);
  }

  if (updates.name !== undefined && !updates.name.trim()) {
    updates.name = `${updates.category || item.category} Design`;
  }

  const updated = await Jewellery.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  res.json(updated);
};

export const deleteJewellery = async (req, res) => {
  const item = await Jewellery.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Design not found" });
  }

  if (item.cloudinaryId && process.env.CLOUDINARY_CLOUD_NAME) {
    await cloudinaryClient.uploader.destroy(item.cloudinaryId);
  }

  await item.deleteOne();
  res.json({ message: "Design removed" });
};

import Inquiry from "../models/Inquiry.js";

export const createInquiry = async (req, res) => {
  const { customerName, phone, email, message, type, jewellery } = req.body;

  if (!customerName || !phone || !message || !jewellery) {
    return res.status(400).json({
      message: "customerName, phone, message, and jewellery are required"
    });
  }

  const inquiry = await Inquiry.create({
    customerName,
    phone,
    email,
    message,
    type,
    jewellery
  });

  const populated = await inquiry.populate("jewellery");
  res.status(201).json(populated);
};

export const getInquiries = async (_req, res) => {
  const inquiries = await Inquiry.find()
    .populate("jewellery")
    .sort({ createdAt: -1 });
  res.json(inquiries);
};

export const updateInquiryStatus = async (req, res) => {
  const { status } = req.body;
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  ).populate("jewellery");

  if (!inquiry) {
    return res.status(404).json({ message: "Inquiry not found" });
  }

  res.json(inquiry);
};
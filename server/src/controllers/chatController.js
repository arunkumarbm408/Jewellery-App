import Message from "../models/Message.js";

export const getConversation = async (req, res) => {
  const { conversationId } = req.params;
  const messages = await Message.find({ conversationId })
    .populate("jewelleryId")
    .sort({ createdAt: 1 });
  res.json(messages);
};

export const sendMessage = async (req, res) => {
  const { conversationId, sender, text, jewelleryId } = req.body;

  if (!conversationId || !sender || !text) {
    return res.status(400).json({
      message: "conversationId, sender, and text are required"
    });
  }

  const message = await Message.create({
    conversationId,
    sender,
    text,
    jewelleryId: jewelleryId || null
  });

  const populated = await message.populate("jewelleryId");
  res.status(201).json(populated);
};
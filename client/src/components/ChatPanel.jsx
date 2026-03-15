import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { chatApi } from "../services/api";

const ChatPanel = ({ open, onClose, conversationId, selectedItem }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const selectedChip = useMemo(() => {
    if (!selectedItem) return null;
    return {
      text: `I am interested in ${selectedItem.name}`,
      jewelleryId: selectedItem._id
    };
  }, [selectedItem]);

  useEffect(() => {
    if (!open || !conversationId) return;
    chatApi
      .getMessages(conversationId)
      .then((res) => setMessages(res.data))
      .catch(() => setMessages([]));
  }, [open, conversationId]);

  const send = async (payload) => {
    const res = await chatApi.sendMessage(payload);
    setMessages((prev) => [...prev, res.data]);
  };

  const sendText = async () => {
    if (!text.trim()) return;
    await send({ conversationId, sender: "customer", text });
    setText("");
  };

  const sendSelected = async () => {
    if (!selectedChip) return;
    await send({
      conversationId,
      sender: "customer",
      text: selectedChip.text,
      jewelleryId: selectedChip.jewelleryId
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-md border-l border-stone-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-stone-200 p-4">
        <h3 className="font-display text-2xl text-obsidian">Chat with Shop Owner</h3>
        <button onClick={onClose} className="rounded-full bg-stone-100 p-2">
          <X className="h-4 w-4" />
        </button>
      </div>

      {selectedItem && (
        <div className="m-4 rounded-2xl bg-champagne p-3">
          <p className="text-sm font-semibold text-auburn">Selected Design Attached</p>
          <div className="mt-2 flex gap-3">
            <img
              src={selectedItem.imageUrl}
              alt={selectedItem.name}
              className="h-16 w-16 rounded-lg object-cover"
            />
            <div>
              <p className="font-semibold text-obsidian">{selectedItem.name}</p>
              <button
                onClick={sendSelected}
                className="mt-1 rounded-full bg-obsidian px-3 py-1 text-xs text-white"
              >
                Send design details
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="h-[55vh] space-y-3 overflow-y-auto px-4 py-2">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
              msg.sender === "customer"
                ? "ml-auto bg-obsidian text-white"
                : "bg-stone-100 text-stone-700"
            }`}
          >
            {msg.jewelleryId && (
              <div className="mb-2 rounded-xl bg-white/90 p-2 text-obsidian">
                <img
                  src={msg.jewelleryId.imageUrl}
                  alt={msg.jewelleryId.name}
                  className="mb-1 h-16 w-full rounded object-cover"
                />
                <p className="text-xs font-semibold">{msg.jewelleryId.name}</p>
              </div>
            )}
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 w-full border-t border-stone-200 p-4">
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message..."
            className="w-full rounded-full border border-stone-300 px-4 py-2 outline-none focus:border-obsidian"
          />
          <button
            onClick={sendText}
            className="rounded-full bg-obsidian px-4 py-2 text-sm font-semibold text-white"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
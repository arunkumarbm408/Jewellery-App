import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import jewelleryRoutes from "./routes/jewelleryRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { ensureDefaultAdmin } from "./controllers/authController.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/jewellery", jewelleryRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/chat", chatRoutes);

app.use(notFound);
app.use(errorHandler);

connectDB(process.env.MONGO_URI).then(async () => {
  await ensureDefaultAdmin();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
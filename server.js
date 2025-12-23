import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import User from "./models/User.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.static(path.join(__dirname, "public")));


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Mongo Error:", err));


app.post("/register", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      password,
      courseId,
      courseTitle,
      amount,
      paymentStatus
    } = req.body;

    const user = new User({
      name,
      phone,
      email,
      password,
      courseId,
      courseTitle,
      amount,
      paymentStatus: paymentStatus || "UNPAID"
    });

    await user.save();
    res.json({ success: true });

  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ success: false });
  }
});


app.get("/admin/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json([]);
  }
});


app.post("/admin/pay", async (req, res) => {
  try {
    const { email } = req.body;

    await User.findOneAndUpdate(
      { email },
      { paymentStatus: "PAID" }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});


const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`🧑‍💼 Admin panel: http://localhost:${PORT}/admin.html`);
});

import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  // 🔐 password (plain for now, later hash kar sakte ho)
  password: {
    type: String,
    required: false
  },

  // 📘 course details
  courseId: {
    type: Number,
    required: false
  },

  courseTitle: {
    type: String,
    required: false
  },

  // 💰 amount paid / payable
  amount: {
    type: Number,
    required: false
  },

  // 💳 payment status
  paymentStatus: {
    type: String,
    enum: ["UNPAID", "PAID", "PENDING"],
    default: "UNPAID"
  },

  // 🕒 created date (for filter / admin)
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("User", UserSchema);

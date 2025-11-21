// backend/models/Expense.js
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String, default: "" },
    date: { type: Date, default: Date.now },
    recurring: { type: Boolean, default: false },
    repeatPeriod: { type: String, enum: ["daily","weekly","monthly","yearly", null], default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);

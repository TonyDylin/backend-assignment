// backend/controllers/expenseController.js
const mongoose = require("mongoose");
const Expense = require("../models/Expense");

exports.createExpense = async (req, res) => {
  try {
    const { amount, category, description, date, recurring, repeatPeriod } = req.body;
    const expense = await Expense.create({
      createdBy: req.user.id,
      amount,
      category,
      description: description || "",
      date: date ? new Date(date) : Date.now(),
      recurring: !!recurring,
      repeatPeriod: repeatPeriod || null
    });
    res.status(201).json(expense);
  } catch (err) {
    console.error("createExpense error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const { from, to, category } = req.query;
    const q = { createdBy: req.user.id };
    if (category) q.category = category;
    if (from || to) q.date = {};
    if (from) q.date.$gte = new Date(from);
    if (to) q.date.$lte = new Date(to);
    const expenses = await Expense.find(q).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error("getExpenses error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const updates = req.body;
    if (updates.date === "") updates.date = null;
    const exp = await Expense.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      updates,
      { new: true }
    );
    if (!exp) return res.status(404).json({ error: "Expense not found" });
    res.json(exp);
  } catch (err) {
    console.error("updateExpense error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const exp = await Expense.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
    if (!exp) return res.status(404).json({ error: "Expense not found" });
    res.json({ message: "Expense deleted" });
  } catch (err) {
    console.error("deleteExpense error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.summary = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const totals = await Expense.aggregate([
      { $match: { createdBy: new mongoose.Types.ObjectId(userId), date: { $gte: startOfMonth, $lte: endOfMonth } } },
      { $group: { _id: "$category", total: { $sum: "$amount" } } }
    ]);

    const monthTotal = totals.reduce((s, t) => s + t.total, 0);

    res.json({ monthTotal, byCategory: totals });
  } catch (err) {
    console.error("summary error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

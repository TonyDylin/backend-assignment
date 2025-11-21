console.log('>>> expenseRoutes LOADED');
// backend/routes/expenseRoutes.js
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  summary
} = require("../controllers/expenseController");

const router = express.Router();
router.use(protect);

router.post("/", createExpense);
router.get("/", getExpenses);
router.get("/summary", summary);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;

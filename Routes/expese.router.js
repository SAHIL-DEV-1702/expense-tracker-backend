const express = require("express")
const router = express.Router()
const { getExpenses, addExpenses, deleteExpenses } = require("../Controller/expense.controller.js")


router.get("/expenses", getExpenses)

router.post("/expenses", addExpenses)

router.delete("/expenses/:id", deleteExpenses)


module.exports = router
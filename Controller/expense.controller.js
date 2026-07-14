const expenseModel = require("../Models/Expenses.Model");


const getExpenses = async (req, res) => {
    try {
        const expenses = await expenseModel.find().sort({ date: -1 });

        res.status(200).json(expenses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Unable to fetch expenses" });
    }
};


const addExpenses = async (req, res) => {
    try {
        const { amount, description, category, date } = req.body;

        if (!amount || !description || !category || !date) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const expense = await expenseModel.create({
            amount,
            description,
            category,
            date,
        });

        res.status(201).json({
            message: "Expense added successfully",
            expense,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to add expense",
        });
    }
};


const deleteExpenses = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedExpense = await expenseModel.findByIdAndDelete(id);

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found",
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully",
        });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to delete expense",
        });
    }
};

module.exports = {
    getExpenses,
    addExpenses,
    deleteExpenses,
};
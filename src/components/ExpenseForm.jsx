import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const expenseData = {
      id: Date.now(),
      name: expenseName.trim(),
      amount: parseFloat(expenseAmount),
      category: expenseCategory,
      date: expenseDate,
    };

    onAddExpense(expenseData);

    setExpenseName("");
    setExpenseAmount("");
    setExpenseCategory("");
    setExpenseDate("");
  };

  return (
    <form id="expense-form" onSubmit={handleSubmit}>
      <div className="expense-name">
        <label htmlFor="expense-name">Expense Name</label>
        <input
          type="text"
          id="expense-name"
          name="expense-name"
          required
          value={expenseName}
          onChange={(event) => setExpenseName(event.target.value)}
        />
      </div>

      <div className="expense-amount">
        <label htmlFor="expense-amount">Amount</label>
        <div className="amount-input-wrapper">
          <span className="currency-symbol">$</span>
          <input
            type="number"
            id="expense-amount"
            min="0.01"
            step="0.01"
            name="expense-amount"
            required
            value={expenseAmount}
            onChange={(event) => setExpenseAmount(event.target.value)}
          />
        </div>
      </div>

      <div className="expense-category">
        <label htmlFor="expense-category">Category</label>
        <select
          id="expense-category"
          name="expense-category"
          required
          value={expenseCategory}
          onChange={(event) => setExpenseCategory(event.target.value)}
        >
          <option value="">Select a category</option>
          <option value="Food">Food</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bill">Bill</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="expense-date">
        <label htmlFor="expense-date">Date</label>
        <input
          type="date"
          id="expense-date"
          name="expense-date"
          required
          value={expenseDate}
          onChange={(event) => setExpenseDate(event.target.value)}
        />
      </div>

      <div className="button-container">
        <button type="submit">Add Expense</button>
      </div>
    </form>
  );
}

export default ExpenseForm;

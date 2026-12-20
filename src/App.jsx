import { useState } from "react";
import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = (newExpense) => {
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id),
    );
  };

  const totalSpending = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  return (
    <div className="App">
      <Header />

      <main className="container">
        <ExpenseForm onAddExpense={handleAddExpense} />

        <div className="total-spending">
          <h2>Total Spending</h2>
          <p>${totalSpending.toFixed(2)}</p>
        </div>

        <ExpenseList
          expenses={expenses}
          onDeleteExpense={handleDeleteExpense}
        />
      </main>
    </div>
  );
}

export default App;

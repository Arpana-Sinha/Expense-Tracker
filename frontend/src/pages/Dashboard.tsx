import { useEffect, useState } from "react";
import { getExpenses, addExpense, deleteExpense } from "../api";
import type { Expense } from "../api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

interface Props {
  logout: () => void;
}

export default function Dashboard({ logout }: Props) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExpenses = async () => {
    setLoading(true);
    const { data } = await getExpenses();
    setExpenses(data);
    setLoading(false);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="card">
      <div className="card-header-row">
        <div>
          <h2 className="card-title">Your expenses</h2>
          <p className="card-subtitle">Keep an eye on your spendings</p>
        </div>
        <button className="btn btn-outline" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="summary-chip">
        Total spent: <span>₹{total}</span>
      </div>

      <ExpenseForm
        onAdd={async (exp) => {
          await addExpense(exp);
          loadExpenses();
        }}
      />

      {loading ? (
        <p className="text-muted center">Loading...</p>
      ) : (
        <ExpenseList
          expenses={expenses}
          onDelete={async (id: string) => {
            await deleteExpense(id);
            loadExpenses();
          }}
        />
      )}
    </div>
  );
}

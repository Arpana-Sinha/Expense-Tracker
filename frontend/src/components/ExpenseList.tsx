import type { Expense } from "../api";

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const getCategoryClass = (category?: string) => {
  const key = (category || "Other").toLowerCase();

  if (key.includes("food") || key.includes("drink")) return "category-food";
  if (key.includes("travel") || key.includes("trip") || key.includes("fuel"))
    return "category-travel";
  if (key.includes("shop") || key.includes("mall") || key.includes("clothes"))
    return "category-shopping";
  if (key.includes("bill") || key.includes("rent") || key.includes("emi"))
    return "category-bills";
  if (key.includes("fun") || key.includes("movie") || key.includes("game"))
    return "category-fun";

  return "category-other";
};

export default function ExpenseList({ expenses, onDelete }: Props) {
  if (!expenses.length) {
    return <p className="text-muted center">No expenses yet. Add one above.</p>;
  }

  return (
    <div className="expense-list">
      {expenses.map((e) => (
        <div key={e._id} className="expense-item">
          <div>
            <div className="expense-title">{e.title}</div>
            <div className="expense-meta">
              <span className={`badge ${getCategoryClass(e.category)}`}>
                {e.category || "Other"}
              </span>
              <span className="expense-date">
                {new Date(e.date).toLocaleDateString()}
              </span>
            </div>
          </div>
          <div className="expense-right">
            <span className="expense-amount">₹{e.amount}</span>
            <button
              className="icon-button"
              onClick={() => onDelete(e._id)}
              title="Delete"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

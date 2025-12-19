import { useState } from "react";

interface Props {
  onAdd: (expense: {
    title: string;
    amount: number;
    category: string;
  }) => void;
}

export default function ExpenseForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    onAdd({
      title,
      amount: Number(amount),
      category: category || "Other",
    });

    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <form onSubmit={submitHandler} className="form inline-form">
      <div className="inline-fields">
        <input
          className="input"
          placeholder="Title (e.g. Lunch)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="input"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          className="input"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  );
}

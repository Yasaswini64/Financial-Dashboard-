import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Pencil,
  Trash2,
  ArrowUpDown,
} from "lucide-react";

const Transactions = ({
  transactions,
  filters,
  onSearch,
  onFilterChange,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  isAdmin,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    description: "",
    type: "expense",
    amount: "",
    category: "Food & Dining",
    date: "",
  });

  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  // ✅ RANDOM DATE GENERATOR
  const getRandomDate = () => {
    const start = new Date("2026-01-01").getTime();
    const end = new Date("2026-04-05").getTime();
    const random = new Date(start + Math.random() * (end - start));

    return random.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // INPUT
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.description || !formData.amount || !formData.date) return;

    onAddTransaction({
      ...formData,
      amount:
        formData.type === "expense"
          ? -Math.abs(formData.amount)
          : Math.abs(formData.amount),
    });

    setShowModal(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);

    setFormData({
      description: "",
      type: "expense",
      amount: "",
      category: "Food & Dining",
      date: "",
    });
  };

  // SORT
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    if (sortConfig.key === "amount") {
      valA = Number(valA);
      valB = Number(valB);
    }

    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;

    return 0;
  });

  return (
    <div className="space-y-5">
      {/* TOAST */}
      {showToast && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded shadow z-50">
          Transaction added successfully!
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 text-sm">
            {transactions.length} transactions found
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowModal(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search transactions..."
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 min-w-[250px] px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm"
        />

        <select
          onChange={(e) => onFilterChange("type", e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm"
        >
          <option>All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          onChange={(e) => onFilterChange("category", e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm"
        >
          <option>All Categories</option>
          <option>Food & Dining</option>
          <option>Travel</option>
          <option>Healthcare</option>
          <option>Education</option>
        </select>

        <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm">
          <option>All Time</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {/* HEADER */}
        <div className="grid grid-cols-4 px-6 py-3 text-xs font-semibold text-gray-500 border-b">
          <span
            onClick={() => handleSort("description")}
            className="cursor-pointer flex items-center gap-1"
          >
            DESCRIPTION <ArrowUpDown size={14} />
          </span>
          <span
            onClick={() => handleSort("category")}
            className="cursor-pointer flex items-center gap-1"
          >
            CATEGORY <ArrowUpDown size={14} />
          </span>
          <span
            onClick={() => handleSort("date")}
            className="cursor-pointer flex items-center gap-1"
          >
            DATE <ArrowUpDown size={14} />
          </span>
          <span
            onClick={() => handleSort("amount")}
            className="cursor-pointer text-right flex items-center justify-end gap-1"
          >
            AMOUNT <ArrowUpDown size={14} />
          </span>
        </div>

        {/* DATA */}
        <div>
          {sortedTransactions.map((t) => {
            const displayDate = getRandomDate(); // ✅ random date

            return (
              <div
                key={t.id}
                className="grid grid-cols-4 px-6 py-4 items-center border-b hover:bg-gray-50 cursor-pointer group"
              >
                {/* DESCRIPTION */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-full ${
                      t.type === "income"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {t.type === "income" ? (
                      <ArrowDownLeft size={16} />
                    ) : (
                      <ArrowUpRight size={16} />
                    )}
                  </div>
                  <span className="font-medium text-gray-900">
                    {t.description}
                  </span>
                </div>

                {/* CATEGORY */}
                <div>
                  <span className="px-3 py-1 text-xs bg-gray-100 rounded-full text-gray-700">
                    {t.category}
                  </span>
                </div>

                {/* DATE */}
                <div className="text-gray-500 text-sm">{displayDate}</div>

                {/* AMOUNT + ACTIONS */}
                <div className="flex justify-end items-center gap-3">
                  <span
                    className={`font-semibold ${
                      t.type === "income" ? "text-green-600" : "text-gray-900"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}₹{t.amount}
                  </span>

                  {isAdmin && (
                    <div className="hidden group-hover:flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateTransaction(t); // ✅ FIXED
                        }}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTransaction(t.id);
                        }}
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="description"
                placeholder="e.g. Coffee"
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded"
              />

              <div className="flex gap-2">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-1/2 border p-2 rounded"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>

                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  className="w-1/2 border p-2 rounded"
                />
              </div>

              <div className="flex gap-2">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-1/2 border p-2 rounded"
                >
                  <option>Food & Dining</option>
                  <option>Shopping</option>
                  <option>Entertainment</option>
                </select>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-1/2 border p-2 rounded"
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  Add Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;

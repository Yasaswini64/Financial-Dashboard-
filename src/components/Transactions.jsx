import React, { useState } from "react";

const Transactions = ({
  transactions,
  filters,
  onSearch,
  onFilterChange,
  onSort,
  isAdmin,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  summary,
}) => {
  // ✅ ADDED STATE (no existing code touched)
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    type: "expense",
  });

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Recent Transactions
      </h2>

      {/* ✅ BUTTON (ONLY onClick changed) */}
      {isAdmin && (
        <div className="flex justify-end mb-3">
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
          >
            + Add Transaction
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search"
          value={filters.search}
          onChange={(e) => onSearch(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm w-40 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={filters.category}
          onChange={(e) => onFilterChange("category", e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm"
        >
          <option value="">All Categories</option>
          <option value="Food & Dining">Food & Dining</option>
          <option value="Shopping">Shopping</option>
          <option value="Transportation">Transportation</option>
          <option value="Bills & Utilities">Bills & Utilities</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <select
          value={filters.type}
          onChange={(e) => onFilterChange("type", e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Sort */}
      <div className="flex items-center gap-4 mb-3 text-sm">
        <button
          onClick={() => onSort("date")}
          className="px-3 py-1 rounded-md bg-blue-100 text-blue-600 font-medium"
        >
          Date ↓
        </button>

        <button
          onClick={() => onSort("amount")}
          className="text-gray-500 hover:text-gray-700"
        >
          Amount
        </button>
      </div>

      {/* Transactions List */}
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {transactions.length === 0 ? (
          <div className="text-center text-gray-500 py-6">
            No transactions found
          </div>
        ) : (
          transactions.map((t) => (
            <div
              key={t.id}
              className="flex items-start justify-between p-3 rounded-lg hover:bg-gray-50 transition"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      t.type === "income"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {t.type === "income" ? "+ Income" : "- Expense"}
                  </span>

                  <div
                    className={`w-3 h-3 rounded-full ${
                      t.category === "Food & Dining"
                        ? "bg-violet-500"
                        : t.category === "Shopping"
                          ? "bg-amber-500"
                          : t.category === "Transportation"
                            ? "bg-emerald-500"
                            : t.category === "Bills & Utilities"
                              ? "bg-blue-500"
                              : t.category === "Entertainment"
                                ? "bg-pink-500"
                                : "bg-gray-400"
                    }`}
                  />

                  <span className="text-sm font-medium text-gray-900">
                    {t.merchant}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">{t.description}</p>

                <p className="text-xs text-gray-400 mt-1">
                  {new Date(t.date).toLocaleDateString()}
                </p>
              </div>

              <div className="text-right">
                <span
                  className={`text-sm font-semibold ${
                    t.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{t.amount}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between text-sm text-gray-500 mt-3">
        <span>{transactions.length} transactions</span>
        <span className="font-medium text-gray-700">
          Total: ₹{summary?.totalBalance}
        </span>
      </div>
      {showSuccess && (
        <div className="fixed top-6 right-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <span className="text-xl">✔</span>

          <span className="text-sm font-medium">
            Transaction added successfully
          </span>
        </div>
      )}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[400px] shadow-xl">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Add Transaction
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="text-sm text-gray-700">Description</label>
              <input
                type="text"
                placeholder="e.g. Coffee at Starbucks"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full mt-1 px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-purple-400 outline-none"
              />
            </div>

            {/* Type + Amount */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-sm text-gray-700">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-sm"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-700">Amount (₹)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-sm"
                />
              </div>
            </div>

            {/* Category + Date */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div>
                <label className="text-sm text-gray-700">Category</label>
                <select
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-sm"
                >
                  <option>Food & Dining</option>
                  <option>Shopping</option>
                  <option>Transportation</option>
                  <option>Bills & Utilities</option>
                  <option>Entertainment</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-700">Date</label>
                <input
                  type="date"
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-sm"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (!formData.description || !formData.amount) return;

                  onAddTransaction({
                    id: Date.now(),
                    description: formData.description,
                    amount: Number(formData.amount),
                    type: formData.type,
                    category: formData.category || "Other",
                    date: formData.date || new Date().toISOString(),
                    merchant: "Manual Entry",
                  });

                  setShowForm(false);
                  setShowSuccess(true); // ✅ ADD THIS

                  setFormData({
                    description: "",
                    amount: "",
                    type: "expense",
                  });

                  // auto hide after 2 sec
                  setTimeout(() => setShowSuccess(false), 2000);

                  setShowForm(false);
                  setFormData({
                    description: "",
                    amount: "",
                    type: "expense",
                  });
                }}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700"
              >
                Add Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;

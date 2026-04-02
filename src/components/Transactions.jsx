import React, { useState, useEffect } from "react";
import { categories } from "../data/mockData";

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
  editingId,
  setEditingId,
}) => {
  const [newTransaction, setNewTransaction] = useState({
    date: new Date().toISOString().split("T")[0],
    amount: "",
    category: categories[0],
    type: "expense",
    description: "",
    merchant: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTransaction.amount || parseFloat(newTransaction.amount) <= 0)
      return;

    onAddTransaction({
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
    });

    // Reset form
    setNewTransaction({
      date: new Date().toISOString().split("T")[0],
      amount: "",
      category: categories[0],
      type: "expense",
      description: "",
      merchant: "",
    });
    setShowAddForm(false);
  };

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      onDeleteTransaction(id);
    }
  };

  const getTypeColor = (type) => {
    return type === "income"
      ? "text-green-600 bg-green-50"
      : "text-red-600 bg-red-50";
  };

  const getCategoryColor = (category) => {
    const colors = {
      "Food & Dining": "from-orange-400 to-yellow-500",
      Transportation: "from-blue-400 to-indigo-500",
      Shopping: "from-purple-400 to-pink-500",
      Entertainment: "from-emerald-400 to-teal-500",
      "Bills & Utilities": "from-gray-400 to-gray-600",
      Salary: "from-green-400 to-emerald-500",
      Investment: "from-amber-400 to-orange-500",
      Other: "from-slate-400 to-gray-500",
    };
    return colors[category] || "from-slate-400 to-gray-500";
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="text-gray-400 mb-4">
          <svg
            className="w-16 h-16 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2"
            />
          </svg>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No transactions found
        </h3>

        <p className="text-gray-500 mb-6">
          Your filtered transactions will appear here.
        </p>

        {/* ✅ NEW BUTTON */}
        <button
          onClick={() => {
            onSearch("");
            onFilterChange("category", "all");
            onFilterChange("type", "all");
          }}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Recent Transactions
        </h2>
        {filters.search && (
          <button
            onClick={() => onSearch("")}
            className="text-sm text-blue-600 mb-2"
          >
            Clear search
          </button>
        )}
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <div>
            <input
              type="text"
              placeholder="Search"
              value={filters.search}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-800 placeholder-gray-400"
            />
          </div>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange("category", e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={filters.type}
            onChange={(e) => onFilterChange("type", e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Sort Controls */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSort("date")}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filters.sortBy === "date"
                ? "bg-blue-100 text-blue-800 border border-blue-200"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            Date{" "}
            {filters.sortBy === "date" &&
              (filters.sortOrder === "desc" ? "↓" : "↑")}
          </button>
          <button
            onClick={() => onSort("amount")}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filters.sortBy === "amount"
                ? "bg-blue-100 text-blue-800 border border-blue-200"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            Amount{" "}
            {filters.sortBy === "amount" &&
              (filters.sortOrder === "desc" ? "↓" : "↑")}
          </button>
        </div>
      </div>

      {/* Add Transaction Form (Admin Only) */}
      {isAdmin && (
        <>
          <div className="border-b border-gray-100">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full py-3 px-6 text-left font-medium text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              {showAddForm ? "✕ Cancel" : "➕ Add New Transaction"}
            </button>
          </div>
          {showAddForm && (
            <form
              onSubmit={handleAddTransaction}
              className="p-6 bg-gray-50 border-b border-gray-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="date"
                  value={newTransaction.date}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      date: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="number"
                  placeholder="Amount"
                  value={newTransaction.amount}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      amount: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  step="0.01"
                  min="0"
                  required
                />
                <select
                  value={newTransaction.category}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      category: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  value={newTransaction.type}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      type: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
                <input
                  type="text"
                  placeholder="Description"
                  value={newTransaction.description}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      description: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
                />
                <input
                  type="text"
                  placeholder="Merchant (optional)"
                  value={newTransaction.merchant}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      merchant: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
                />
              </div>
              <button
                type="submit"
                className="mt-4 w-full bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Add Transaction
              </button>
            </form>
          )}
        </>
      )}

      {/* Transactions List */}
      <div className="max-h-96 overflow-y-auto">
        <div className="divide-y divide-gray-100">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              {editingId === transaction.id && isAdmin ? (
                // Edit Form
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onUpdateTransaction(transaction.id, {
                      date: e.target.date.value,
                      amount: parseFloat(e.target.amount.value),
                      category: e.target.category.value,
                      type: e.target.type.value,
                      description: e.target.description.value,
                      merchant: e.target.merchant.value,
                    });
                  }}
                  className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <input
                      name="date"
                      type="date"
                      defaultValue={transaction.date}
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs"
                      required
                    />
                    <input
                      name="amount"
                      type="number"
                      defaultValue={transaction.amount}
                      step="0.01"
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs"
                      required
                    />
                    <select
                      name="category"
                      defaultValue={transaction.category}
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <select
                      name="type"
                      defaultValue={transaction.type}
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs"
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <input
                      name="description"
                      type="text"
                      defaultValue={transaction.description}
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs w-full"
                    />
                    <input
                      name="merchant"
                      type="text"
                      defaultValue={transaction.merchant}
                      className="px-3 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 text-xs w-full"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-1 px-3 rounded text-xs hover:bg-blue-700 transition-colors font-medium"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="flex-1 bg-gray-300 text-gray-800 py-1 px-3 rounded text-xs hover:bg-gray-400 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                // Transaction Item
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <div
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(transaction.type)}`}
                      >
                        {transaction.type === "income"
                          ? "+ Income"
                          : "- Expense"}
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full bg-gradient-to-r ${getCategoryColor(transaction.category)}`}
                        />
                        <span className="font-semibold text-gray-900 text-sm truncate">
                          {transaction.merchant}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {transaction.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(transaction.date)}
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span
                      className={`text-lg font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}
                    >
                      {formatCurrency(transaction.amount)}
                    </span>
                    {isAdmin && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(transaction)}
                          className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <div className="text-sm text-gray-600 flex justify-between">
          <span>
            Showing {transactions.length} of {transactions.length} transactions
          </span>
          <span className="font-medium">
            Total:{" "}
            {formatCurrency(
              transactions.reduce(
                (sum, t) =>
                  t.type === "income" ? sum + t.amount : sum - t.amount,
                0,
              ),
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Transactions;

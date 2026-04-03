import React from "react";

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
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Recent Transactions
      </h2>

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
              {/* LEFT */}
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
                    className={`w-2 h-2 rounded-full ${
                      t.category === "Food & Dining"
                        ? "bg-purple-400"
                        : t.category === "Shopping"
                          ? "bg-yellow-400"
                          : t.category === "Transportation"
                            ? "bg-green-400"
                            : t.category === "Bills & Utilities"
                              ? "bg-blue-400"
                              : t.category === "Entertainment"
                                ? "bg-orange-400"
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

              {/* RIGHT */}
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
    </div>
  );
};

export default Transactions;

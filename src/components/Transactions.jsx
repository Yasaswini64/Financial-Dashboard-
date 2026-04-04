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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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

      {/* SEARCH */}
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search transactions..."
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 min-w-[250px] px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm"
        />
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="space-y-3 md:hidden">
        {sortedTransactions.map((t) => {
          const date = getRandomDate();

          return (
            <div
              key={t.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center group"
            >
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

                <div>
                  <p className="font-medium text-gray-900">{t.description}</p>
                  <p className="text-xs text-gray-500">
                    {t.category} • {date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p
                  className={`font-semibold ${
                    t.type === "income" ? "text-green-600" : "text-gray-900"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </p>

                {isAdmin && (
                  <div className="hidden group-hover:flex justify-end gap-2 mt-1">
                    <Pencil size={14} />
                    <Trash2 size={14} className="text-red-500" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= DESKTOP VIEW (UNCHANGED) ================= */}
      <div className="hidden md:block bg-white rounded-2xl shadow overflow-hidden">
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
            className="text-right cursor-pointer flex items-center justify-end gap-1"
          >
            AMOUNT <ArrowUpDown size={14} />
          </span>
        </div>

        <div>
          {sortedTransactions.map((t) => {
            const date = getRandomDate();

            return (
              <div
                key={t.id}
                className="grid grid-cols-4 px-6 py-4 items-center border-b hover:bg-gray-50 group"
              >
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
                  <span className="font-medium">{t.description}</span>
                </div>

                <span>{t.category}</span>
                <span>{date}</span>

                <div className="flex justify-end items-center gap-3">
                  <span className="font-semibold">
                    {t.type === "income" ? "+" : "-"}₹{t.amount}
                  </span>

                  {isAdmin && (
                    <div className="hidden group-hover:flex gap-2">
                      <Pencil size={16} />
                      <Trash2 size={16} className="text-red-500" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Transactions;

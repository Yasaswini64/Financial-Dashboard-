import React, { useState, useEffect } from "react";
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
  const [toastMessage, setToastMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // ✅ DROPDOWN STATES
  const [openType, setOpenType] = useState(false);
  const [openCategory, setOpenCategory] = useState(false);
  const [openTime, setOpenTime] = useState(false);

  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedTime, setSelectedTime] = useState("All Time");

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

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenType(false);
      setOpenCategory(false);
      setOpenTime(false);
    };

    window.addEventListener("click", handleClickOutside);

    return () => window.removeEventListener("click", handleClickOutside);
  }, []);
  // ✅ HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ HANDLE SUBMIT (ADD + EDIT)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.description || !formData.amount || !formData.date) return;

    const newData = {
      ...formData,
      amount:
        formData.type === "expense"
          ? -Math.abs(formData.amount)
          : Math.abs(formData.amount),
    };

    if (editingId) {
      onUpdateTransaction({ ...newData, id: editingId });
      setToastMessage("Transaction updated successfully!");
    } else {
      onAddTransaction(newData);
      setToastMessage("Transaction added successfully!");
    }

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

    setEditingId(null);
  };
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
          {toastMessage}
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 text-sm">
            {transactions.length} transactions found
          </p>
        </div>
        {/* ================= ADD TRANSACTION MODAL ================= */}
        {showModal && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  {editingId ? "Edit Transaction" : "Add Transaction"}
                </h2>
                <button onClick={() => setShowModal(false)}>✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Description */}
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <input
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="e.g. Coffee at Starbucks"
                    required
                    className="w-full px-4 py-2 rounded-xl border"
                  />
                </div>

                {/* Type + Amount */}
                <div className="flex gap-3">
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="flex-1 px-3 py-2 border rounded-xl"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>

                  <input
                    name="amount"
                    type="number"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                    className="flex-1 px-3 py-2 border rounded-xl"
                  />
                </div>

                {/* Category + Date */}
                <div className="flex gap-3">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="flex-1 px-3 py-2 border rounded-xl"
                  >
                    <option>Food & Dining</option>
                    <option>Transportation</option>
                    <option>Shopping</option>
                    <option>Entertainment</option>
                    <option>Healthcare</option>
                    <option>Utilities</option>
                    <option>Rent</option>
                    <option>Education</option>
                    <option>Travel</option>
                    <option>Subscriptions</option>
                  </select>

                  <input
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="flex-1 px-3 py-2 border rounded-xl"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-xl"
                  >
                    {editingId ? "Update Transaction" : "Add Transaction"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {isAdmin && (
          <button
            onClick={() => {
              setShowModal(true);
              setEditingId(null);
            }}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search transactions..."
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 min-w-[250px] px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm"
        />

        {/* TYPE */}

        <div
          className="relative inline-block"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              setOpenType(!openType);
              setOpenCategory(false);
              setOpenTime(false);
            }}
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm"
          >
            {selectedType}
          </button>

          {openType && (
            <div className="absolute top-12 left-0 w-full min-w-max bg-white rounded-xl shadow-md p-2 z-50">
              {["All Types", "Income", "Expense"].map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    setSelectedType(item);
                    setOpenType(false);
                  }}
                  className={`px-3 py-2 rounded-lg cursor-pointer ${
                    selectedType === item
                      ? "bg-emerald-500 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CATEGORY */}
        <div
          className="relative inline-block"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              setOpenCategory(!openCategory);
              setOpenType(false);
              setOpenTime(false);
            }}
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm"
          >
            {selectedCategory}
          </button>

          {openCategory && (
            <div className="absolute top-12 left-0 w-full min-w-max bg-white rounded-xl shadow-md p-2 z-50">
              {[
                "All Categories",
                "Food & Dining",
                "Transportation",
                "Shopping",
                "Entertainment",
                "Healthcare",
                "Utilities",
                "Rent",
                "Education",
                "Travel",
                "Subscriptions",
              ].map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    setSelectedCategory(item);
                    setOpenCategory(false);
                  }}
                  className={`px-3 py-2 rounded-lg cursor-pointer ${
                    selectedCategory === item
                      ? "bg-emerald-500 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TIME */}
        <div
          className="relative inline-block"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              setOpenTime(!openTime);
              setOpenType(false);
              setOpenCategory(false);
            }}
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm"
          >
            {selectedTime}
          </button>

          {openTime && (
            <div className="absolute top-12 left-0 md:right-0 md:left-auto w-48 max-w-[90vw] bg-white rounded-xl shadow-md p-2 z-50">
              {" "}
              {[
                "All Time",
                "Last 7 Days",
                "Last 30 Days",
                "Last 90 Days",
                "Last 6 Months",
                "Last Year",
              ].map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    setSelectedTime(item);
                    setOpenTime(false);
                  }}
                  className={`px-3 py-2 rounded-lg cursor-pointer ${
                    selectedTime === item
                      ? "bg-emerald-500 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ⛔ REST OF YOUR CODE UNCHANGED */}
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
                  <div className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                    <span className="whitespace-nowrap">{t.category}</span>
                    <span className="hidden sm:inline">•</span>
                    <span className="whitespace-nowrap">{date}</span>
                  </div>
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
                    <Pencil
                      size={14}
                      className="cursor-pointer"
                      onClick={() => {
                        setFormData({
                          ...t,
                          amount: Math.abs(t.amount),
                        });
                        setEditingId(t.id);
                        setShowModal(true);
                      }}
                    />

                    <Trash2
                      size={14}
                      className="text-red-500 cursor-pointer"
                      onClick={() => onDeleteTransaction(t.id)}
                    />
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
                      <Pencil
                        size={16}
                        className="cursor-pointer"
                        onClick={() => {
                          setFormData({
                            ...t,
                            amount: Math.abs(t.amount),
                          });
                          setEditingId(t.id);
                          setShowModal(true);
                        }}
                      />

                      <Trash2
                        size={16}
                        className="text-red-500 cursor-pointer"
                        onClick={() => onDeleteTransaction(t.id)}
                      />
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

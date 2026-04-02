import { useState, useCallback, useMemo, useEffect } from "react";

export const useFinanceData = (initialTransactions) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    type: "all",
    sortBy: "date",
    sortOrder: "desc",
  });
  const [editingId, setEditingId] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("financeTransactions");
    if (saved) {
      setTransactions(JSON.parse(saved));
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("financeTransactions", JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(
        (t) =>
          t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.merchant.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== "all") {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (filters.sortBy) {
        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          break;
        case "amount":
          aVal = a.amount;
          bVal = b.amount;
          break;
        default:
          aVal = a.date;
          bVal = b.date;
      }

      if (filters.sortOrder === "asc") {
        return aVal instanceof Date
          ? aVal.getTime() - bVal.getTime()
          : aVal - bVal;
      }
      return aVal instanceof Date
        ? bVal.getTime() - aVal.getTime()
        : bVal - aVal;
    });

    return filtered;
  }, [transactions, filters]);

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalBalance = totalIncome - totalExpenses;

    const spendingByCategory = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      spendingByCategory,
    };
  }, [transactions]);

  const handleSearch = useCallback((searchTerm) => {
    setFilters((prev) => ({ ...prev, search: searchTerm }));
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSort = useCallback((sortBy) => {
    setFilters((prev) => ({
      ...prev,
      sortBy,
      sortOrder:
        prev.sortBy === sortBy && prev.sortOrder === "asc" ? "desc" : "asc",
    }));
  }, []);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  }, []);

  const updateTransaction = useCallback((id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
    );
    setEditingId(null);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return {
    transactions,
    filteredTransactions,
    summary,
    filters,
    setFilters,
    handleSearch,
    handleFilterChange,
    handleSort,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    editingId,
    setEditingId,
  };
};

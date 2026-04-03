import React, { useState, useEffect } from "react";
import DashboardOverview from "./components/DashboardOverview";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSelector from "./components/RoleSelector";
import RecentActivity from "./components/RecentActivity";
import { mockTransactions } from "./data/mockData";
import { useFinanceData } from "./hooks/useFinanceData";
import Topbar from "./components/Topbar";
import "./styles/ui.css";

function App() {
  const [currentRole, setCurrentRole] = useState("viewer");

  const {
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
  } = useFinanceData(mockTransactions);

  useEffect(() => {
    localStorage.setItem("financeDashboardRole", currentRole);
  }, [currentRole]);

  const isAdmin = currentRole === "admin";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-indigo-20">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Topbar */}
        <Topbar />

        {/* Role Selector */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <RoleSelector
            currentRole={currentRole}
            onRoleChange={setCurrentRole}
          />

          <div className="text-sm text-gray-500">
            Role:{" "}
            <span
              className={`font-medium ${
                isAdmin ? "text-green-600" : "text-blue-600"
              }`}
            >
              {currentRole.toUpperCase()}
            </span>
            {isAdmin && " (Full Access)"}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-5">
          {/* Dashboard Overview */}
          <DashboardOverview summary={summary} />

          {/* Quick Insights */}
          <Insights transactions={filteredTransactions} summary={summary} />

          {/* Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* LEFT: Recent Transactions */}
            <Transactions
              transactions={filteredTransactions}
              filters={filters}
              onSearch={handleSearch}
              onFilterChange={handleFilterChange}
              onSort={handleSort}
              isAdmin={isAdmin}
              onAddTransaction={addTransaction}
              onUpdateTransaction={updateTransaction}
              onDeleteTransaction={deleteTransaction}
              summary={summary}
            />

            {/* RIGHT: Recent Activity */}
            <RecentActivity transactions={filteredTransactions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

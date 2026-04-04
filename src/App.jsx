import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import { mockTransactions } from "./data/mockData";
import { useFinanceData } from "./hooks/useFinanceData";

function App() {
  const [currentRole, setCurrentRole] = useState("viewer");
  const [sidebarOpen, setSidebarOpen] = useState(false); // ✅ fixed duplicate
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  const {
    filteredTransactions,
    summary,
    filters,
    handleSearch,
    handleFilterChange,
    handleSort,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useFinanceData(mockTransactions);

  // ✅ Save role
  useEffect(() => {
    localStorage.setItem("financeDashboardRole", currentRole);
  }, [currentRole]);

  // ✅ DYNAMIC SIDEBAR (responsive)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(true); // desktop → open
      } else {
        setSidebarOpen(false); // mobile → closed
      }
    };

    handleResize(); // run once
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isAdmin = currentRole === "admin";

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* ✅ Overlay (click outside to close) */}
      {sidebarOpen && window.innerWidth < 768 && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/20 z-30"
        />
      )}

      {/* ✅ Sidebar */}
      <Sidebar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        sidebarOpen={sidebarOpen}
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* ✅ Mobile toggle button */}
      {window.innerWidth < 768 && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-4 left-4 z-50 p-2 bg-gray-200 dark:bg-gray-700 rounded"
        >
          ☰
        </button>
      )}

      {/* ✅ Main Content */}
      <div
        className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? "ml-72" : ""}`}
      >
        {activePage === "dashboard" && <DashboardPage summary={summary} />}

        {activePage === "transactions" && (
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
        )}

        {activePage === "insights" && (
          <Insights transactions={filteredTransactions} summary={summary} />
        )}
      </div>
    </div>
  );
}

export default App;

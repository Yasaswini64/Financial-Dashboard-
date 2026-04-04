import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import { mockTransactions } from "./data/mockData";
import { useFinanceData } from "./hooks/useFinanceData";

function App() {
  const [currentRole, setCurrentRole] = useState("viewer");
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  useEffect(() => {
    localStorage.setItem("financeDashboardRole", currentRole);
  }, [currentRole]);

  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth >= 768;

      // only update if needed (prevents flicker/glitch)
      setSidebarOpen((prev) => {
        if (isDesktop && !prev) return true;
        if (!isDesktop && prev) return false;
        return prev;
      });
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    if (sidebarOpen && window.innerWidth < 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [sidebarOpen]);
  const isAdmin = currentRole === "admin";

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {sidebarOpen && window.innerWidth < 768 && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/20 z-30"
        />
      )}

      <Sidebar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        sidebarOpen={sidebarOpen}
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {window.innerWidth < 768 && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-4 left-2 z-50 p-2 bg-gray-200 dark:bg-gray-700 rounded-md shadow"
        >
          ☰
        </button>
      )}

      {/* ✅ ONLY CHANGE: added pt-16 md:pt-6 */}
      <div
        className={`flex-1 p-6 pt-16 md:pt-6 transition-all duration-300 ${
          sidebarOpen ? "ml-72" : ""
        }`}
      >
        {activePage === "dashboard" && (
          <DashboardPage summary={summary} setActivePage={setActivePage} />
        )}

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

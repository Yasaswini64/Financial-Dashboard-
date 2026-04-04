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
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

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

  // ✅ Handle resize properly
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      setSidebarOpen(desktop);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Lock background scroll on mobile
  useEffect(() => {
    if (!isDesktop && sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [sidebarOpen, isDesktop]);

  const isAdmin = currentRole === "admin";

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* ✅ Overlay (click anywhere closes sidebar) */}
      {!isDesktop && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40"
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

      {/* ✅ Mobile Toggle Button */}
      {!isDesktop && (
        <button
          onClick={(e) => {
            e.stopPropagation(); // 🔥 IMPORTANT FIX
            setSidebarOpen(!sidebarOpen);
          }}
          className="fixed top-4 left-4 z-50 p-2 bg-gray-200 dark:bg-gray-700 rounded-md shadow"
        >
          ☰
        </button>
      )}

      {/* ✅ Main Content */}
      <div
        onClick={() => {
          if (!isDesktop && sidebarOpen) {
            setSidebarOpen(false); // 🔥 CLOSE ON CLICK ANYWHERE
          }
        }}
        className={`flex-1 p-6 pt-16 md:pt-6 transition-all duration-300 ${
          isDesktop && sidebarOpen ? "ml-72" : ""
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

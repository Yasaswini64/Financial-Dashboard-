import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import SummaryCard from "./SummaryCard";

const DashboardOverview = ({ summary }) => {
  // Mock trend data
  const trendData = [
    { month: "Jan", balance: 2450 },
    { month: "Feb", balance: 2800 },
    { month: "Mar", balance: 2650 },
    { month: "Apr", balance: 3200 },
    { month: "May", balance: 2980 },
  ];
  const topCategories = summary?.spendingByCategory
    ? Object.entries(summary.spendingByCategory)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .map(([category, amount]) => ({ category, amount }))
    : [];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          value={summary.totalBalance}
          change={250}
          trend="up"
          className="border-t-4 border-t-blue-500"
        />
        <SummaryCard
          title="Total Income"
          value={summary.totalIncome}
          change={500}
          trend="up"
          className="border-t-4 border-t-green-500"
        />
        <SummaryCard
          title="Total Expenses"
          value={summary.totalExpenses}
          change={-150}
          trend="down"
          className="border-t-4 border-t-red-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Balance Trend */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Balance Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: "#3B82F6", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Top Spending Categories
          </h3>
          <div className="space-y-4">
            {topCategories.map(({ category, amount }, index) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                  <span className="font-medium text-gray-900">{category}</span>
                </div>
                <span className="font-bold text-gray-900">
                  ₹{amount.toLocaleString()} ✅
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;

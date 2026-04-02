import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const Insights = ({ transactions, summary }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const spendingData = summary?.spendingByCategory
    ? Object.entries(summary.spendingByCategory)
        .filter(([_, value]) => value > 0)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 6)
    : [];

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff7300",
  ];

  const highestSpendingCategory = spendingData[0];
  const totalTransactions = transactions.length;

  const avgTransaction =
    totalTransactions > 0
      ? (summary.totalExpenses / totalTransactions).toFixed(0)
      : 0;

  const incomeVsExpenseRatio =
    summary.totalIncome > 0
      ? ((summary.totalIncome / summary.totalExpenses) * 100).toFixed(0)
      : 0;

  const savingsRate =
    summary.totalIncome > 0
      ? ((summary.totalBalance / summary.totalIncome) * 100).toFixed(1)
      : 0;

  const insights = [
    {
      title: "Highest Spending Category",
      value: highestSpendingCategory
        ? `${highestSpendingCategory.name}`
        : "None",
      amount: highestSpendingCategory
        ? formatCurrency(highestSpendingCategory.value)
        : "₹0",
      icon: "🍽️",
      color: "from-orange-400 to-yellow-500",
    },
    {
      title: "Savings Rate",
      value: `${savingsRate}%`,
      amount: "Of total income",
      icon: "🐷",
      color: "from-teal-400 to-green-500",
    },
    {
      title: "Total Transactions",
      value: totalTransactions.toLocaleString(),
      amount: formatCurrency(summary.totalExpenses),
      icon: "📊",
      color: "from-blue-400 to-indigo-500",
    },
    {
      title: "Avg Transaction Size",
      value: formatCurrency(avgTransaction),
      amount: `${avgTransaction}% of expenses`,
      icon: "💰",
      color: "from-green-400 to-emerald-500",
    },
    {
      title: "Income Ratio",
      value: `${incomeVsExpenseRatio}x`,
      amount: `Income covers ${incomeVsExpenseRatio}x expenses`,
      icon: "📈",
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-5">Quick Insights</h2>

      {/* GRAPH + LEGEND */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Graph */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 transition-all duration-200 hover:shadow-md hover:-translate-y-1">
          <h3 className="text-md font-semibold text-gray-900 mb-3">
            🥧 Spending Distribution
          </h3>

          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={spendingData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
              >
                {spendingData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="space-y-2">
          {spendingData.map((item, index) => {
            const percent = (
              (item.value / summary.totalExpenses) *
              100
            ).toFixed(1);

            return (
              <div
                key={item.name}
                className="flex justify-between items-center text-sm"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </div>

                <span className="font-medium text-gray-900">{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CARDS */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-4
      "
      >
        {insights.map((insight, index) => (
          <div key={insight.title}>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-2 rounded-lg bg-gradient-to-r ${insight.color}`}
                >
                  <span>{insight.icon}</span>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    {insight.value}
                  </p>
                  <p className="text-xs text-gray-500">{insight.amount}</p>
                </div>
              </div>

              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                {insight.title}
              </h4>

              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${insight.color}`}
                  style={{
                    width: `${Math.min((index + 1) * 20, 80)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="space-y-3 mt-5">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <h4 className="font-semibold text-gray-900">Monthly Growth</h4>
          <p className="text-xl font-bold text-emerald-700">+18.2%</p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h4 className="font-semibold text-gray-900 mb-1">💡 Quick Tip</h4>
          <p className="text-sm text-gray-700">
            Your top spending category is{" "}
            <span className="font-semibold text-orange-700">
              {highestSpendingCategory?.name || "Food & Dining"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Insights;

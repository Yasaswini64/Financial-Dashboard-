import React, { useState } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

const DashboardPage = ({ setActivePage }) => {
  // ✅ added prop

  const data = [
    { name: "Jan", income: 6800, expense: 2700 },
    { name: "Feb", income: 6000, expense: 2800 },
    { name: "Mar", income: 5700, expense: 2300 },
    { name: "Apr", income: 5200, expense: 2800 },
    { name: "May", income: 6800, expense: 3100 },
    { name: "Jun", income: 5400, expense: 3200 },
    { name: "Jul", income: 6000, expense: 2400 },
    { name: "Aug", income: 5300, expense: 3000 },
    { name: "Sep", income: 6000, expense: 3600 },
    { name: "Oct", income: 5400, expense: 2800 },
    { name: "Nov", income: 6200, expense: 2700 },
    { name: "Dec", income: 6400, expense: 2900 },
  ];

  const pieData = [
    { name: "Rent", value: 64.2, color: "#6D5BD0" },
    { name: "Healthcare", value: 9.7, color: "#22C55E" },
    { name: "Travel", value: 8.0, color: "#F59E0B" },
    { name: "Education", value: 7.2, color: "#EC4899" },
    { name: "Shopping", value: 5.6, color: "#3B82F6" },
    { name: "Food & Dining", value: 2.4, color: "#A855F7" },
    { name: "Transportation", value: 1.6, color: "#F97316" },
    { name: "Entertainment", value: 1.4, color: "#16A34A" },
  ];

  const formatCurrency = (val) => `₹${Number(val).toLocaleString("en-IN")}`;
  const [activeIndex, setActiveIndex] = useState(null);
  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
          {payload[0].name}: {payload[0].value}%
        </div>
      );
    }
    return null;
  };
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">
          Welcome back — here's your financial overview
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white p-6 rounded-2xl shadow">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm">TOTAL BALANCE</p>
            <Wallet size={20} />
          </div>
          <h2 className="text-3xl font-bold">₹36,403</h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow relative">
          {/* Title */}
          <p className="text-sm text-gray-500 mb-2">TOTAL INCOME</p>

          {/* Value */}
          <h2 className="text-2xl font-bold">₹70,807</h2>

          {/* Last Month */}
          <p className="text-green-500 text-sm mt-1">+2.4% vs last month</p>

          {/* Icon aligned with last month text */}
          <div className="absolute right-6 bottom-6">
            <TrendingUp size={18} className="text-gray-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow relative">
          {/* Title */}
          <p className="text-sm text-gray-500 mb-2">TOTAL EXPENSES</p>

          {/* Value */}
          <h2 className="text-2xl font-bold">₹34,404</h2>

          {/* Last Month */}
          <p className="text-red-500 text-sm mt-1">+8.8% vs last month</p>

          {/* Icon aligned with last month text */}
          <div className="absolute right-6 bottom-6">
            <TrendingDown size={18} className="text-gray-400" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow relative">
          {/* Title */}
          <p className="text-sm text-gray-500 mb-2">SAVINGS RATE</p>

          {/* Value */}
          <h2 className="text-2xl font-bold">51.4%</h2>

          {/* Icon aligned EXACTLY with number */}
          <div className="absolute right-6 top-[52%] -translate-y-1/2">
            <PiggyBank size={18} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold text-gray-900">Balance Trend</h3>
          <p className="text-sm text-gray-500 mb-3">
            Income vs Expenses over time
          </p>

          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#6D5BD0"
                fill="#6D5BD0"
                fillOpacity={0.15}
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#EF4444"
                fill="#EF4444"
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold">Spending Breakdown</h3>
          <p className="text-sm text-gray-500 mb-4">Top expense categories</p>

          <div className="flex items-center gap-6">
            <PieChart width={320} height={220}>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="45%"
                cy="50%"
                isAnimationActive={false}
                innerRadius={75}
                outerRadius={110}
                activeIndex={activeIndex}
                onMouseEnter={onPieEnter}
                onMouseLeave={onPieLeave}
                activeOuterRadius={95} // 🔥 THIS MAKES POP EFFECT
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>

            <div className="space-y-2">
              {pieData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-6 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: item.color }}
                    />
                    {item.name}
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RECENT */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <div className="flex justify-between mb-4">
          <div>
            <h3 className="font-semibold">Recent Transactions</h3>
            <p className="text-sm text-gray-500">Latest activity</p>
          </div>

          {/* ✅ FIXED */}
          <span
            onClick={() => setActivePage("transactions")}
            className="text-purple-600 text-sm cursor-pointer"
          >
            View all →
          </span>
        </div>

        <div className="space-y-4">
          {[
            "Metro Transit",
            "CVS Pharmacy",
            "Adobe CC",
            "Dental Care",
            "Books & Co.",
            "Kindle",
          ].map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center border-b pb-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                  ↗
                </div>
                <div>
                  <p className="font-medium">{item}</p>
                  <p className="text-xs text-gray-500">
                    Category • Dec {20 + i}
                  </p>
                </div>
              </div>

              <p className="text-gray-900 font-medium">
                -₹{(20.02).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

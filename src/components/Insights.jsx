import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingDown,
  BarChart3,
  Calendar,
  Repeat,
  TrendingUp,
  Target,
} from "lucide-react";

const Insights = () => {
  const data = [
    { month: "Jan", income: 6700, expense: 2700 },
    { month: "Feb", income: 6000, expense: 2800 },
    { month: "Mar", income: 5600, expense: 2200 },
    { month: "Apr", income: 5100, expense: 2800 },
    { month: "May", income: 6800, expense: 3100 },
    { month: "Jun", income: 5300, expense: 3100 },
    { month: "Jul", income: 6000, expense: 2300 },
    { month: "Aug", income: 5200, expense: 2900 },
    { month: "Sep", income: 6000, expense: 3600 },
    { month: "Oct", income: 5400, expense: 2800 },
    { month: "Nov", income: 6100, expense: 2600 },
    { month: "Dec", income: 6300, expense: 2900 },
  ];

  const categories = [
    { name: "Rent", value: 21600, color: "#6D5BD0" },
    { name: "Healthcare", value: 3254, color: "#22C55E" },
    { name: "Travel", value: 2677, color: "#F97316" },
    { name: "Education", value: 2437, color: "#EC4899" },
    { name: "Shopping", value: 1891, color: "#3B82F6" },
    { name: "Food & Dining", value: 808, color: "#A855F7" },
    { name: "Transportation", value: 524, color: "#EF4444" },
    { name: "Entertainment", value: 464, color: "#10B981" },
  ];

  const maxValue = Math.max(...categories.map((c) => c.value));

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Insights</h1>
        <p className="text-gray-500">
          Key observations from your financial data
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card
          icon={<TrendingDown />}
          title="HIGHEST SPENDING CATEGORY"
          main="Rent"
          sub="₹21,600 total"
          bg="bg-red-100 text-red-500"
        />

        <Card
          icon={<BarChart3 />}
          title="AVERAGE MONTHLY SPEND"
          main="₹2,867"
          sub="Across all months"
          bg="bg-orange-100 text-orange-500"
        />

        <Card
          icon={<Calendar />}
          title="BEST SAVINGS MONTH"
          main="January 2025"
          sub="Saved ₹3,918"
          bg="bg-green-100 text-green-500"
        />

        <Card
          icon={<Repeat />}
          title="MOST FREQUENT TRANSACTION"
          main="TechCorp Inc."
          sub="12 occurrences"
          bg="bg-purple-100 text-purple-500"
        />

        <Card
          icon={<TrendingUp />}
          title="LARGEST SINGLE EXPENSE"
          main="₹1,800"
          sub="Apartment Complex"
          bg="bg-red-100 text-red-500"
        />

        <Card
          icon={<Target />}
          title="SPENDING TREND"
          main="-7.0%"
          sub="Last 3 months vs previous 3"
          bg="bg-green-100 text-green-500"
        />
      </div>

      {/* BOTTOM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* BAR CHART */}
        <div className="bg-white px-5 py-4 rounded-2xl shadow">
          <h3 className="font-semibold">Monthly Comparison</h3>
          <p className="text-sm text-gray-500 mb-2">
            Income vs Expenses by month
          </p>

          <ResponsiveContainer width="95%" height={300}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${Number(value).toLocaleString()}`}
              />
              <Bar dataKey="income" fill="#6D5BD0" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#EF4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* CATEGORY RANKING */}
        <div className="bg-white px-5 py-4 rounded-2xl shadow">
          <h3 className="font-semibold">Category Ranking</h3>
          <p className="text-sm text-gray-500 mb-4">
            Expense categories by total spend
          </p>

          <div className="space-y-3">
            {categories.map((c, i) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>
                    {i + 1}. {c.name}
                  </span>
                  <span className="font-medium">
                    ₹{c.value.toLocaleString()}
                  </span>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${(c.value / maxValue) * 100}%`,
                      background: c.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* REUSABLE CARD */
const Card = ({ icon, title, main, sub, bg }) => (
  <div className="bg-white p-5 rounded-2xl shadow">
    <div
      className={`w-10 h-10 flex items-center justify-center rounded-xl mb-3 ${bg}`}
    >
      {icon}
    </div>
    <p className="text-xs text-gray-500 font-semibold">{title}</p>
    <h2 className="text-lg font-bold">{main}</h2>
    <p className="text-sm text-gray-500">{sub}</p>
  </div>
);

export default Insights;

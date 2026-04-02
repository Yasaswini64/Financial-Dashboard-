import React from "react";

const SummaryCard = ({
  title,
  value,
  change,
  trend = "up",
  className = "",
}) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTrendClass = () => {
    if (trend === "up") return "text-green-600 bg-green-100";
    if (trend === "down") return "text-red-600 bg-red-100";
    return "text-gray-600 bg-gray-100";
  };

  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 ${className}`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">
        {formatCurrency(value)}
      </div>
      {change !== undefined && (
        <div
          className={`text-sm font-medium flex items-center gap-1 ${getTrendClass()}`}
        >
          {trend === "up" && "↗️"}
          {trend === "down" && "↘️"}
          {formatCurrency(change)} vs last month
        </div>
      )}
    </div>
  );
};

export default SummaryCard;

import React from "react";

const SummaryCard = ({
  title,
  value = 0,
  change,
  trend = "up",
  className = "",
}) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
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
      {/* Title */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      </div>

      {/* Value */}
      <div className="text-2xl font-bold text-gray-900 mb-2">
        {formatCurrency(value)}
      </div>

      {/* Change */}
      {change !== undefined && (
        <div
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${getTrendClass()}`}
        >
          {trend === "up" && "↗"}
          {trend === "down" && "↘"}
          {formatCurrency(change)}
        </div>
      )}
    </div>
  );
};

export default SummaryCard;

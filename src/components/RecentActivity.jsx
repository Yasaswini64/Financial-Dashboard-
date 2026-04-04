import React from "react";

const RecentActivity = ({ transactions = [] }) => {
  const recent = transactions.slice(0, 5);

  const getTypeColor = (type) => {
    return type === "income"
      ? "text-green-600 bg-green-50"
      : "text-red-600 bg-red-50";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        📋 Recent Activity
      </h3>

      <div className="space-y-3">
        {recent.length > 0 ? (
          recent.map((t) => (
            <div
              key={t.id}
              className="flex items-start justify-between gap-4 p-3 hover:bg-gray-50 rounded-lg transition"
            >
              <div className="flex-1 min-w-0">
                {/* Top Row */}
                <div className="flex items-center gap-3">
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                      t.type,
                    )}`}
                  >
                    {t.type === "income" ? "+ Income" : "- Expense"}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-400" />
                    <span className="font-semibold text-gray-900 text-sm truncate">
                      {t.merchant || "Unknown"}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mt-1">
                  {t.description || "No description"}
                </p>

                {/* Date */}
                <p className="text-xs text-gray-500 mt-1">
                  {formatDate(t.date)}
                </p>
              </div>

              {/* Amount */}
              <div className="text-right">
                <span
                  className={`text-lg font-bold ${
                    t.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{Number(t.amount || 0).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">No recent transactions</p>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;

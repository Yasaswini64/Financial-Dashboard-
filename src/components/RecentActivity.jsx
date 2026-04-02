import React from "react";

const RecentActivity = ({ transactions }) => {
  const recent = transactions.slice(0, 5);

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        📋 Recent Activity
      </h3>

      <div className="space-y-3">
        {recent.map((t) => (
          <div
            key={t.id}
            className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
          >
            <div>
              <p className="text-sm font-medium text-gray-900">
                {t.description}
              </p>
              <p className="text-xs text-gray-500">{t.merchant}</p>
            </div>

            <p
              className={`text-sm font-semibold ${
                t.type === "income" ? "text-green-600" : "text-red-600"
              }`}
            >
              ₹{t.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;

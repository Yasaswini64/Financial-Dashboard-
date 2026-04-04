import React from "react";

const RoleSelector = ({ currentRole = "viewer", onRoleChange }) => {
  const roles = [
    { value: "viewer", label: "Viewer", description: "Read-only access" },
    { value: "admin", label: "Admin", description: "Full access + editing" },
  ];

  const selectedRole = roles.find((r) => r.value === currentRole) || roles[0];

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-200">
      <div className="flex items-center gap-3">
        <svg
          className="w-6 h-6 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <span className="font-medium text-gray-900">User Role:</span>
      </div>

      <select
        value={currentRole}
        onChange={(e) => onRoleChange?.(e.target.value)}
        className="px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium text-sm min-w-[120px]"
      >
        {roles.map((role) => (
          <option key={role.value} value={role.value}>
            {role.label}
          </option>
        ))}
      </select>

      <div
        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
          currentRole === "admin"
            ? "bg-green-100 text-green-800 border border-green-200"
            : "bg-blue-100 text-blue-800 border border-blue-200"
        }`}
      >
        {selectedRole.description}
      </div>
    </div>
  );
};

export default RoleSelector;

import React from "react";

const Topbar = () => {
  return (
    <div className="mb-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 px-5 py-5 w-full">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Finance Dashboard
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 text-lg mt-4 text-center">
          Track your financial activity with ease
        </p>
      </div>
    </div>
  );
};

export default Topbar;

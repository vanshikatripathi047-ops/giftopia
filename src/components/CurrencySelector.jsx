import React, { useState } from "react";

const CurrencySelector = () => {
  const [currency, setCurrency] = useState("INR");

  const currencies = ["INR", "USD", "EUR"];

  return (
    <select
      className="bg-transparent border border-white rounded-lg text-white px-2 py-1 text-sm focus:outline-none cursor-pointer hover:bg-white hover:text-gray-900 transition-all duration-300"
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
    >
      {currencies.map((cur) => (
        <option key={cur} value={cur} className="text-gray-800">
          {cur}
        </option>
      ))}
    </select>
  );
};

export default CurrencySelector;

import React from 'react';

const StatsCard = ({ title, value, bgColor }) => {
  const colorClasses = {
    green: 'bg-green-400 text-green-900',
    blue: 'bg-blue-400 text-blue-900',
    gray: 'bg-gray-400 text-gray-900'
  };

  return (
    <div className={`${colorClasses[bgColor]} rounded-xl p-6 text-center transition-transform duration-200 hover:scale-105 shadow-lg`}>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
};
export default StatsCard;
import React from 'react';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

export function TransactionHistoryItem({ transaction }) {
  const isCredit = transaction.type === 'credit';
  const icon = isCredit ? <FaArrowDown className="text-green-500" /> : <FaArrowUp className="text-red-500" />;
  const amountColor = isCredit ? 'text-green-600' : 'text-red-600';

  return (
    <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100 last:border-b-0">
      <div className="flex items-center">
        <div className="p-2 rounded-full bg-gray-100 mr-3">{icon}</div>
        <div>
          <p className="font-medium text-gray-800">{transaction.description}</p>
          <p className="text-sm text-gray-500">{transaction.date}</p>
        </div>
      </div>
      <p className={`font-semibold ${amountColor}`}>{transaction.amount}</p>
    </div>
  );
}

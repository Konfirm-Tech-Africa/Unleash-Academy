// components/TransactionHistory.js
'use client';

import { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { toast } from 'react-hot-toast';

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, [page]);

  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getTransactionHistory(page, 10);
      setTransactions(prev => [...prev, ...response.transactions]);
      setHasMore(response.transactions.length === 10);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      toast.error('Failed to load transaction history');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = () => {
    if (hasMore && !isLoading) {
      setPage(prev => prev + 1);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
      
      {transactions.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No transactions yet</p>
      ) : (
        <>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction._id} className="border-b border-gray-100 pb-3 last:border-b-0">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{transaction.type}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className={`font-semibold ${transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type === 'deposit' ? '+' : '-'}₦{transaction.amount}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{transaction.details}</p>
              </div>
            ))}
          </div>
          
          {hasMore && (
            <button
              onClick={loadMore}
              disabled={isLoading}
              className="w-full mt-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700 disabled:opacity-50"
            >
              {isLoading ? 'Loading...' : 'Load More'}
            </button>
          )}
        </>
      )}
    </div>
  );
}
// components/BankTransferForm.js
'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function BankTransferForm({ amount, walletId }) {
  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    accountName: '',
    bankName: '',
    bankCode: ''
  });

  const handleWithdrawal = async () => {
    if (!bankDetails.accountNumber || !bankDetails.accountName || !bankDetails.bankName) {
      toast.error('Please fill all bank details');
      return;
    }

    try {
      // This would call the withdrawal API
      toast.success('Withdrawal request submitted. Processing may take 1-3 business days.');
      // await apiService.withdrawFunds(walletId, amount, bankDetails);
    } catch (error) {
      console.error('Withdrawal failed:', error);
      toast.error('Withdrawal failed. Please try again.');
    }
  };

  return (
    <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-white">
      <h3 className="text-lg font-semibold mb-3">Bank Transfer Details</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Number
          </label>
          <input
            type="text"
            value={bankDetails.accountNumber}
            onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Enter account number"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Name
          </label>
          <input
            type="text"
            value={bankDetails.accountName}
            onChange={(e) => setBankDetails({...bankDetails, accountName: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Enter account name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bank Name
          </label>
          <input
            type="text"
            value={bankDetails.bankName}
            onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Enter bank name"
          />
        </div>
        
        <button
          onClick={handleWithdrawal}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          Request Withdrawal
        </button>
      </div>
    </div>
  );
}
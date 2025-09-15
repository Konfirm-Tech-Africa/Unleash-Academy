// components/AddFundsScreen.js
'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/wallet/Header';
import AmountInput from '@/components/wallet/AmountInput';
import PaymentMethods from '@/components/wallet/PaymentMethods';
import PaystackPayment from '@/components/wallet/PaystackPayment';
import { toast } from 'react-hot-toast';
import { apiService } from '@/services/apiService';

export default function AddFundsScreen() {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('paystack'); 
  const [userEmail, setUserEmail] = useState('');
  const [walletId, setWalletId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        const user = await apiService.getUserProfile();
        const profile = user.user;

        setUserEmail(profile.email);

        if (profile.wallet && profile.wallet.walletId) {
          setWalletId(profile.wallet.walletId);
        } else {
          const wallet = await apiService.handleCreateWalletIfNotExists(profile.id);
          setWalletId(wallet._id || wallet.walletId);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        toast.error('Failed to load user data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const confirmBankTransfer = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (!walletId) {
      toast.error('Wallet not ready yet');
      return;
    }

    try {
      setIsConfirming(true);
      await apiService.confirmBankTransfer(walletId, parseFloat(amount));
      toast.success('Transfer confirmation submitted. We’ll verify and credit your wallet shortly.');
      setAmount('');
    } catch (error) {
      console.error('Confirm transfer failed:', error);
      toast.error(error.message || 'Failed to confirm transfer');
    } finally {
      setIsConfirming(false);
    }
  };

  if (isLoading && !walletId) {
    return (
      <div className="flex flex-col h-screen bg-gray-50 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between font-inter text-gray-900">
      <div className="flex-grow">
        <Header />
        <main className="p-4 sm:p-6">
          <AmountInput amount={amount} setAmount={setAmount} />
          <PaymentMethods 
            selectedMethod={selectedMethod} 
            setSelectedMethod={setSelectedMethod} 
          />
          
          {/* ✅ Paystack flow */}
          {selectedMethod === 'paystack' && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-white">
              <h3 className="text-lg font-semibold mb-3">Pay with Paystack</h3>
              <p className="text-sm text-gray-600 mb-4">
                You will pay <strong>₦{amount || 0}</strong> using Paystack
              </p>
              <PaystackPayment
                amount={parseFloat(amount) || 0}
                email={userEmail}
                onSuccess={async (response) => {
                  // ✅ Notify backend after successful Paystack payment
                  try {
                    await apiService.verifyPaystackPayment(response, walletId);
                    toast.success('Wallet credited successfully!');
                    setAmount('');
                  } catch (error) {
                    toast.error('Verification failed, please contact support');
                  }
                }}
                onClose={() => {
                  toast.error('Payment cancelled');
                }}
              />
            </div>
          )}

          {/* ✅ Bank transfer flow */}
          {selectedMethod === 'bank' && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-white">
              <h3 className="text-lg font-semibold mb-3">Bank Transfer</h3>
              <p className="text-sm text-gray-600 mb-4">
                Please transfer <strong>₦{amount || 0}</strong> to the account below:
              </p>
              <div className="bg-gray-50 p-3 rounded-md text-sm">
                <p><strong>Bank:</strong> GTBank</p>
                <p><strong>Account Name:</strong> Quiqerr Wallet</p>
                <p><strong>Account Number:</strong> Coming Soon </p>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                After transfer, click confirm so we can verify and credit your wallet.
              </p>

              {/* ✅ Confirm Transfer Button */}
              <button
                onClick={confirmBankTransfer}
                disabled={isConfirming}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
              >
                {isConfirming ? 'Submitting...' : 'Confirm Transfer'}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

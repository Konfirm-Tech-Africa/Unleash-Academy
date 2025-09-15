import React, { useState, useEffect, useRef } from 'react';
import CountUp from 'react-countup';
import { FaPlusCircle, FaExchangeAlt, FaSpinner } from 'react-icons/fa';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Modal } from '@/components/common/Modal';
import { apiService } from '@/services/apiService';
import { TransactionHistoryItem } from '../../components/wallet/TransactionHistoryItem';
import { toast } from 'react-hot-toast';
import { getUserProfile } from '@/services/getUserProfile';

export function WalletScreen({ navigateTo }) {
  const [balance, setBalance] = useState(0);
  const [prevBalance, setPrevBalance] = useState(0);
  const [currency, setCurrency] = useState("NGN");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState(null);
  const intervalRef = useRef(null);

  const fetchWalletData = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const balanceRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/wallet/balance`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!balanceRes.ok) throw new Error("Failed to fetch balance");

      const balanceData = await balanceRes.json();
      if (balanceData.balance !== balance) {
        setPrevBalance(balance);
        setBalance(balanceData.balance);
      }
      setCurrency(balanceData.currency || "NGN");

      const userResponse = await getUserProfile();
      if (!userResponse.user.wallet?.walletId) {
        throw new Error("Could not retrieve user profile or wallet ID.");
      }
      const walletId = userResponse.user.wallet?.walletId;

      const walletResponse = await apiService.getWalletDetails(walletId);
      if (walletResponse.wallet) {
        const walletData = walletResponse.wallet;
        const formattedTransactions = walletData.transactions.map(t => ({
          ...t,
          amount: `${walletData.currency}${Math.abs(t.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
        }));
        setTransactions(formattedTransactions);
      } else {
        throw new Error("Invalid wallet data received.");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load wallet data. Please try again.");
      setModal({ title: "Error", message: "Failed to load wallet data. Please try again.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWalletData();

    intervalRef.current = setInterval(fetchWalletData, 200000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="My Wallet" onBack={() => navigateTo('MainApp')} />

      {/* Balance Section */}
      <div className="bg-green-600 text-white p-6 text-center rounded-b-3xl shadow-md mb-4">
        <p className="text-sm opacity-80">Current Balance</p>
        <h3 className="text-4xl font-bold mt-1">
          {loading ? (
            <FaSpinner className="animate-spin inline-block text-white" />
          ) : (
            `${currency} `
          )}
          <CountUp
            start={prevBalance}
            end={balance}
            duration={1}
            separator=","
            decimals={2}
            preserveValue={true}
          />
        </h3>
        <div className="flex justify-center space-x-4 mt-6">
          <Button
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-green-600 flex-1 max-w-[150px]"
            onClick={() => navigateTo('AddFundsScreen')}
          >
            <FaPlusCircle className="mr-2" /> Add Funds
          </Button>
          <Button
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-green-600 flex-1 max-w-[150px]"
            onClick={() => navigateTo('WithdrawFundsScreen')}
          >
            <FaExchangeAlt className="mr-2" /> Withdraw
          </Button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="flex-grow overflow-y-auto bg-white shadow-md rounded-lg mx-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-800 p-4 border-b border-gray-100">Transaction History</h3>
        {loading && transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8">
            <FaSpinner className="animate-spin text-green-500 text-3xl mb-4" />
            <p className="text-gray-600">Loading transactions...</p>
          </div>
        ) : error ? (
          <div className="text-center text-red-600 p-8">
            <p>{error}</p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center text-gray-600 p-8">
            <p>No transactions yet.</p>
          </div>
        ) : (
          <div>
            {transactions.map(transaction => (
              <TransactionHistoryItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}
      </div>

      {modal && (
        <Modal
          title={modal.title}
          message={modal.message}
          type={modal.type}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function PaystackPayment({ amount, email, onSuccess, onClose }) {
  const [processing, setProcessing] = useState(false);

  const handlePaystackPayment = () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      toast.error('Enter a valid amount');
      return;
    }

    const cleanAmount = Number(String(amount).replace(/,/g, ''));
    const amountInKobo = cleanAmount * 100;

    const handler = window.PaystackPop?.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      email,
      amount: amountInKobo,
      currency: 'NGN',
      ref: `QUIQERR_${Date.now()}`,
      callback: (response) => {
        setProcessing(false);
        toast.success('Payment successful!');
        onSuccess(response);
      },
      onClose: () => {
        setProcessing(false);
        toast.error('Payment cancelled');
        onClose();
      },
    });

    if (!handler) {
      toast.error('Paystack SDK not loaded');
      return;
    }

    setProcessing(true);
    handler.openIframe();
  };
  return (
    <button
      onClick={handlePaystackPayment}
      disabled={processing}
      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
    >
      {processing ? 'Processing...' : `Pay ₦${amount} via Paystack`}
    </button>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiService } from '@/services/apiService';
import { toast } from 'react-hot-toast';

export default function PaymentVerificationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState('verifying');

  const reference = searchParams.get('reference');
  const trxref = searchParams.get('trxref');

  useEffect(() => {
    const verifyPayment = async () => {
      if (!reference && !trxref) {
        setStatus('error');
        toast.error('No payment reference found');
        return;
      }

      try {
        setStatus('verifying');

        const walletId = localStorage.getItem('currentWalletId');
        if (!walletId) throw new Error('Wallet ID not found');

        const result = await apiService.verifyPaystackPayment(reference || trxref, walletId);

        if (result.success) {
          setStatus('success');
          toast.success('Payment verified successfully!');
          setTimeout(() => router.push('/wallet'), 3000);
        } else {
          setStatus('error');
          toast.error('Payment verification failed');
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        setStatus('error');
        toast.error('Error verifying payment');
      }
    };

    verifyPayment();
  }, [reference, trxref, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      {/* ... your existing status UI */}
    </div>
  );
}

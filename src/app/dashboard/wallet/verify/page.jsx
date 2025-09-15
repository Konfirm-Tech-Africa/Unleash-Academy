
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiService } from '@/services/apiService';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function PaymentVerification() {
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
        
        // Get wallet ID from local storage or context
        const walletId = localStorage.getItem('currentWalletId');
        
        if (!walletId) {
          throw new Error('Wallet ID not found');
        }

        const result = await apiService.verifyPaystackPayment(
          reference || trxref,
          walletId
        );

        if (result.success) {
          setStatus('success');
          toast.success('Payment verified successfully!');
          
          // Redirect to wallet page after 3 seconds
          setTimeout(() => {
            router.push('/wallet');
          }, 3000);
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
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6">Payment Verification</h1>
        
        {status === 'verifying' && (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Verifying your payment...</p>
          </div>
        )}
        
        {status === 'success' && (
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-green-600 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">Your payment has been verified and your wallet has been credited.</p>
            <p className="text-sm text-gray-500">Redirecting to wallet page...</p>
          </div>
        )}
        
        {status === 'error' && (
          <div className="text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-red-600 mb-2">Payment Failed</h2>
            <p className="text-gray-600 mb-4">There was an issue verifying your payment. Please try again.</p>
            <button
              onClick={() => router.push('/add-funds')}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
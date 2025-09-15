// components/wallet/PaymentMethods.js
'use client';

export default function PaymentMethods({ selectedMethod, setSelectedMethod }) {
  return (
    <div className="space-y-4 mt-6">
      <h2 className="text-base font-semibold text-gray-700">Select Payment Method</h2>
      
      <label className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 has-[:checked]:ring-2 has-[:checked]:ring-blue-200 transition-all">
        <div className="flex-grow">
          <p className="font-medium">Bank Transfer</p>
          <p className="text-sm text-gray-500">Instant transfer from your bank</p>
        </div>
        <input
          className="h-5 w-5 border-2 border-gray-300 bg-white text-blue-500 checked:border-blue-500 checked:bg-blue-500 focus:ring-blue-500 focus:ring-offset-2"
          name="payment_method"
          type="radio"
          checked={selectedMethod === 'bank'}
          onChange={() => setSelectedMethod('bank')}
        />
      </label>
      
      <label className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 has-[:checked]:ring-2 has-[:checked]:ring-blue-200 transition-all">
        <div className="flex-grow">
          <p className="font-medium">Paystack</p>
          <p className="text-sm text-gray-500">Secure payment via Paystack</p>
        </div>
        <input
          className="h-5 w-5 border-2 border-gray-300 bg-white text-blue-500 checked:border-blue-500 checked:bg-blue-500 focus:ring-blue-500 focus:ring-offset-2"
          name="payment_method"
          type="radio"
          checked={selectedMethod === 'paystack'}
          onChange={() => setSelectedMethod('paystack')}
        />
      </label>
    </div>
  );
}
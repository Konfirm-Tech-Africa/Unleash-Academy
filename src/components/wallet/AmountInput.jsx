'use client';

import { InputField } from '../common/InputField';

export default function AmountInput({ amount, setAmount }) {
  // Helper: format with commas
  const formatNumber = (value) => {
    if (!value) return '';
    const num = parseFloat(value);
    if (isNaN(num)) return '';
    return num.toLocaleString('en-NG');
  };

  const handleChange = (e) => {
    let rawValue = e.target.value.replace(/[^\d]/g, '');

    if (!rawValue) {
      setAmount('');
      return;
    }

    if (parseInt(rawValue) < 0) rawValue = '0';

    setAmount(Number(rawValue)); // keep parent state numeric
  };

  return (
    <div className="mb-8 text-center">
      <label
        className="block text-sm font-medium text-gray-600 mb-2"
        htmlFor="amount"
      >
        Enter Amount
      </label>
      <div className="relative">
        <InputField
          className="w-full border-0 bg-transparent p-0 text-center text-6xl font-bold text-gray-900 placeholder-gray-400 focus:ring-0"
          id="amount"
          placeholder="₦0.00"
          type="text"
          inputMode="numeric"
          value={amount ? `₦${formatNumber(amount)}` : ''}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

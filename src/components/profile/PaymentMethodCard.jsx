import React from 'react';
import { FaCcVisa, FaCcMastercard, FaCreditCard, FaTrash, FaCheckCircle } from 'react-icons/fa';
import { Button } from '../common/Button'; // Assuming Button is in common

export function PaymentMethodCard({ method, onRemove, onSetDefault }) {
  const getCardIcon = (brand) => {
    switch (brand.toLowerCase()) {
      case 'visa':
        return <FaCcVisa className="text-blue-700 text-3xl" />;
      case 'mastercard':
        return <FaCcMastercard className="text-red-700 text-3xl" />;
      default:
        return <FaCreditCard className="text-gray-500 text-3xl" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between border border-gray-100">
      <div className="flex items-center">
        <div className="mr-4">{getCardIcon(method.brand)}</div>
        <div>
          <p className="font-semibold text-gray-800">{method.brand} ending in {method.last4}</p>
          <p className="text-sm text-gray-600">{method.isDefault ? 'Default' : 'Expires ' + method.expiry}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {!method.isDefault && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSetDefault(method.id)}
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            Set Default
          </Button>
        )}
        <Button
          variant="danger"
          size="sm"
          onClick={() => onRemove(method.id)}
          className="bg-red-50 text-red-600 hover:bg-red-100"
        >
          <FaTrash />
        </Button>
      </div>
    </div>
  );
}
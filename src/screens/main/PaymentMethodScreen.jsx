import React, { useState, useEffect } from 'react';
import {Header} from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { PaymentMethodCard } from '../../components/profile/PaymentMethodCard'; // Import new component
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { FaPlusCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

export function PaymentMethodScreen({ navigateTo }) {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      setLoading(true);
      setError(null);
      try {
        // Simulate API call for payment methods
        await new Promise(resolve => setTimeout(resolve, 1000));
        setPaymentMethods([
          { id: 'card1', brand: 'Visa', last4: '1234', expiry: '12/26', isDefault: true },
          { id: 'card2', brand: 'Mastercard', last4: '5678', expiry: '08/25', isDefault: false },
          { id: 'paypal1', brand: 'PayPal', last4: '****', expiry: 'N/A', isDefault: false },
        ]);
      } catch (err) {
        setError("Failed to load payment methods.");
        toast.error("Failed to load payment methods.");
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentMethods();
  }, []);

  const handleRemoveMethod = (idToRemove) => {
    // In a real app, send API request to remove
    setPaymentMethods(prev => prev.filter(method => method.id !== idToRemove));
    toast.success("Payment method removed!");
  };

  const handleSetDefault = (idToSetDefault) => {
    // In a real app, send API request to set default
    setPaymentMethods(prev =>
      prev.map(method => ({
        ...method,
        isDefault: method.id === idToSetDefault,
      }))
    );
    toast.success("Default payment method updated!");
  };

  const handleAddPaymentMethod = () => {
    alert("Add New Payment Method functionality coming soon!");
    // navigateTo('AddPaymentMethod');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="Payment Methods" onBack={() => navigateTo('Profile')} />

      <div className="flex-grow overflow-y-auto mt-4 bg-white shadow-md rounded-lg mx-4 mb-4 p-4">
        {loading ? (
          <div className="p-8 flex justify-center items-center">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="text-center text-red-600 p-8">
            <p>{error}</p>
          </div>
        ) : paymentMethods.length === 0 ? (
          <div className="text-center text-gray-600 p-8">
            <p>No payment methods added yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {paymentMethods.map(method => (
              <PaymentMethodCard
                key={method.id}
                method={method}
                onRemove={handleRemoveMethod}
                onSetDefault={handleSetDefault}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="primary"
          size="lg"
          onClick={handleAddPaymentMethod}
          className="w-full"
        >
          <FaPlusCircle className="mr-2" /> Add New Payment Method
        </Button>
      </div>
    </div>
  );
}
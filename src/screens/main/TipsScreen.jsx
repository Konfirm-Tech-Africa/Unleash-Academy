import React from 'react';
import { Header } from '../../components/common/Header';
import { FaLightbulb, FaCheckCircle, FaMoneyBillAlt, FaUsers } from 'react-icons/fa';
import { Button } from '../../components/common/Button';

const tips = [
  {
    id: 1,
    icon: <FaCheckCircle className="text-green-500 text-3xl" />,
    title: "Verify Pickup & Drop-off",
    description: "Always double-check your pickup and drop-off locations before confirming your ride to ensure accuracy.",
  },
  {
    id: 2,
    icon: <FaMoneyBillAlt className="text-yellow-500 text-3xl" />,
    title: "Understand Fare Estimates",
    description: "Fare estimates are provided before you confirm your ride. Factors like traffic and demand can affect the final price.",
  },
  {
    id: 3,
    icon: <FaUsers className="text-blue-500 text-3xl" />,
    title: "Rate Your Driver",
    description: "Your feedback helps us maintain high service quality. Please rate your driver after each ride.",
  },
  {
    id: 4,
    icon: <FaLightbulb className="text-purple-500 text-3xl" />,
    title: "Share Your ETA",
    description: "For safety and convenience, you can share your estimated time of arrival with friends and family during your trip.",
  },
];

export function TipsScreen({ navigateTo }) {
  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="Tips for Riders" onBack={() => navigateTo('MainApp')} />

      <div className="flex-grow overflow-y-auto p-6 space-y-6">
        {tips.map(tip => (
          <div key={tip.id} className="bg-white rounded-lg shadow-md p-5 flex items-start">
            <div className="flex-shrink-0 mr-4">{tip.icon}</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{tip.title}</h3>
              <p className="text-gray-600 text-sm">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigateTo('Settings')}
          className="w-full"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}

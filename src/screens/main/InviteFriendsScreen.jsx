import React, { useState } from 'react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/common/InputField';
import { FaShareAlt, FaGift, FaUserPlus } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

export function InviteFriendsScreen({ navigateTo }) {
  const referralCode = "QUIQERR2025"; // Mock referral code
  const [friendEmail, setFriendEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode)
      .then(() => {
        toast.success("Referral code copied to clipboard!");
      })
      .catch(err => {
        console.error("Failed to copy text:", err);
        toast.error("Failed to copy code. Please try manually.");
      });
  };

  const handleSendInvite = async () => {
    if (!friendEmail) {
      toast.error("Please enter your friend's email.");
      return;
    }
    setLoading(true);
    try {
      // Simulate API call to send invite
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log(`Sending invite to ${friendEmail} with code ${referralCode}`);
      toast.success(`Invitation sent to ${friendEmail}!`);
      setFriendEmail('');
    } catch (error) {
      console.error("Error sending invite:", error);
      toast.error("Failed to send invitation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="Invite Friends" onBack={() => navigateTo('MainApp')} />

      <div className="flex-grow p-6 flex flex-col items-center text-center">
        <FaGift className="text-green-500 text-7xl mb-6" />
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Share the Ride, Get Rewards!</h2>
        <p className="text-gray-600 mb-8 max-w-sm">
          Invite your friends to Quiqerr and both of you can earn exciting rewards on their first ride.
        </p>

        <div className="bg-white rounded-lg shadow-md p-5 w-full max-w-md mb-6">
          <p className="text-gray-700 text-sm mb-2">Your Referral Code:</p>
          <div className="flex items-center justify-between border border-dashed border-gray-300 rounded-lg p-3 mb-4">
            <span className="font-bold text-xl text-green-600 tracking-wide">{referralCode}</span>
            <Button variant="outline" size="sm" onClick={handleCopyCode}>
              Copy
            </Button>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={handleCopyCode} // Or a more comprehensive share function
            className="w-full"
          >
            <FaShareAlt className="mr-2" /> Share Code
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5 w-full max-w-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Send Direct Invite</h3>
          <InputField
            id="friendEmail"
            label="Friend's Email"
            type="email"
            placeholder="friend@example.com"
            value={friendEmail}
            onChange={(e) => setFriendEmail(e.target.value)}
            required
            icon={<FaUserPlus className="text-gray-400" />}
            className="mb-4"
          />
          <Button
            variant="primary"
            size="lg"
            onClick={handleSendInvite}
            loading={loading}
            disabled={!friendEmail || loading}
            className="w-full"
          >
            {loading ? 'Sending...' : 'Send Invite'}
          </Button>
        </div>
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="outline"
          size="lg"
          onClick={() => navigateTo('MainApp')}
          className="w-full"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
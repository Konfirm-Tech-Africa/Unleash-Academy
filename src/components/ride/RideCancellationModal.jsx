import React from 'react';
import { Modal } from '../common/Modal'; // Import the common Modal component
import { Button } from '../common/Button';

export function RideCancellationModal({ isOpen, onClose, onConfirmCancel, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cancel Ride?" size="sm">
      <p className="text-gray-700 mb-6 text-center">
        Are you sure you want to cancel this ride? Cancellation fees may apply.
      </p>
      <div className="flex justify-around space-x-4">
        <Button
          variant="outline"
          onClick={onClose}
          disabled={loading}
          className="flex-1"
        >
          No, Go Back
        </Button>
        <Button
          variant="danger"
          onClick={onConfirmCancel}
          loading={loading}
          className="flex-1"
        >
          {loading ? 'Cancelling...' : 'Yes, Cancel'}
        </Button>
      </div>
    </Modal>
  );
}
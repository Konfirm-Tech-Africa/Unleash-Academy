'use client';

import { Suspense } from 'react';
import PaymentVerificationContent from './PaymentVerificationContent';

export default function PaymentVerificationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentVerificationContent />
    </Suspense>
  );
}

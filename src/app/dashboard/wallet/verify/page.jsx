import { Suspense } from "react";
import PaymentVerificationContent from "./PaymentVerificationContent";

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading verification...</div>}>
      <PaymentVerificationContent />
    </Suspense>
  );
}

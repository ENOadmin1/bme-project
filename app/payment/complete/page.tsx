import type { Metadata } from "next";
import PaymentCompletion from "../../components/payment-completion";

export const metadata: Metadata = {
  title: "Payment status | BME — Body Mind Energy",
  robots: { index: false, follow: false },
};

export default async function PaymentCompletePage(
  props: {
    searchParams: Promise<{ reference?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  return (
    <main className="payment-complete-page">
      <PaymentCompletion reference={searchParams.reference ?? ""} />
    </main>
  );
}

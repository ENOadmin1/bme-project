import type { Metadata } from "next";
import PaymentCompletion from "../../components/payment-completion";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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

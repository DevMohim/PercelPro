import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Become a Merchant",
};

export default function MerchantPage() {
  return (
    <PlaceholderPage
      title="Become a merchant"
      description="Ship regularly? Register your business to get a merchant account, volume pricing, and a dedicated dashboard."
    />
  );
}

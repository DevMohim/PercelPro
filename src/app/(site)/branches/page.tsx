import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Branches",
};

export default function BranchesPage() {
  return (
    <PlaceholderPage
      title="Our branches"
      description="Find active ParcelPro branches, their coverage areas, and contact details."
    />
  );
}

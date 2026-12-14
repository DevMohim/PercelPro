import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Track Parcel",
};

export default function TrackPage() {
  return (
    <PlaceholderPage
      title="Track your parcel"
      description="Enter a tracking ID to see the current status, location, and movement timeline of a parcel."
    />
  );
}

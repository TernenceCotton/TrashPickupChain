"use client";

import { useMockChains } from "../providers";
import { PickupPage } from "@/components/pages/PickupPage";

export default function Pickup() {
  const initialMockChains = useMockChains();
  return <PickupPage initialMockChains={initialMockChains} />;
}






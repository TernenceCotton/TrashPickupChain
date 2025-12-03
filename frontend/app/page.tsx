"use client";

import { useMockChains } from "./providers";
import { DashboardPage } from "@/components/pages/DashboardPage";

export default function Home() {
  const initialMockChains = useMockChains();
  return <DashboardPage initialMockChains={initialMockChains} />;
}

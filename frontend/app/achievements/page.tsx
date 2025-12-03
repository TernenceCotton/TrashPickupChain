"use client";

import { useMockChains } from "../providers";
import { AchievementsPage } from "@/components/pages/AchievementsPage";

export default function Achievements() {
  const initialMockChains = useMockChains();
  return <AchievementsPage initialMockChains={initialMockChains} />;
}






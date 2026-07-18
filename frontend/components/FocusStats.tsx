"use client";

import { useRoom } from "@/components/RoomContext";
import { calculateDailyStats } from "@/lib/focusStats";

export default function FocusStats() {
  const { focusHistory } = useRoom();

  const {
    todayTotal,
    yesterdayTotal,
    weekTotal,
    monthTotal,
  } = calculateDailyStats(focusHistory);

  const format = (sec: number) =>
    `${Math.floor(sec / 60)}分 ${sec % 60}秒`;

  return (
    <div className="bg-gray-800 p-4 rounded-lg mt-4">
      <h2 className="text-xl font-semibold mb-3">集中統計</h2>

      <ul className="space-y-2 text-sm opacity-90">
        <li>今日：{format(todayTotal)}</li>
        <li>昨日：{format(yesterdayTotal)}</li>
        <li>今週：{format(weekTotal)}</li>
        <li>今月：{format(monthTotal)}</li>
      </ul>
    </div>
  );
}

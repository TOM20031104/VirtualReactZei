"use client";

import { useEffect, useState } from "react";
import { useRoom } from "@/components/RoomContext";

export default function TimerCard() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const {
    focusRoom,
    breakRoom,
    focusHistory,
    setFocusHistory,
  } = useRoom();

  // ★ 自動スタート／ストップ判定
  useEffect(() => {
    // ★ Discord のユーザー名に合わせて修正
    const isTomokiInFocus = focusRoom.includes("tom_5.18");
    const isTomokiInBreak = breakRoom.includes("tom_5.18");

    // ★ 集中部屋 → タイマー開始
    if (isTomokiInFocus && !isRunning) {
      setIsRunning(true);
      console.log("集中部屋に入った → タイマー開始");
    }

    // ★ 休憩部屋 → タイマー停止 & 記録
    if (isTomokiInBreak && isRunning) {
      setIsRunning(false);

      // ★ 停止した瞬間に「日付つき」で記録する
      const today = new Date().toISOString().slice(0, 10); // "2026-07-15"

      setFocusHistory((prev) => [
        ...prev,
        {
          date: today,
          seconds: seconds,
        },
      ]);

      console.log("休憩部屋に移動 → タイマー停止 & 記録");
    }
  }, [focusRoom, breakRoom, isRunning, seconds, setFocusHistory]);

  // ★ タイマーの進行
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isRunning && interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  // ★ 今日の合計集中時間（新方式）
  const today = new Date().toISOString().slice(0, 10);
  const todayTotal = focusHistory
    .filter((log) => log.date === today)
    .reduce((a, b) => a + b.seconds, 0);

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-center">
      <h2 className="text-xl font-semibold mb-2">集中タイマー</h2>

      <p className="text-3xl font-bold mb-4">
        {Math.floor(seconds / 60)}分 {seconds % 60}秒
      </p>

      <p className="text-sm opacity-70">
        {isRunning ? "集中中..." : "停止中"}
      </p>

      <p className="text-sm opacity-70 mt-2">
        今日の合計集中時間：{Math.floor(todayTotal / 60)}分 {todayTotal % 60}秒
      </p>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { connectWS } from "@/lib/ws";
import { useRoom } from "@/components/RoomContext";

export default function RoomStatus() {
  const {
    focusRoom,
    breakRoom,
    voiceRoom,
    setFocusRoom,
    setBreakRoom,
    setVoiceRoom,
  } = useRoom();

  useEffect(() => {
    connectWS((data) => {
      console.log("WS Received:", data);

      if (data.type === "voiceUpdate") {
        const { user, newChannel } = data;

        // 集中部屋
        if (newChannel === "集中部屋") {
          setFocusRoom((prev) => [...prev.filter((u) => u !== user), user]);
          setBreakRoom((prev) => prev.filter((u) => u !== user));
          setVoiceRoom((prev) => prev.filter((u) => u !== user));
        }

        // 休憩部屋
        if (newChannel === "休憩部屋") {
          setBreakRoom((prev) => [...prev.filter((u) => u !== user), user]);
          setFocusRoom((prev) => prev.filter((u) => u !== user));
          setVoiceRoom((prev) => prev.filter((u) => u !== user));
        }

        // 通話
        if (newChannel === "通話") {
          setVoiceRoom((prev) => [...prev.filter((u) => u !== user), user]);
          setFocusRoom((prev) => prev.filter((u) => u !== user));
          setBreakRoom((prev) => prev.filter((u) => u !== user));
        }

        // 退出
        if (newChannel === "なし") {
          setFocusRoom((prev) => prev.filter((u) => u !== user));
          setBreakRoom((prev) => prev.filter((u) => u !== user));
          setVoiceRoom((prev) => prev.filter((u) => u !== user));
        }
      }
    });
  }, []);

  return (
    <div className="bg-gray-800 p-4 rounded-lg flex flex-col gap-4">
      <h2 className="text-xl font-semibold">部屋ステータス</h2>

      <div>
        <h3 className="text-lg font-medium mb-2">集中部屋</h3>
        <ul className="ml-4 list-disc">
          {focusRoom.map((name, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-2">休憩部屋</h3>
        <ul className="ml-4 list-disc">
          {breakRoom.map((name, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-2">通話中</h3>
        <ul className="ml-4 list-disc">
          {voiceRoom.map((name, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

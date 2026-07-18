"use client";

import { useEffect } from "react";
import Script from "next/script";
import TimerCard from "@/components/TimerCard";
import RoomStatus from "@/components/RoomStatus";
import FocusHistory from "@/components/FocusHistory";
import FocusStats from "@/components/FocusStats";
import MusicPlayer from "@/components/MusicPlayer";
import { connectWS } from "@/lib/ws";

export default function Home() {
  useEffect(() => {
    connectWS((data) => {
      console.log("Received from Bot:", data);
    });
  }, []);

  return (
    <>
      {/* ★ YouTube IFrame API を Next.js で確実に読み込む */}
      <Script
        src="https://www.youtube.com/iframe_api"
        strategy="afterInteractive"
      />

      <main className="p-6 space-y-6">
        <h1 className="text-3xl font-bold mb-4">作業スペース</h1>

        {/* ★ 音楽プレイヤー */}
        <MusicPlayer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TimerCard />
          <RoomStatus />
        </div>

        <FocusHistory />
        <FocusStats />
      </main>
    </>
  );
}

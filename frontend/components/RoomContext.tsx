"use client";

import { createContext, useContext, useState, useEffect } from "react";

// ★ FocusLog を export して外部から使えるようにする
export type FocusLog = {
  date: string;   // "2026-07-15"
  seconds: number;
};


type RoomState = {
  focusRoom: string[];
  breakRoom: string[];
  voiceRoom: string[];
  setFocusRoom: React.Dispatch<React.SetStateAction<string[]>>;
  setBreakRoom: React.Dispatch<React.SetStateAction<string[]>>;
  setVoiceRoom: React.Dispatch<React.SetStateAction<string[]>>;

  focusHistory: FocusLog[];
  setFocusHistory: React.Dispatch<React.SetStateAction<FocusLog[]>>;
};

const RoomContext = createContext<RoomState | null>(null);

export function RoomProvider({ children }: { children: React.ReactNode }) {
  const [focusRoom, setFocusRoom] = useState<string[]>([]);
  const [breakRoom, setBreakRoom] = useState<string[]>([]);
  const [voiceRoom, setVoiceRoom] = useState<string[]>([]);

  // ★ ローカルストレージから読み込む
  const [focusHistory, setFocusHistory] = useState<FocusLog[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("focusHistory");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // ★ 履歴が更新されたらローカルストレージに保存
  useEffect(() => {
    localStorage.setItem("focusHistory", JSON.stringify(focusHistory));
  }, [focusHistory]);

  return (
    <RoomContext.Provider
      value={{
        focusRoom,
        breakRoom,
        voiceRoom,
        setFocusRoom,
        setBreakRoom,
        setVoiceRoom,

        focusHistory,
        setFocusHistory,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
}

export function useRoom() {
  const ctx = useContext(RoomContext);
  if (!ctx) throw new Error("useRoom must be used inside RoomProvider");
  return ctx;
}

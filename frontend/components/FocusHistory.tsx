"use client";

import { useRoom } from "@/components/RoomContext";

export default function FocusHistory() {
  const { focusHistory } = useRoom();

  const total = focusHistory.reduce((a, b) => a + b, 0);

  return (
    <div className="bg-gray-800 p-4 rounded-lg mt-4">
      <h2 className="text-xl font-semibold mb-2">集中履歴</h2>

      {focusHistory.length === 0 ? (
        <p className="opacity-70">まだ記録がありません。</p>
      ) : (
        <ul className="list-disc ml-4">
          {focusHistory.map((time, i) => (
            <li key={i}>
              セッション {i + 1}: {Math.floor(time / 60)}分 {time % 60}秒
            </li>
          ))}
        </ul>
      )}

      <p className="text-sm opacity-70 mt-3">
        合計集中時間：{Math.floor(total / 60)}分 {total % 60}秒
      </p>
    </div>
  );
}

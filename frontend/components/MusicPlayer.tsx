"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const playerRef = useRef<any>(null);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    console.log("MusicPlayer mounted");

    const interval = setInterval(() => {
      const YT = (window as any).YT;

      // YouTube API がロードされているか確認
      if (YT && YT.Player) {
        console.log("YT API detected:", YT);
        clearInterval(interval);

        // ★ プレイリスト設定（正しい構成）
        playerRef.current = new YT.Player("yt-player", {
          height: "0",
          width: "0",
          playerVars: {
            autoplay: 1,
            listType: "playlist",
            list: "PLtWK8KwjTyqX0modhgIS6tkRCalcMDB_m",
          },
          events: {
            // ★ プレイヤー準備完了時
            onReady: (event: any) => {
              console.log("Player Ready");
              console.log("Initial State =", event.target.getPlayerState());

              // 自動再生制限回避：無音で再生開始
              event.target.mute();
              event.target.playVideo();

              // 1秒後に音を戻す
              setTimeout(() => {
                event.target.unMute();
                event.target.setVolume(volume * 100);
                console.log("State after 1s =", event.target.getPlayerState());
              }, 1000);
            },

            // ★ 状態変化ログ
            onStateChange: (event: any) => {
              console.log("State =", event.data);
            },
          },
        });
      }
    }, 500);

    return () => clearInterval(interval);
  }, [volume]);

  // ★ iframe 状態確認ボタン
  const checkIframe = () => {
    const iframe = document.querySelector("iframe");
    console.log("iframe =", iframe);
    if (iframe) {
      console.log("iframe.src =", iframe.src);
      console.log("iframe.contentWindow =", iframe.contentWindow);
    }
  };

  return (
    <div>
      <div id="yt-player"></div>

      <button
        onClick={checkIframe}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        iframe 状態を確認
      </button>
    </div>
  );
}

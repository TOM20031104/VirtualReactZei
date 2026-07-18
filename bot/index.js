import { Client, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";
import { broadcast } from "./ws-server.js";   // ← WebSocket 連携

dotenv.config();

// Discord Bot のクライアント作成
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers,
  ],
});

// Bot 起動時
client.once("ready", () => {
  console.log(`Bot logged in as ${client.user.tag}`);
});

// ボイスチャンネルの入退室を検知
client.on("voiceStateUpdate", (oldState, newState) => {
  const user = newState.member.user.username;
  const oldChannel = oldState.channel?.name || "なし";
  const newChannel = newState.channel?.name || "なし";

  console.log(`${user} が ${oldChannel} → ${newChannel} に移動`);

  // UI に送信（RoomStatus をリアルタイム更新）
  broadcast({
    type: "voiceUpdate",
    user,
    oldChannel,
    newChannel,
  });
});

// Discord にログイン
client.login(process.env.DISCORD_TOKEN);

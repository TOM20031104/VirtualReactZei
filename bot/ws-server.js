import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

wss.on("connection", (ws) => {
  console.log("UI connected");

  ws.on("message", (msg) => {
    console.log("Received from UI:", msg.toString());
  });

  ws.send(JSON.stringify({ status: "connected" }));
});

// UI に送信する関数
export function broadcast(data) {
  console.log("WS Broadcast:", data);   // ★ 送信内容を表示（追加）

  const json = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(json);
    }
  });
}

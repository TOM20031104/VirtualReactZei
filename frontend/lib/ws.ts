let socket: WebSocket | null = null;

export function connectWS(onMessage: (data: any) => void) {
  socket = new WebSocket("ws://localhost:3001");

  socket.onopen = () => {
    console.log("WebSocket connected");
  };

  socket.onmessage = (event) => {
    try {
      const json = JSON.parse(event.data);
      onMessage(json);
    } catch (e) {
      console.error("Invalid WS message:", event.data);
    }
  };

  socket.onclose = () => {
    console.log("WebSocket disconnected");
  };
}

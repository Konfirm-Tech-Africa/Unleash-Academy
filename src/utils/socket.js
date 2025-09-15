import { io } from "socket.io-client";

let socket;
// Use the backend URL from constants or environment variables
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL_NEW;

/**
 * Connects to the Socket.IO server.
 * @param {string} token - Authentication token for WebSocket connection.
 * @returns {object} The Socket.IO client instance.
 */
export const connectSocket = (token) => {
  if (socket && socket.connected) {
    console.log("🔌 Socket already connected:", socket.id);
    return socket;
  }

  socket = io(BACKEND_URL, {
    auth: { token }, // Pass accessToken for authentication
    transports: ["websocket", "polling"], // Prefer websocket, fallback to polling
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 2000,
  });

  socket.on("connect", () => {
    console.log("✅ Socket.IO connected:", socket.id);
  });

  socket.on("disconnect", (reason) => {
    console.log("❌ Socket.IO disconnected:", reason);
  });

  socket.on("connect_error", (error) => {
    console.error("⚠️ Socket.IO connection error:", error.message);
    if (error.message === "Authentication error" || error.message === "Unauthorized") {
      console.error("❌ Socket authentication failed. Please re-authenticate.");
    }
  });

  return socket;
};

/**
 * Gets the current Socket.IO instance.
 * @returns {object|null} The Socket.IO instance or null if not initialized.
 */
export const getSocket = () => {
  if (!socket || !socket.connected) {
    console.warn("⚠️ Socket not connected. Call connectSocket first.");
    return null;
  }
  return socket;
};

/**
 * Disconnects the Socket.IO connection.
 */
export const disconnectSocket = () => {
  if (socket) {
    console.log("🔌 Disconnecting Socket.IO...");
    socket.disconnect();
    socket = null;
  }
};

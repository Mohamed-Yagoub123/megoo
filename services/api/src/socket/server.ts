import type { Server as HttpServer } from "node:http";
import { Server, type Server as IOServer } from "socket.io";

let ioRef: IOServer | null = null;

export function getIO(): IOServer {
  if (!ioRef) {
    throw new Error("Socket server not attached");
  }
  return ioRef;
}

export function attachSocket(server: HttpServer) {
  ioRef = new Server(server, {
    cors: { origin: "*" },
  });
  const io = ioRef;

  io.on("connection", (socket) => {
    socket.emit("megoo:hello", { ok: true, events: "see EXECUTIVE_SUMMARY §7.2" });

    socket.on("driver:location", (payload: unknown) => {
      io.emit("diag:driver_location_echo", payload);
    });

    socket.on("chat:message", (payload: unknown) => {
      io.to(`ride:${String((payload as { rideId?: string }).rideId ?? "unknown")}`).emit("chat:message", payload);
    });

    socket.on("join_ride", (rideId: string) => {
      void socket.join(`ride:${rideId}`);
    });

    socket.on("join_support", (conversationId: string) => {
      if (typeof conversationId === "string" && conversationId.length > 0) {
        void socket.join(`support:${conversationId}`);
      }
    });
  });

  return io;
}

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";

let aiClient: GoogleGenAI | null = null;

function getAi() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing in process.env");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  const server = createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  // Connected sockets: hamza or anne
  const sockets: Record<string, WebSocket> = {};
  const gameStates: Record<string, { state: any; updatedBy: string; timestamp: number }> = {};

  const broadcastPresence = () => {
    const payload = JSON.stringify({
      type: "presence",
      hamzaOnline: !!sockets.hamza && sockets.hamza.readyState === WebSocket.OPEN,
      anneOnline: !!sockets.anne && sockets.anne.readyState === WebSocket.OPEN,
    });
    Object.values(sockets).forEach((s) => {
      if (s.readyState === WebSocket.OPEN) {
        s.send(payload);
      }
    });
  };

  wss.on("connection", (ws) => {
    let currentUsername: string | null = null;

    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === "join") {
          currentUsername = data.username;
          if (currentUsername) {
            sockets[currentUsername] = ws;
          }
          broadcastPresence();

          // Send current online presence back immediately to the newcomer
          ws.send(JSON.stringify({
            type: "presence",
            hamzaOnline: !!sockets.hamza && sockets.hamza.readyState === WebSocket.OPEN,
            anneOnline: !!sockets.anne && sockets.anne.readyState === WebSocket.OPEN,
          }));
        } else if (data.type === "get_state") {
          const gameId = data.gameId;
          const saved = gameStates[gameId];
          ws.send(JSON.stringify({
            type: "state_changed",
            gameId,
            state: saved ? saved.state : null,
            updatedBy: saved ? saved.updatedBy : null,
          }));
        } else if (data.type === "update_state") {
          const { gameId, state } = data;
          gameStates[gameId] = {
            state,
            updatedBy: currentUsername || "unknown",
            timestamp: Date.now(),
          };
          
          // Broadcast to the other player
          const otherUsername = currentUsername === "hamza" ? "anne" : "hamza";
          const otherSocket = sockets[otherUsername];
          if (otherSocket && otherSocket.readyState === WebSocket.OPEN) {
            otherSocket.send(JSON.stringify({
              type: "state_changed",
              gameId,
              state,
              updatedBy: currentUsername,
            }));
          }
        } else if (data.type === "reset_state") {
          const { gameId } = data;
          delete gameStates[gameId];

          // Broadcast reset to everyone
          const payload = JSON.stringify({
            type: "state_changed",
            gameId,
            state: null,
            updatedBy: currentUsername,
          });
          Object.values(sockets).forEach((s) => {
            if (s.readyState === WebSocket.OPEN) {
              s.send(payload);
            }
          });
        } else if (data.type === "draw_action") {
          // Broadcast drawing activity directly to other player
          const otherUsername = currentUsername === "hamza" ? "anne" : "hamza";
          const otherSocket = sockets[otherUsername];
          if (otherSocket && otherSocket.readyState === WebSocket.OPEN) {
            otherSocket.send(JSON.stringify({
              type: "draw_action",
              drawData: data.drawData,
            }));
          }
        } else {
          // Forward any other custom real-time events (chat messages, typing, read receipts, reactions, theme syncs, etc.)
          const otherUsername = currentUsername === "hamza" ? "anne" : "hamza";
          const otherSocket = sockets[otherUsername];
          if (otherSocket && otherSocket.readyState === WebSocket.OPEN) {
            otherSocket.send(JSON.stringify(data));
          }
        }
      } catch (err) {
        console.error("Error processing WS message:", err);
      }
    });

    ws.on("close", () => {
      if (currentUsername && sockets[currentUsername] === ws) {
        delete sockets[currentUsername];
      }
      broadcastPresence();
    });

    ws.on("error", (err) => {
      console.error("WS error for client:", currentUsername, err);
    });
  });

  app.use(express.json());

  // API Route: Generate an emotionally warm, premium monthly or memory recap
  app.post("/api/gemini/recap", async (req, res) => {
    try {
      const { memories } = req.body;
      if (!memories || !Array.isArray(memories) || memories.length === 0) {
        return res.status(400).json({ error: "Please provide an array of memories." });
      }

      const ai = getAi();
      const promptText = `
        You are a warm, poetically eloquent relationship biographer. Here is a list of memories and moments shared by Anne and Hamza:
        ${JSON.stringify(memories)}

        Please write a gorgeous, cinematic, deeply heartfelt monthly recap of their relationship.
        It should feel like a premium, emotional Apple or Spotify year-in-review experience.
        Use rich, sensory metaphors. Talk about their deep connection, the cozy laughs, and how distance disappears when they are in their private universe.
        Do NOT write typical cheesy Hallmark greetings. Make it elegant, luxurious, and emotionally sophisticated.
        Return your response in clean markdown. Keep it under 250 words, structured into beautiful sections.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
      });

      res.json({ recap: response.text });
    } catch (error: any) {
      console.error("Gemini recap generation failed:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI recap." });
    }
  });

  // API Route: Generate an interactive, cozy couple conversation prompt
  app.get("/api/gemini/prompt", async (req, res) => {
    try {
      const ai = getAi();
      const promptText = `
        Generate a single unique, cozy, creative, and deep conversation question for a loving couple (Hamza & Anne) to discuss.
        It should focus on imagination, shared future dreams, childhood nostalgia, or emotional intimacy.
        Avoid cliche or basic questions. Aim for something whimsical or highly sensory, such as:
        "If our relationship were a cozy cabin in a rainy forest, what books would be on the nightstand, and what song would be playing on loop?"
        or
        "If we could teleport to a random cafe in Paris right now for exactly 10 minutes, what would we order and who would take the first bite of the pastry?"
        
        Return ONLY the question text. Do not include quotes or any greeting prefix. Keep it sweet, punchy, and inspiring.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
      });

      res.json({ prompt: response.text?.trim() });
    } catch (error: any) {
      console.error("Gemini conversation prompt generation failed:", error);
      res.status(500).json({ error: error.message || "Failed to generate conversation prompt." });
    }
  });

  // Handle Vite Asset Serving / Routing
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.on("upgrade", (request, socket, head) => {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit("connection", ws, request);
    });
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Our Universe Server booted successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});

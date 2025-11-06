import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";

const robloxUrlSchema = z.object({
  url: z.string().url(),
});

interface RobloxServer {
  id: string;
  maxPlayers: number;
  playing: number;
  playerTokens: string[];
  fps: number;
  ping: number;
}

interface RobloxServersResponse {
  data: RobloxServer[];
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Extract placeId from Roblox game URL
  function extractPlaceId(url: string): string | null {
    try {
      const patterns = [
        /games\/(\d+)\//,
        /placeId=(\d+)/,
        /\/(\d+)$/,
      ];

      for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) {
          return match[1];
        }
      }
      return null;
    } catch {
      return null;
    }
  }

  // Fetch servers from Roblox API
  async function fetchRobloxServers(placeId: string): Promise<RobloxServersResponse> {
    const response = await fetch(
      `https://games.roblox.com/v1/games/${placeId}/servers/Public?sortOrder=Desc&limit=100`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Roblox API error: ${response.status}`);
    }

    return await response.json();
  }

  app.post("/api/scan", async (req, res) => {
    try {
      const { url } = robloxUrlSchema.parse(req.body);
      
      const placeId = extractPlaceId(url);
      if (!placeId) {
        return res.status(400).json({ 
          error: "Invalid Roblox game URL. Please provide a valid game link." 
        });
      }

      const serversData = await fetchRobloxServers(placeId);
      
      const servers = serversData.data.map(server => ({
        serverId: server.id,
        placeId: placeId,
        playerCount: server.playing,
        maxPlayers: server.maxPlayers,
        fps: server.fps,
        ping: server.ping,
      }));

      res.json({ 
        success: true,
        placeId,
        serverCount: servers.length,
        servers 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request format" });
      }
      
      console.error("Error scanning Roblox game:", error);
      res.status(500).json({ 
        error: "Failed to fetch server data. The game might be private or unavailable." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

import { createAppContext } from "../factories/app.factory";
import { createRouter } from "./routes";

export function createServer() {
  const app = createAppContext();
  return {
    fetch: createRouter(app)
  };
}

if (import.meta.main) {
  const port = Number(Bun.env.PORT ?? 9001);
  const host = Bun.env.HOST ?? "0.0.0.0";
  const server = createServer();
  Bun.serve({ port, hostname: host, fetch: server.fetch });
  console.log(`What if backend listening on http://${host}:${port}`);
}

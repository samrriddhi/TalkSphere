import { existsSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { build } from "vite";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const env = "server/.env";
if (!existsSync(env))
  writeFileSync(
    env,
    "MONGO_URI=mongodb://127.0.0.1:27017/talksphere\nJWT_SECRET=" +
      randomBytes(48).toString("hex") +
      "\n",
    { flag: "wx", mode: 0o600 },
  );
process.loadEnvFile(env);
if (process.env.JWT_SECRET?.startsWith("replace-with-"))
  throw Error("Replace JWT_SECRET in server/.env before starting.");
Object.assign(process.env, {
  SERVE_CLIENT: "true",
  CLIENT_ORIGIN: "http://127.0.0.1:5173",
  PORT: "5173",
  VITE_API_URL: "/api",
});
await build();
for (const task of ["Lessons", "Quizzes"])
  execFileSync(process.execPath, ["server/seed/seed" + task + ".js"], {
    stdio: "inherit",
  });
console.log("Open http://127.0.0.1:5173 after MongoDB connects.");
await import("./server/server.js");

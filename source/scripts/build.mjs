import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(scriptDir, "..");
const distSsg = resolve(rootDir, "dist/ssg/build.cjs");
const trackedSsg = resolve(rootDir, "build/ssg/build.cjs");

function hasJava() {
  const res = spawnSync("java", ["-version"], { stdio: "ignore" });
  return !res.error && res.status === 0;
}

function run(cmd, args) {
  const res = spawnSync(cmd, args, { cwd: rootDir, stdio: "inherit" });
  if (res.error) throw res.error;
  if (res.status !== 0) process.exit(res.status ?? 1);
}

if (hasJava()) {
  console.log("[build] Java detected — compiling ClojureScript (:app :ssg)...");
  run("npx", ["shadow-cljs", "release", ":app", ":ssg"]);
  if (existsSync(distSsg)) {
    mkdirSync(dirname(trackedSsg), { recursive: true });
    copyFileSync(distSsg, trackedSsg);
  }
} else {
  console.log(
    "[build] Java not found — using precompiled SSG bundle (build/ssg/build.cjs)."
  );
}

const ssgEntry = existsSync(distSsg) ? distSsg : trackedSsg;
if (!existsSync(ssgEntry)) {
  console.error(`[build] Missing SSG bundle at ${ssgEntry}`);
  process.exit(1);
}

run("node", [ssgEntry]);

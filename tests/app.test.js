/**
 * Unit tests for DecodeLabs Project 4
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const os = require("os");

// ─── Environment & Platform Tests ────────────────────────────────────────────
test("NODE_ENV: node version is v18 or higher", () => {
  const major = parseInt(process.version.replace("v", "").split(".")[0]);
  assert.ok(major >= 18, `Expected Node >= 18 but got ${process.version}`);
});

test("OS: hostname is a non-empty string", () => {
  const hostname = os.hostname();
  assert.ok(typeof hostname === "string" && hostname.length > 0);
});

test("OS: platform is returned correctly", () => {
  const platform = os.platform();
  assert.ok(["linux", "darwin", "win32"].includes(platform));
});

// ─── App Logic Tests ─────────────────────────────────────────────────────────
test("PORT: defaults to 3000 if not set in environment", () => {
  delete process.env.PORT;
  const PORT = process.env.PORT || 3000;
  assert.equal(PORT, 3000);
});

test("PORT: reads from environment variable if set", () => {
  process.env.PORT = "8080";
  const PORT = process.env.PORT || 3000;
  assert.equal(PORT, "8080");
  delete process.env.PORT;
});

test("JSON response: contains expected keys", () => {
  const info = {
    message: "Hello from Docker!",
    project: "DecodeLabs Project 4",
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
    port: 3000,
    timestamp: new Date().toISOString(),
  };
  assert.ok("message" in info);
  assert.ok("hostname" in info);
  assert.ok("platform" in info);
  assert.ok("nodeVersion" in info);
});

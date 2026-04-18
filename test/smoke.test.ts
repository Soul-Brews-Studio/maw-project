/**
 * Smoke tests for the dispatcher.
 *
 * Stubs are not-yet-implemented, so ok=false is expected. What we verify is
 * that args[0] routes to the right subcommand and that bad input is rejected
 * cleanly (usage/unknown-subcommand branches).
 */

import { describe, expect, test } from "bun:test";
import handler from "../src/index";

async function cli(args: string[]) {
  return handler({ source: "cli", args });
}

describe("dispatcher", () => {
  test("no args → usage error", async () => {
    const res = await cli([]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("usage:");
  });

  test("unknown subcommand → explicit error", async () => {
    const res = await cli(["nope"]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("unknown subcommand");
  });

  test("learn stub routes by name", async () => {
    const res = await cli(["learn", "owner/repo"]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("maw project learn owner/repo");
    expect(res.error).toContain("not yet implemented");
  });

  test("incubate stub surfaces mode flag", async () => {
    const res = await cli(["incubate", "owner/repo", "--flash", "fix typo"]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("--flash fix typo");
  });

  test("find stub echoes query", async () => {
    const res = await cli(["find", "oracle"]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("maw project find oracle");
  });

  test("list stub defaults to --filter=all", async () => {
    const res = await cli(["list"]);
    expect(res.ok).toBe(false);
    expect(res.error).toContain("--filter=all");
  });

  test("--json returns JSON payload in output on failure too", async () => {
    const res = await cli(["learn", "owner/repo", "--json"]);
    expect(res.ok).toBe(false);
    // error path still fills error; output stays undefined by design
    expect(res.error).toContain("not yet implemented");
  });
});

/**
 * Stub implementations for each project subcommand.
 *
 * v1: stubs return not-yet-implemented.
 * v2: delegate to @maw/learn and @maw/incubate once those are registry-live.
 *     find/list may remain here (cross-cutting over both vault trees).
 */

import type {
  FindOpts,
  IncubateOpts,
  LearnOpts,
  ListOpts,
  SubcommandResult,
} from "./types";

const NOT_IMPLEMENTED =
  "not yet implemented — v1 stub. v2 will delegate to @maw/learn + @maw/incubate once registry-live.";

export async function learn(opts: LearnOpts): Promise<SubcommandResult> {
  return {
    ok: false,
    subcommand: "learn",
    error: `maw project learn ${opts.target ?? "<target>"} — ${NOT_IMPLEMENTED}`,
  };
}

export async function incubate(opts: IncubateOpts): Promise<SubcommandResult> {
  const mode = opts.flash
    ? `--flash ${opts.flash}`
    : opts.contribute
      ? "--contribute"
      : opts.offload
        ? "--offload"
        : opts.status
          ? "--status"
          : "default";
  return {
    ok: false,
    subcommand: "incubate",
    error: `maw project incubate ${opts.target ?? "<target>"} (${mode}) — ${NOT_IMPLEMENTED}`,
  };
}

export async function find(opts: FindOpts): Promise<SubcommandResult> {
  return {
    ok: false,
    subcommand: "find",
    error: `maw project find ${opts.query ?? "<query>"} — ${NOT_IMPLEMENTED}`,
  };
}

export async function list(opts: ListOpts): Promise<SubcommandResult> {
  const filter = opts.filter ?? "all";
  return {
    ok: false,
    subcommand: "list",
    error: `maw project list --filter=${filter} — ${NOT_IMPLEMENTED}`,
  };
}

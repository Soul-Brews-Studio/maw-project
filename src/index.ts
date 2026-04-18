/**
 * @maw/project — dispatcher handler.
 *
 * Parses args[0] as subcommand (learn | incubate | find | list) and delegates
 * to the matching stub in subcommands.ts. Flag parsing uses `arg` (Vercel) —
 * same pattern as 50-bud and @maw/incubate.
 */

import arg from "arg";
import type {
  FindOpts,
  IncubateOpts,
  InvokeContext,
  InvokeResult,
  LearnOpts,
  ListOpts,
  ProjectSubcommand,
  SubcommandResult,
} from "./types";
import * as subs from "./subcommands";

const SUBCOMMANDS: ProjectSubcommand[] = ["learn", "incubate", "find", "list"];

const FLAGS = {
  "--dry-run": Boolean,
  "--json": Boolean,
  "--org": String,
  "--flash": String,
  "--contribute": Boolean,
  "--offload": Boolean,
  "--status": Boolean,
  "--filter": String,
} as const;

function usage(): InvokeResult {
  return {
    ok: false,
    error:
      "usage: maw project <learn|incubate|find|list> [args...]\n" +
      "  learn <url-or-slug>       clone for study\n" +
      "  incubate <url-or-slug>    clone for dev (--flash|--contribute|--offload|--status)\n" +
      "  find <query>              search tracked projects\n" +
      "  list                      list all tracked projects",
  };
}

function isSubcommand(v: string): v is ProjectSubcommand {
  return (SUBCOMMANDS as string[]).includes(v);
}

function formatResult(r: SubcommandResult, json: boolean): InvokeResult {
  if (json) {
    return { ok: r.ok, output: JSON.stringify(r, null, 2), error: r.ok ? undefined : r.error };
  }
  return { ok: r.ok, output: r.ok ? r.message : undefined, error: r.ok ? undefined : r.error };
}

async function dispatch(sub: ProjectSubcommand, rest: string[]): Promise<InvokeResult> {
  const parsed = arg(FLAGS, { argv: rest, permissive: false });
  const positional = parsed._;
  const json = parsed["--json"] === true;
  const base = { dryRun: parsed["--dry-run"] === true, json };

  if (sub === "learn") {
    const opts: LearnOpts = { ...base, target: positional[0], org: parsed["--org"] };
    return formatResult(await subs.learn(opts), json);
  }
  if (sub === "incubate") {
    const opts: IncubateOpts = {
      ...base,
      target: positional[0],
      org: parsed["--org"],
      flash: parsed["--flash"],
      contribute: parsed["--contribute"] === true,
      offload: parsed["--offload"] === true,
      status: parsed["--status"] === true,
    };
    return formatResult(await subs.incubate(opts), json);
  }
  if (sub === "find") {
    const opts: FindOpts = { ...base, query: positional[0] };
    return formatResult(await subs.find(opts), json);
  }
  const filter = parsed["--filter"];
  const validFilter: ListOpts["filter"] =
    filter === "learn" || filter === "incubate" || filter === "all" ? filter : undefined;
  const opts: ListOpts = { ...base, filter: validFilter };
  return formatResult(await subs.list(opts), json);
}

export default async function handler(ctx: InvokeContext): Promise<InvokeResult> {
  const args = Array.isArray(ctx.args) ? (ctx.args as string[]) : [];
  if (args.length === 0) return usage();
  const [sub, ...rest] = args;
  if (!isSubcommand(sub)) {
    return {
      ok: false,
      error: `unknown subcommand: "${sub}" — expected one of: ${SUBCOMMANDS.join(", ")}`,
    };
  }
  try {
    return await dispatch(sub, rest);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `dispatch failed: ${msg}` };
  }
}

/**
 * Local type definitions for @maw/project.
 *
 * Mirrors the SDK types (maw-js/src/plugin/types) so this package compiles
 * standalone — same pattern as @maw/incubate and 50-bud.
 */

export interface InvokeContext {
  source: "cli" | "api" | "peer";
  args: string[] | Record<string, unknown>;
}

export interface InvokeResult {
  ok: boolean;
  output?: string;
  error?: string;
}

export type ProjectSubcommand = "learn" | "incubate" | "find" | "list";

export interface BaseOpts {
  dryRun?: boolean;
  json?: boolean;
}

export interface LearnOpts extends BaseOpts {
  target?: string;
  org?: string;
}

export interface IncubateOpts extends BaseOpts {
  target?: string;
  org?: string;
  flash?: string;
  contribute?: boolean;
  offload?: boolean;
  status?: boolean;
}

export interface FindOpts extends BaseOpts {
  query?: string;
}

export interface ListOpts extends BaseOpts {
  filter?: "learn" | "incubate" | "all";
}

export type SubcommandOpts = LearnOpts | IncubateOpts | FindOpts | ListOpts;

export interface SubcommandResult {
  ok: boolean;
  subcommand: ProjectSubcommand;
  message?: string;
  error?: string;
  data?: unknown;
}

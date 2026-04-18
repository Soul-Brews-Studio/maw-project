# @maw/project

> Orchestrator plugin combining `learn` + `incubate` workflows. Migrated from the Oracle `/project` skill.

`maw project` is a thin dispatcher over the two sibling plugins (`@maw/learn` and `@maw/incubate`) plus cross-cutting helpers (`find`, `list`). It follows the skill's **golden rule**:

> **ghq owns the clone → ψ/ owns the symlink.** Never copy. Always symlink. One source of truth.

## Subcommands

```bash
maw project learn <url-or-slug>              # clone for study (read-only reference)
maw project incubate <url-or-slug>           # clone for active dev
maw project incubate <url> --flash "<desc>"  # issue → branch → PR → offload + purge
maw project incubate <url> --contribute      # multi-feature; offload when done
maw project incubate <url> --offload         # remove symlink, keep ghq clone
maw project incubate <url> --status          # show current incubate state
maw project find <query>                     # search ghq + vault symlinks
maw project list [--filter learn|incubate]   # list tracked projects
```

## Install

```bash
maw plugin install https://github.com/Soul-Brews-Studio/maw-project
```

## Depends on sibling plugins

v1 ships as stubs. v2 delegates to:

- **[@maw/learn](https://github.com/Soul-Brews-Studio/maw-learn)** — read-only clones into `ψ/learn/owner/repo`
- **[@maw/incubate](https://github.com/Soul-Brews-Studio/maw-incubate)** — dev clones into `ψ/incubate/owner/repo` with workflow modes

Those are listed as **optional peerDependencies** — `@maw/project` will load and call them when the host has them installed. `find` and `list` cross both vault trees and stay in this plugin.

## Directory layout produced

```
ψ/
├── learn/owner/repo     → ~/Code/github.com/owner/repo  (symlink)
└── incubate/owner/repo  → ~/Code/github.com/owner/repo  (symlink)

~/Code/                  ← ghq root (source of truth)
└── github.com/owner/repo/   (actual clone)
```

## Status

**v0.1.0 — scaffolded stubs.** Dispatcher is wired, all 4 subcommands return `not yet implemented`. See [#520](https://github.com/Soul-Brews-Studio/maw-js/issues/520) for the migration tracking.

## License

[BUSL-1.1](./LICENSE)

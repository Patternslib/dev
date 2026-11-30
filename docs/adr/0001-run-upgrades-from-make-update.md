# Run upgrades from `make update` instead of a postinstall script

Status: Accepted (2026-11-30)

## Context

`@patternslib/dev` provides `make upgrade`, which brings a consuming project up to date with the current dev package.
Examples are creating `eslint.config.js`, removing the `build:stats` script from `package.json` and adding `stats.json` and `stats.html` to `.gitignore`.
Each upgrade step commits its change.

Until now, a `postinstall` script in `@patternslib/dev`'s `package.json` ran `cd $INIT_CWD && make upgrade || true` whenever the package was installed.
After the 4.5.1 release, the upgrades ran in only one of several add-ons updated with `make update`.
We found two causes:

1. **pnpm's side-effects cache.**
   pnpm caches the result of a dependency's build scripts in the store.
   When another project installs the same package version, pnpm restores the cached result and does not run the scripts again.
   The `postinstall` changes nothing inside the package, so restoring the cache counts as done.
   As a result, `make upgrade` ran only once per machine and dev version, in whichever project installed it first.
   The pnpm store had such a cache entry for every dev version installed.

2. **`pnpm update` writes `package.json` after running install scripts.**
   In the one add-on where the upgrade did run, `upgrade-remove-build-stats` removed the `build:stats` script and committed.
   `pnpm update --latest` then wrote its in-memory copy of `package.json`, which still had the script, so the following "Update dependencies" commit added it back.

Also, a `postinstall` that commits also runs in CI or any other place where dependencies are installed, and we don't want automatic commits there.

## Decision

Drop the `postinstall` script.
The `update` target of the shared Makefile runs `$(MAKE) upgrade` as its last step, after the pnpm, `package.json` and `pnpm-lock.yaml` commits.

The upgrade runs in a sub-make so that it reads the newly installed `node_modules/@patternslib/dev/Makefile`.
The make running `update` has already parsed the old one.

Developers who update `@patternslib/dev` in another way run `make upgrade` by hand.

## Consequences

- Upgrades run every time `make update` runs, regardless of the pnpm store cache.
- Upgrades run after pnpm has finished writing `package.json`, so their changes are not overwritten.
- Installing dependencies, including in CI, never creates commits.
- A plain `pnpm install` or `pnpm update` no longer upgrades the project. Developers need to use `make update` or run `make upgrade`.
- Upgrade steps must stay idempotent, because `make update` runs all of them every time.
- Consuming projects still allow builds for `@patternslib/dev` in `pnpm-workspace.yaml` (`allowBuilds`). That entry is no longer needed, but it does no harm.

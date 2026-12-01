# Changelog

## [4.7.2](https://github.com/Patternslib/dev/compare/4.7.1...4.7.2) (2026-12-01)

### Bug Fixes

- **Makefile:** Don't evaluate WEBPACK_CLI for every recipe command. ([edd9aed](https://github.com/Patternslib/dev/commit/edd9aed691da695961fd5e67eef5d5bf25f38d95))

    All variables are exported to the recipes' environment. GNU Make 4.4
    therefore expanded the recursive WEBPACK_CLI variable and its
    $(shell ...) for every recipe command. After `make clean` removed
    node_modules, e.g. during `make release`, webpack-cli could not be
    resolved and a stack trace was printed. The value was not used there.

    Unexport WEBPACK_CLI and OPEN, so that they are only expanded where
    they are used.

- **webpack:** Select the matching chunk when clicking a sunburst segment. ([2912860](https://github.com/Patternslib/dev/commit/29128606f67346079d17dd36a2ff913d8aebab38))

    The chunk dropdown is a controlled React select. Hiding options did not
    update the visualizer's state, so the chart stayed the same. Now a
    matching chunk is selected through a dispatched change event and the
    chart is redrawn. "Clear chunk filter" also selects "All Chunks" again.
    The filter is kept while switching between the matching chunks.

    Ref: ADR 0004

- **webpack:** Show asset and chunk sizes in the sunburst chart. ([5f38327](https://github.com/Patternslib/dev/commit/5f383276d0532431fd27cc1d1c6c69f031c73711))

    Keep the asset and chunk sizes in the reduced stats. The visualizer
    uses them for the "actual" and "raw" sizes, which were shown as NaN.

### Maintenance

- **Makefile:** Only report the husky removal if something was removed. ([5dee997](https://github.com/Patternslib/dev/commit/5dee9977c33ec8bc7fab0edb2f7c7f4053d1b177))

    The upgrade-remove-husky target always printed "Upgraded husky
    configuration". Now it reports "Removed husky configuration in favor of
    git commit hooks." only if the .husky directory was removed. The
    core.hooksPath setting is still always unset, silently.

## [4.7.1](https://github.com/Patternslib/dev/compare/4.7.0...4.7.1) (2026-12-01)

### Bug Fixes

- **Makefile:** Some upgrade commands had an error with missing continuation lines. ([551ed52](https://github.com/Patternslib/dev/commit/551ed52c46d6d62d9c6c2f859f5a5201e26d3e47))

## [4.7.0](https://github.com/Patternslib/dev/compare/4.6.1...4.7.0) (2026-12-01)

### Features

- **Makefile:** Add audit target to check the dependencies for security vulnerabilities. ([8b8ec3f](https://github.com/Patternslib/dev/commit/8b8ec3fe7e3864fa09c98c96a17ac0ed28056be9))
- **webpack:** Link sunburst segments to matching assets. ([8155249](https://github.com/Patternslib/dev/commit/81552491d10f5b84942212054d22fba75bbe6160))

    Let users select a module or directory in the bundle report and jump to an asset that contains it. Rebuild the report when either sunburst script changes.

    Ref: ADR 0003

### Bug Fixes

- **Makefile:** Omit per-chunk module lists from analysis stats. ([6c08593](https://github.com/Patternslib/dev/commit/6c08593b5271dc2f8824a731de5d7b52d4dd010f))

    Apply the webpack-cli flag only when generating stats.json. Keep top-level module reasons for whybundled and preserve stats settings for regular builds.

- **webpack:** Restore sunburst asset breakdown for compact stats. ([366137b](https://github.com/Patternslib/dev/commit/366137b437402a75b61497b886936ccf356e1e97))

    Reconstruct missing per-chunk module lists from top-level module membership before flattening concatenated modules.

- **webpack:** Reuse the sunburst chunk dropdown. ([4552e9e](https://github.com/Patternslib/dev/commit/4552e9e862a9b771b7e73195e2cd407074d6f1df))

    Filter the existing chunk options when a segment is activated. Restore the full list when users select a chunk or clear the filter.

    Ref: ADR 0003

### Maintenance

- Be quiter when running tests and supress console messages. ([a013e37](https://github.com/Patternslib/dev/commit/a013e37d1e1835b1977a3597d3af7624a4affb5e))
- **Makefile:** Be quiter when running Makefile targets. ([a58ccf5](https://github.com/Patternslib/dev/commit/a58ccf5acf96f5a73303114623e508973d0bff73))

## [4.6.1](https://github.com/Patternslib/dev/compare/4.6.0...4.6.1) (2026-11-30)

### Bug Fixes

- **jest:** Let the matchMedia mock emulate a desktop device. ([12e094e](https://github.com/Patternslib/dev/commit/12e094e49ebf0f2d3bf9ced0a6af6f4334cde882))

    The mock returned matches: false for every query. TinyMCE 8.11 detects
    touch devices with !matchMedia("(any-pointer:fine)") and therefore
    treated jsDOM as a touch device, disabling the editor resize handle.

    Fine pointer and hover queries now match, all other queries still don't.

    Ref: ADR 0002

- **release-it:** Filter attribution trailers from changelogs. ([0d347c8](https://github.com/Patternslib/dev/commit/0d347c87e39d4d20e01a494fd20044b2283ad6fe))

    Omit Assisted-by, Assisted by and Co-authored-by lines (case-insensitive)
    from rendered commit bodies and footers. Add tests for the changelog commit
    partial.

### Maintenance

- **docs:** Add ADR 0002 about the matchMedia mock emulating a desktop device. ([f9d063a](https://github.com/Patternslib/dev/commit/f9d063a1c46a878367f3294e1519d641be307fc9))

    Ref: ADR 0002

## [4.6.0](https://github.com/Patternslib/dev/compare/4.5.1...4.6.0) (2026-11-30)

### Features

- **Makefile:** Run make upgrade from make update and drop the postinstall script. ([90211cc](https://github.com/Patternslib/dev/commit/90211ccf5ebe1a4c51566572dac0b62ffd6b07aa))

    The postinstall script did not run reliably: pnpm's side-effects cache
    skips it when a dev version is already built in the store, and pnpm
    update overwrote package.json changes from the upgrade steps afterwards.
    It would also create commits in CI.

    make update now runs make upgrade in a sub-make as its last step, which
    reads the newly installed Makefile.

    Ref: ADR 0001

### Maintenance

- **docs:** Add ADR 0001 about running upgrades from make update. ([7931180](https://github.com/Patternslib/dev/commit/7931180ac80e4195647b9aa0e82f776ba7943520))

    Ref: ADR 0001

- **docs:** Start with ADR records. ([c7add1e](https://github.com/Patternslib/dev/commit/c7add1e6e6923ed436b6d2853e5b00b4a49996b4))

## [4.5.1](https://github.com/Patternslib/dev/compare/4.5.0...4.5.1) (2026-11-30)

### Features

- **Makefile:** Upgrade targets to remove build:stats and ignore stats files. ([a5f63f8](https://github.com/Patternslib/dev/commit/a5f63f8766b4cebaf82a6b27ce592a73627d22f2))

    Add upgrade-remove-build-stats, which removes the obsolete build:stats
    script from package.json in favor of make stats.json, and
    upgrade-gitignore-stats, which adds stats.json and stats.html to
    .gitignore. Both commit their change and skip files with uncommitted
    changes, so that unrelated work is never committed.

### Bug Fixes

- **Makefile:** Fall back to webpack-cli config discovery for bundle analysis. ([fd4918d](https://github.com/Patternslib/dev/commit/fd4918de0dbce20be20aa1f8fc4a7b50ec9793f0))

### Maintenance

- **docs:** Update README with recent changes. ([92ad74b](https://github.com/Patternslib/dev/commit/92ad74ba9ad7192b14342b29a9c8d64c1ad8509e))
- **Makefile:** Add a guard to stats.json to not analyze dev directly. ([c3a451d](https://github.com/Patternslib/dev/commit/c3a451d20f481113b5266134c70468c9d38a8b61))

    @patternslib/dev has no build script, so it cannot be analyzed directly.
    Print a informational message if the stats.json targed is called from
    within @patternslib/dev.

## [4.5.0](https://github.com/Patternslib/dev/compare/4.4.0...4.5.0) (2026-11-30)

### Features

- **Makefile:** Add analyze-bundle-sunburst. ([920a460](https://github.com/Patternslib/dev/commit/920a460895fa7192a7b54d6f74025caca83cfa9b))

    The dependency tree is displayed in a sunburst map, which gives a good
    overview of which packages add the biggest weight.

- **Makefile:** Add new target name aliases. ([151324b](https://github.com/Patternslib/dev/commit/151324bca0ff1aa6a480214c6c51bfd49ed89f9d))

    - start (alias for: serve)
    - build (alias for: bundle)
    - test (alias for: check)
    - lint (alias for: eslint)
    - format (alias for: prettier)

- **Makefile:** Add watch target - needs to be implemented in package.json. ([366cf3a](https://github.com/Patternslib/dev/commit/366cf3af46cb15e6fbde1ce3cfca7341505f3d2a))
- **Makefile:** New targets for bundle analyzing. ([5c57519](https://github.com/Patternslib/dev/commit/5c57519ae6ec09374aab2326c486d69afe821f9c))

    This package's dependencies on whybundled and webpack-bundle-analyzer
    have been removed. Instead, there are two new makefile targets:

    - analyze-bundle-dependencies (whybundled)
    - analyze-bundle-treemap (webpack-bundle-analyzer)

### Bug Fixes

- **Babel:** Use imports relative to @patternslib/dev. ([e591850](https://github.com/Patternslib/dev/commit/e591850a7205934c5a90a367d6292b8044ec98b3))

    Depending packages might not have all dependencies installed.

- **Makefile:** Fix missing version in release bundle name when not logged in to npm. ([b90dc10](https://github.com/Patternslib/dev/commit/b90dc102adde0e3c35dbe97f781e34c4aae4a0de))

    `release-it --release-version` runs in CI mode, where the npm plugin
    cannot do the interactive login. When not logged in to npm it failed
    silently, leaving PACKAGE_VERSION empty. The GitHub release asset was
    then looked up as `<name>-bundle-.zip` and not uploaded.

    Skip the npm checks when determining the version - they are still run
    in the actual release run. Also abort if the version cannot be
    determined.

- **Makefile:** Open sunburst stats.html directly in browser. ([fe885bf](https://github.com/Patternslib/dev/commit/fe885bfdf85b18e845f45ef67ba4e20f509dd540))
- **webpack:** Fix test for loaders configured with resolved paths. ([5cf5071](https://github.com/Patternslib/dev/commit/5cf5071bfe5953004c1acd919149c196db62b1d1))

    The webpack and Babel configs now name their loaders and presets by the
    resolved path from @patternslib/dev instead of a bare package name.
    Webpack and Babel look up bare names from the consuming project, so a
    build only worked if the project happened to have them, e.g. through
    shamefully-hoist.
    Resolved paths also work when @patternslib/dev is linked or not hoisted.

    The test compared the loader by name, so it no longer removed the
    style-loader. It now compares against the resolved path, and the
    resolveLoader workaround is no longer needed.

- **webpack:** Use imports relative to @patternslib/dev. ([b8032f1](https://github.com/Patternslib/dev/commit/b8032f1f108c30be1bdaadb5fba75ae2e3ab727f))

    Depending packages might not have all dependencies installed.

### Maintenance

- **Makefile:** Restructure and move all user-targeted targets on top. ([51cd1c2](https://github.com/Patternslib/dev/commit/51cd1c223b2020aee720d3fcfaed93f611977689))
- Update dependencies. ([8959b4f](https://github.com/Patternslib/dev/commit/8959b4ff9eeb7358b7d5571e7c65695d47701f85))
- Update pnpm. ([fda4f62](https://github.com/Patternslib/dev/commit/fda4f62a0f30cdc2c2991b5179bf6bc22cdd5c4d))

## [4.4.0](https://github.com/Patternslib/dev/compare/4.3.0...4.4.0) (2026-11-05)

### Features

- Add "update" Makefile target. ([846adbe](https://github.com/Patternslib/dev/commit/846adbe65593309cd8031a5f60f6ec3f4e139418))

    `make update` will update pnpm version and project dependencies
    individually and create 3 separate commits.

- Use the dependencies-update branch for make update. ([6f9523d](https://github.com/Patternslib/dev/commit/6f9523dfbd527773a4996e434fd6059daf6ce743))

### Maintenance

- Update dependencies. ([1e805ee](https://github.com/Patternslib/dev/commit/1e805ee1486fb802c6f38afc7ef98c95f16ab5a3))
- Update dependencies. ([5a2e7c8](https://github.com/Patternslib/dev/commit/5a2e7c85e1ce628d2cb575b00acdec64f8677a82))
- Update pnpm. ([50a976b](https://github.com/Patternslib/dev/commit/50a976b082ae5978b28d9f94135084f68eb1f47c))

## [4.3.0](https://github.com/Patternslib/dev/compare/4.2.1...4.3.0) (2026-09-22)

### Features

- Switch from yarn to pnpm. ([49e1ae8](https://github.com/Patternslib/dev/commit/49e1ae8979a8bdba71fbd12670b906567293aeae))

    Note: This is not considered a breaking change. Depending packages
    should not even break their development workflows.

### Maintenance

- Update minimum node version. ([e7cedaf](https://github.com/Patternslib/dev/commit/e7cedaf3f392b01ac8a5cb1c86ed97c8187617a4))
- Upgrade dependencies. ([413752c](https://github.com/Patternslib/dev/commit/413752cf033690da7b522ba12e127cc002815ac2))

## [4.2.1](https://github.com/Patternslib/dev/compare/4.2.0...4.2.1) (2026-09-18)

### Bug Fixes

- Correct SVG file references. ([987adc3](https://github.com/Patternslib/dev/commit/987adc305acd8b59b2870e3aa3034391274b0d0e))

    SVG files which are referenced in CSS/JS URL directives are now emitted
    as separate files which can be imported via the URL directive. Raw SVG
    imports in JavaScript files are still included as source.

    This fixes an issue where SVG references in CSS files were broken.

### Maintenance

- Upgrade dependencies. ([ae2ba0f](https://github.com/Patternslib/dev/commit/ae2ba0f973042e16546becc4c0131226541e6d5b))

## [4.2.0](https://github.com/Patternslib/dev/compare/4.1.0...4.2.0) (2026-09-17)

### Features

- Format the changelog after generation. ([8477b72](https://github.com/Patternslib/dev/commit/8477b721dfd7db18aeeefe9e9c5ce2620bbeed89))

    Use prettier to format the changelog after changelog generation.

    Co-authored-by: Codex <noreply@openai.com>

- Optimize the source map options. ([d60d03f](https://github.com/Patternslib/dev/commit/d60d03f5432d2cef8926538eaf65bf431c210ab4))

    Change the source map options for production and development builds for
    a better compromise on bundle size, build speed and debugability.

- Upgrade to babel version 8, only targeting ES6+ browsers. ([228bf05](https://github.com/Patternslib/dev/commit/228bf057eb1f97d05ca85e2b22cadaf891abedd0))

    ES6 browsers are a baseline since 2017, so this change can be considered
    safe and now a breaking change.

### Maintenance

- Allow releases from alpha/_and beta/_ branches, alongside to master, main and *.x. ([73c49fa](https://github.com/Patternslib/dev/commit/73c49fa2cb7d797626411da76f3b702f8e03a960))
- Migrate handlebars changelog template to JavaScript render functions. ([a1685f9](https://github.com/Patternslib/dev/commit/a1685f9d84e7e36c6d2c1cc6426b454228ddf15d))

    Co-authored-by: Codex <noreply@openai.com>

- Update dependencies. ([c9e6d18](https://github.com/Patternslib/dev/commit/c9e6d181fb33fb165fd1dae3cec75ef6e65a3ec6))
- Update GitHub workflow environment. ([3261bd3](https://github.com/Patternslib/dev/commit/3261bd3f8d3b0b8f5f0f4dc2138f174d26d86b8a))
- Upgrade commitlint and release-it to v21. ([cdea75f](https://github.com/Patternslib/dev/commit/cdea75f9859641046dcc45832c650630012b6df3))

## [4.1.0](https://github.com/Patternslib/dev/compare/4.1.0-alpha.0...4.1.0) (2026-09-16)

## [4.1.0-alpha.0](https://github.com/Patternslib/dev/compare/4.0.2...4.1.0-alpha.0) (2026-09-11)

### Features

- **module federation:** resolve a promise once all remote bundles are initialized ([e2f0f22](https://github.com/Patternslib/dev/commit/e2f0f22d6433960ddd297fd15e53f752a30a9486))

    The document-ready handler started the initialization of all Module
    Federation remote bundles but did not wait for them: the
    `patternslib__mf--loaded` event fired before any remote had actually
    loaded and run its main module. Consumers had no way to know when the
    remotes' patterns and components were registered.

The helper now initializes all remotes in parallel, waits for all of
them to settle (a failing remote is logged and does not block the
others), and only then dispatches the event. The new promise
`window.__patternslib_mf_initialized` is created at module load time,
so it can be awaited by code running before or after document ready —
the Patternslib registry uses it to defer the initial DOM scan.

A remote's main module usually only does `import("./bundle")` — the
async boundary needed to consume shared modules — and the registrations
happen in that chunk. If the main module exports that promise as its
default export (`export default import("./bundle")`), the helper
waits for it as well. Remotes without the export keep working as
before.

### Bug Fixes

- Cleanup changelog entries. ([c311b84](https://github.com/Patternslib/dev/commit/c311b84d22c3c10721525d3c56423d7a200d4450))

## [4.0.2](https://github.com/Patternslib/dev/compare/4.0.1...4.0.2) (2026-09-05)

### Bug Fixes

- Fix repeated changelog entries. ([1a1095d](https://github.com/Patternslib/dev/commit/1a1095d500fbc9a9148142d7a1181b1479743a8d))

    When releasing the changelog file got messed up by repeating already
    included changelog entries. That was due to a setting, which should have
    combined all pre-release changes into a final release.

This was given up in favor of a clean changelog entry list. The final
release will not combine all pre-release changes. This is what most
projects do anyways, so this change is fine, IMO.

## [4.0.1](https://github.com/Patternslib/dev/compare/4.0.0...4.0.1) (2026-09-05)

### Bug Fixes

- Fix problems with recent releases. ([ece3ae5](https://github.com/Patternslib/dev/commit/ece3ae5342157097f35b9bba0829c685661b5456))

    The following problems are now fixed:

- Whole history included in new changelog entries.
- No dist/ published due to silent failures.
- No GitHub release page updates.
- No GutHub bundle zip upload.

### Maintenance

- **release-it:** Allow to release from version-branches (e.g. 2.0.x or 2.x). ([c4cd074](https://github.com/Patternslib/dev/commit/c4cd074b6e2b689fec3e28b0c0855b7503c7a06f))

## [4.0.0](https://github.com/Patternslib/dev/compare/3.9.0-alpha.1...4.0.0) (2026-04-23)

### Features

- Makefile: Release npm and github in one go, avoiding many of the quirks like double builds and double changelog generation. ([8f01836](https://github.com/Patternslib/dev/commit/8f018368819be86bc9c4e703f7d9574a16fc3322))

- Makefile: Update browserslist database before bundling. ([8e3da59](https://github.com/Patternslib/dev/commit/8e3da5993cc657bf8aee3fef40fcc414f0ed3cff))

    Makefiles extending from this Makefile need to switch to a double-colon
    target (`bundle-pre::`), so that the base target is also run.

### Bug Fixes

- Makefile‌: checkout changes before running release-it which would break if it is modified. ([db0e89e](https://github.com/Patternslib/dev/commit/db0e89ec0fb918cd64accdd2c285e09202936396))

- Remove version pin for conventional-changelog-conventionalcommits. This is finally fixed upstream in conventional-changelog/commitlint. ([333c802](https://github.com/Patternslib/dev/commit/333c802d9913e18fe8673b2263a24776bba9bc34))

### Maintenance

- Add missing @eslint/js dependency. ([02eb557](https://github.com/Patternslib/dev/commit/02eb5573591d13f114f7fce0b9e81b8ad07fd986))

- eslint latest ECMA script and drop @babel/eslint-parser. ([efdc5f1](https://github.com/Patternslib/dev/commit/efdc5f145b1a3bb32c4c2469e8aeeec8b0d29e44))

    The current @babel/eslint-parser version 7 is not compatible with
    eslint 10. Also eslint supports with the latest ECMA script version
    configuration recent enough JavaScript, so that we can drop the
    dependency on @babel/eslint-parser.

- Upgrade dependencies. ([4ae9820](https://github.com/Patternslib/dev/commit/4ae98209d0ff5a2e3db882996c4b462cb94ca6a6))

    NOTE: you might need to update your tests for Jest 30.3.0 support.
    E.g. expect.toThrowError has changed to expect.toThrow.
    See: https://jestjs.io/docs/upgrading-to-jest30

## [3.9.0-alpha.1](https://github.com/Patternslib/dev/compare/3.9.0-alpha.0...3.9.0-alpha.1) (2025-12-17)

### Bug Fixes

- Fix GLOB for JS in .editorconfig config. ([f1de9ba](https://github.com/Patternslib/dev/commit/f1de9baf27740f6f694cdc6940faaadeea0dad3f))

### Maintenance

- Pin conventional-changelog-conventionalcommits. ([369e6a6](https://github.com/Patternslib/dev/commit/369e6a6e8b309d6c07c69173a06f9900ba65256b))

    This should solve the conventional changelog upgrade problem related to:
    https://github.com/release-it/conventional-changelog/issues/110.

- Upgrade commitlint and conventional-changelog. ([987206d](https://github.com/Patternslib/dev/commit/987206d0305739e309108a421d87e7d401cfd4e6))

- Upgrade dependencies. ([666d225](https://github.com/Patternslib/dev/commit/666d225c1c8a601fe39fceb65cb739460e4fc449))

## [3.9.0-alpha.0](https://github.com/patternslib/dev/compare/3.8.1...3.9.0-alpha.0) (2025-09-20)

### Features

- Add prettier Makefile target to format files. ([c84e312](https://github.com/patternslib/dev/commit/c84e31255f914982c45e0025625951556df27f9e))

### Maintenance

- Install caniuse-lite and maintain it at it's latest version. ([43ebf53](https://github.com/patternslib/dev/commit/43ebf535b1b1fc6cd43bd38ad3080f3a1ce6ef7b))

    Explicitly install caniuse-lite, which is used by browserslist, webpack,
    babel etc.
    This allows us to maintain it ourselves at the latest version and prevent build
    messages to update the browserslist database.

- Update the compatible node version to the current LTS version. ([9bdc66e](https://github.com/patternslib/dev/commit/9bdc66e9b04d44c6fbb68c6ae3ab1a3165f235f6))

- Upgrade dependencies. ([137063d](https://github.com/patternslib/dev/commit/137063d0c697c500847b315dfc89ef5799ad791d))

## [3.8.1](https://github.com/patternslib/dev/compare/3.8.0...3.8.1) (2025-05-08)

### Maintenance

- Downgrade @release-it/conventional-changelog to < 9 again. ([f02e92b](https://github.com/patternslib/dev/commit/f02e92bfe414f60a213f6cc2dac4c660f2686c56))

    The resolutions are not passed to client packages, so we still end up
    installing conventtional-changelog-conventionalcommits 7 and 8, where we
    need only 8. Staying on @release-it/conventional-changelog version 8
    until this is fixed upstream.

See: https://github.com/release-it/conventional-changelog/issues/110.

## [3.8.0](https://github.com/patternslib/dev/compare/3.7.4...3.8.0) (2025-05-08)

### Features

- Add new changelog category "tech" for technical changes which are not user-visible features. ([a3785df](https://github.com/patternslib/dev/commit/a3785df8e992e61bf7fbe5214d066b6cec03e069))

### Maintenance

- Upgrade dependencies. ([96b7bcd](https://github.com/patternslib/dev/commit/96b7bcd2f83214ac83faf041afbcb7331d9b6f7b))

## [3.7.4](https://github.com/patternslib/dev/compare/3.7.3...3.7.4) (2025-05-06)

### Bug Fixes

- Pin conventional-changelog-conventionalcommits to ^8.0.0 for support of @release-it/conventional-changelog > 9. ([428f974](https://github.com/patternslib/dev/commit/428f9744dc9f0f16d0298024f40f9b0ab295aef4))

    See: https://github.com/release-it/conventional-changelog/issues/110.

### Maintenance

- Upgrade dependencies. ([12e7f38](https://github.com/patternslib/dev/commit/12e7f388d28fd07f4cc49401ab6eb3edce177f8f))

## [3.7.3](https://github.com/patternslib/dev/compare/3.7.2...3.7.3) (2025-04-04)

### Maintenance

- Upgrade dependencies. ([2a61f15](https://github.com/patternslib/dev/commit/2a61f1507eb082ab4839d093642709ad41745c58))

- Upgrade dependencies. ([c6fca14](https://github.com/patternslib/dev/commit/c6fca142f6f55efe1633e9eba361f4fb7f17f7f3))

## [3.7.2](https://github.com/patternslib/dev/compare/3.7.1...3.7.2) (2025-02-14)

### Bug Fixes

- Fix postinstall when no make upgrade is available. ([616be80](https://github.com/patternslib/dev/commit/616be8076c60fa2e4753d2d0f0fab66de94caecb))

## [3.7.1](https://github.com/patternslib/dev/compare/3.7.0...3.7.1) (2025-02-14)

### Maintenance

- Downgrade conventional-changelog to not break our Changelog templates. ([18aa235](https://github.com/patternslib/dev/commit/18aa235ff66d732014ce8ba2423c52d859d794d3))

## 3.7.0 (2025-02-13)

- Fix Changelog. ([](https://github.com/patternslib/dev/commit/7202edf))

- Release new version. ([](https://github.com/patternslib/dev/commit/b837a68))

- yarn install. ([](https://github.com/patternslib/dev/commit/0225956))

- yarn install. ([](https://github.com/patternslib/dev/commit/dfe8b0a))

- Add postinstall script to upgrade dev. ([](https://github.com/patternslib/dev/commit/16b900d))

    Note: the "make upgrade" target is run in the directory where npm
    install is invoked. If you install "@patternslib/dev" as a dependency in
    "@pattersnlib/patternslib", the Patternslib project is upgraded.

- Add upgrade to remove husky. ([](https://github.com/patternslib/dev/commit/6e3629c))

- Directly use git's commit hooks and remove dependency on husky. ([](https://github.com/patternslib/dev/commit/ae05dd3))

- Makefile: Define targets as phony, if they are. ([](https://github.com/patternslib/dev/commit/d4c63b7))

- Makefile: Let the install target depend on yarn.lock file to allow reinstalls when yarn.lock changes. ([](https://github.com/patternslib/dev/commit/9de2d28))

- Upgrade dependencies. ([](https://github.com/patternslib/dev/commit/74027e8))

- Upgrade to eslint v9. ([](https://github.com/patternslib/dev/commit/1279e70))

## [3.6.1](https://github.com/patternslib/dev/compare/3.6.0...3.6.1) (2024-08-14)

### Bug Fixes

- Webpack style loader. ([ecec3cf](https://github.com/patternslib/dev/commit/ecec3cf5654050c8ec96a924fcaa8bad618d526c))

    Webpack style loader's insert option needs a different way to reference functions.
    Also deprecate webpack-helpers module.

## [3.6.0](https://github.com/patternslib/dev/compare/3.5.3...3.6.0) (2024-08-14)

### Features

- Add husky commitlint also to this package. ([1bdcf63](https://github.com/patternslib/dev/commit/1bdcf636324a0a05946754af84faa78c4c7f71f4))

- Add WebP as asset/resource along to the other formats for the Webpack loader. ([58f369c](https://github.com/patternslib/dev/commit/58f369c256eadd3f631f0ea79ed509a93fdfd3d1))

### Bug Fixes

- Do not upgrade husky and keep at pre 9.x. ([fe89852](https://github.com/patternslib/dev/commit/fe8985223c11cc4258e44e475aeebaa1926ed327))

    Husky has some breaking changes which we should only upgrade with the next major release of @patternslib/dev.

- Require minimum node v18.18. ([807147a](https://github.com/patternslib/dev/commit/807147a98527520b7455061629a04ebac6941740))

    This is Webpack's minimum required version.
    Note: As time of this commit, versions below 18 are unmaintained.

### Maintenance

- Remove plugin-transform-optional-chaining from babel. ([9facee8](https://github.com/patternslib/dev/commit/9facee8b35a9f09c24c6e466228503d0a257445b))

    The optional chaining feature is already included in preset-env ES2020.

- Upgrade dependencies. ([c3d64fd](https://github.com/patternslib/dev/commit/c3d64fdd0c543e199e04088fc661c7bd9315bbe3))

    Upgrade all except eslint, which needs to migrate from `.eslintrc.js` to
    `eslint.config.js`. This will be done in an upcoming major release.

- Upgrade GitHub Actions node version. ([4c96faa](https://github.com/patternslib/dev/commit/4c96faa2e34b4fdf50d2d38b6a230704f7d9c7ed))

- Upgrade GitHub Actions. ([f687bee](https://github.com/patternslib/dev/commit/f687bee3dcd94b50b14fd5df3370aa9ecf245943))

## [3.5.3](https://github.com/patternslib/dev/compare/3.5.2...3.5.3) (2023-11-22)

### Maintenance

- Upgrade dependencies. ([8c20da1](https://github.com/patternslib/dev/commit/8c20da1249a793c6deac64f4cddcb46932e8efa4))

## [3.5.2](https://github.com/patternslib/dev/compare/3.5.1...3.5.2) (2023-10-16)

### Maintenance

- Upgrade dependencies. ([e5fb5b8](https://github.com/patternslib/dev/commit/e5fb5b8bb004eb5990d6326fe93d8ed02cbbf362))

## [3.5.1](https://github.com/patternslib/dev/compare/3.5.0...3.5.1) (2023-09-23)

### Maintenance

- Upgrade dependencies. ([b1ffc64](https://github.com/patternslib/dev/commit/b1ffc6453551b7312e4643f4f6aa679286baa379))

## [3.5.0](https://github.com/patternslib/dev/compare/3.4.1...3.5.0) (2023-08-30)

### Features

- **Tests:** Add helper for conditional test skipping and node version parsing. ([611b77b](https://github.com/patternslib/dev/commit/611b77b2b4469226ebcf942e5b68851e7927c630))

### Maintenance

- Upgrade dependencies. ([1e146a9](https://github.com/patternslib/dev/commit/1e146a99047786ffbf69cc0da97763885af3736f))

## [3.4.1](https://github.com/patternslib/dev/compare/3.4.0...3.4.1) (2023-08-11)

### Bug Fixes

- Correct comment in Makefile. ([5fb33c6](https://github.com/patternslib/dev/commit/5fb33c6f94464c8df5678556197bac4692d6b878))

### Maintenance

- Upgrade dependencies. ([4fcf179](https://github.com/patternslib/dev/commit/4fcf1791317ad8bc6b06cc1406eeb5672c3e2a4d))

## [3.4.0](https://github.com/patternslib/dev/compare/3.3.5...3.4.0) (2023-07-27)

### Maintenance

- Depend on the minimum actively maintained Node.js version >= 16. ([603a024](https://github.com/patternslib/dev/commit/603a024f1962d7731d8aa09457c90c48c73f2302))

- Upgrade dependencies. ([b3bb92f](https://github.com/patternslib/dev/commit/b3bb92f0e78c723fb20950e0a47404d9fd2f47af))

## [3.3.5](https://github.com/patternslib/dev/compare/3.3.4...3.3.5) (2023-05-29)

### Bug Fixes

- Fix hook config from 3.3.4. ([b4f02f6](https://github.com/patternslib/dev/commit/b4f02f69fda38b8c6a0ef8402511fc8cd87eff9d))

## [3.3.4](https://github.com/patternslib/dev/compare/3.3.3...3.3.4) (2023-05-29)

### Bug Fixes

- Include the correct bundle version in entry file header comment. ([ea32b4d](https://github.com/patternslib/dev/commit/ea32b4dd9e6bc02fcbc4011798174eb0e057dd82))

    In order to have the correct version specifier in the bundle's entry
    script header comment the bundle must be built after the version bump.
    Use release-it hooks to do that.

### Maintenance

- Upgrade dependencies. ([56eda65](https://github.com/patternslib/dev/commit/56eda655d463fa8c0e3fb36a4b35d258a22bf815))

## [3.3.3](https://github.com/patternslib/dev/compare/3.3.2...3.3.3) (2023-05-28)

### Bug Fixes

- Add pre-built bundles to the npm distribution again. ([c85dbdc](https://github.com/patternslib/dev/commit/c85dbdc22cf3a29017677020fcd8e2acc65803b7))

    This was lost in a previous Makefile update.
    Now you can again reference jsdelivr and and unpkg to include bundles.

- Change optional chaining babel plugin name. ([e57793a](https://github.com/patternslib/dev/commit/e57793a4abf59d3859aaa8ba757cbd0d41871396))

### Maintenance

- Remove dependency on semver which is not needed since the recent Makefile improvements. ([1dd1c3a](https://github.com/patternslib/dev/commit/1dd1c3afc1494634f5a8f72f30c4ba5a138376b8))

- Upgrade dependencies. ([6d052b7](https://github.com/patternslib/dev/commit/6d052b7d6d7cbc52812d8483dd713d336c11aa54))

## [3.3.2](https://github.com/patternslib/dev/compare/3.3.1...3.3.2) (2023-05-11)

### Maintenance

- Upgrade dependencies. ([0075b94](https://github.com/patternslib/dev/commit/0075b947c5f3490627b2a20fea46c6acac71dd52))

## [3.3.1](https://github.com/patternslib/dev/compare/3.3.0...3.3.1) (2023-04-21)

### Maintenance

- Upgrade dependencies. ([2797100](https://github.com/patternslib/dev/commit/2797100e3ece150f8b58d5a7f62205a59601c489))

## [3.3.0](https://github.com/patternslib/dev/compare/3.2.0...3.3.0) (2023-04-17)

### Bug Fixes

- Simplify release make commands. ([49077d2](https://github.com/patternslib/dev/commit/49077d2c6d79d7b98898c6576d0aaa01e003a0d6))

    Change the prerelease commands back to pre-3.2.0 names.
    This was necessary because the previous change did create for each
    command a new increment, which was not what we wanted.
    Instead the Makefile is now restructured:

- First the npm release is done and the package.json written with the
  correct version. If no increment is given (in case of the prerelease
  targets) an interactive prompt asks the user to define one.
- Second the GitHub release is done. It's no more necessary to guess the
  next version before the npm version was done. Instead we now rely on
  release-it choosing it for us.
  Now we do have again the "prerelease-alpha" and "prerelease-beta"
  Makefile targets.

## [3.2.0](https://github.com/patternslib/dev/compare/3.1.13...3.2.0) (2023-04-17)

### Features

- Change prerelease commands to prerelease-INCREMENT-PREID ([6b488e1](https://github.com/patternslib/dev/commit/6b488e120761951ba01eae524563bdd490a9b739))

    Change the prerelease commands to define the increment level.
    Instead of "prerelease-alpha" there are now "prerelease-major-alpha",
    "prerelease-minor-alpha" and "prerelease-patch-alpha".
    Instead of "prerelease-beta" there are now "prerelease-major-beta",
    "prerelease-minor-beta" and "prerelease-patch-beta".
    This fixes a problem where the first prerelease for major or minor
    increments got only a patch-level increment.

### Maintenance

- Upgrade dependencies. ([68f4ca8](https://github.com/patternslib/dev/commit/68f4ca8b4d243f1b1b25ffacb404be71103b86aa))

## [3.2.0](https://github.com/patternslib/dev/compare/3.1.13...3.2.0) (2023-04-17)

### Features

- Change prerelease commands to prerelease-INCREMENT-PREID ([6b488e1](https://github.com/patternslib/dev/commit/6b488e120761951ba01eae524563bdd490a9b739))

    Change the prerelease commands to define the increment level.
    Instead of "prerelease-alpha" there are now "prerelease-major-alpha",
    "prerelease-minor-alpha" and "prerelease-patch-alpha".
    Instead of "prerelease-beta" there are now "prerelease-major-beta",
    "prerelease-minor-beta" and "prerelease-patch-beta".
    This fixes a problem where the first prerelease for major or minor
    increments got only a patch-level increment.

### Maintenance

- Upgrade dependencies. ([68f4ca8](https://github.com/patternslib/dev/commit/68f4ca8b4d243f1b1b25ffacb404be71103b86aa))

## [3.1.13](https://github.com/patternslib/dev/compare/3.1.12...3.1.13) (2023-04-17)

### Bug Fixes

- Improve the release-it commit template to include a newline between each commit and add any commit references to the end. ([1603d0b](https://github.com/patternslib/dev/commit/1603d0b1a08aab290f021b20562c92dab45f75c1))

- Improve the release-it commit template to include a newline between header and body text. ([14ace2b](https://github.com/patternslib/dev/commit/14ace2b2c2c2dd2bc77c4cd0cf9b47744d5ca1c1))

- Include all changes since last regular release only in GitHub releases. ([ec86755](https://github.com/patternslib/dev/commit/ec8675589217f5c66ffcfab273942c11b845a79c))

    When doing regular releases include all the changes since the last
    regular release - including changes from pre-releases in the release
    notes on GitHub, but not in the CHANGES.md file. In the CHANGES.md file
    every change can be seen at once. Including all the changes since the
    previous regular release is useful for the GitHub release page only.

### Maintenance

- Update dependencies. ([b02c37b](https://github.com/patternslib/dev/commit/b02c37b0a41a347f955a7a7a8fb47d8e1f4c4f11))

## [3.1.13](https://github.com/patternslib/dev/compare/3.1.12...3.1.13) (2023-04-17)

### Bug Fixes

- Improve the release-it commit template to include a newline between each commit and add any commit references to the end. ([1603d0b](https://github.com/patternslib/dev/commit/1603d0b1a08aab290f021b20562c92dab45f75c1))

- Improve the release-it commit template to include a newline between header and body text. ([14ace2b](https://github.com/patternslib/dev/commit/14ace2b2c2c2dd2bc77c4cd0cf9b47744d5ca1c1))

- Include all changes since last regular release only in GitHub releases. ([ec86755](https://github.com/patternslib/dev/commit/ec8675589217f5c66ffcfab273942c11b845a79c))

    When doing regular releases include all the changes since the last
    regular release - including changes from pre-releases in the release
    notes on GitHub, but not in the CHANGES.md file. In the CHANGES.md file
    every change can be seen at once. Including all the changes since the
    previous regular release is useful for the GitHub release page only.

### Maintenance

- Update dependencies. ([b02c37b](https://github.com/patternslib/dev/commit/b02c37b0a41a347f955a7a7a8fb47d8e1f4c4f11))

## [3.1.12](https://github.com/patternslib/dev/compare/3.1.11...3.1.12) (2023-04-03)

### Maintenance

- Upgrade dependencies. ([b3930ef](https://github.com/patternslib/dev/commit/b3930efa5b2d5aebe5182d15e07e75f65ea7fed1))

## [3.1.11](https://github.com/patternslib/dev/compare/3.1.10...3.1.11) (2023-03-09)

### Maintenance

- Upgrade dependencies. ([cc4a9be](https://github.com/patternslib/dev/commit/cc4a9be73406070bd9e057f395a7baaf991a4120))

## [3.1.10](https://github.com/patternslib/dev/compare/3.1.9...3.1.10) (2023-02-14)

### Maintenance

- Upgrade dependencies. ([4aad9c8](https://github.com/patternslib/dev/commit/4aad9c8fc76df2d098f0d5abbac6c271cbe8edbe))

- When doing a final release, set tagExclude to ignore pre-releases when finding the last release. This should include all changelog entrief from the pre-releases. ([4abf750](https://github.com/patternslib/dev/commit/4abf750b95b2c3d106feccb19c7f0c27d7bfc8c4))

## [3.1.9](https://github.com/patternslib/dev/compare/3.1.8...3.1.9) (2023-01-25)

### Maintenance

- enable source maps for development again. ([fdf8a86](https://github.com/patternslib/dev/commit/fdf8a86086053f8021f74514810fdccb5d7b7724))

- Upgrade dependencies. ([feb26ce](https://github.com/patternslib/dev/commit/feb26cee1a2cb805c6b13407f37f6d9e85b817d6))

## [3.1.9](https://github.com/patternslib/dev/compare/3.1.8...3.1.9) (2023-01-25)

### Maintenance

- enable source maps for development again. ([fdf8a86](https://github.com/patternslib/dev/commit/fdf8a86086053f8021f74514810fdccb5d7b7724))

- Upgrade dependencies. ([feb26ce](https://github.com/patternslib/dev/commit/feb26cee1a2cb805c6b13407f37f6d9e85b817d6))

## [3.1.8](https://github.com/patternslib/dev/compare/3.1.7...3.1.8) (2022-12-19)

### Maintenance

- For non-minified development builds, do not generate source maps. ([babf289](https://github.com/patternslib/dev/commit/babf2893638b17f84e651a79c3e67fbbd81d1914))

- Upgrade dependencies. ([20f7b31](https://github.com/patternslib/dev/commit/20f7b315e1b0f6fa110c96ddc7c97ae206203676))

## [3.1.8](https://github.com/patternslib/dev/compare/3.1.7...3.1.8) (2022-12-19)

### Maintenance

- For non-minified development builds, do not generate source maps. ([babf289](https://github.com/patternslib/dev/commit/babf2893638b17f84e651a79c3e67fbbd81d1914))

- Upgrade dependencies. ([20f7b31](https://github.com/patternslib/dev/commit/20f7b315e1b0f6fa110c96ddc7c97ae206203676))

## [3.1.7](https://github.com/patternslib/dev/compare/3.1.6...3.1.7) (2022-12-11)

### Maintenance

- Include changelog from pre-releases in final. ([b053a10](https://github.com/patternslib/dev/commit/b053a103ae859b1c33904d48fd80076cbec040eb))When doing a final release after a series of pre-releases, include all
  the pre-releases changelog items in the final release.
  See: https://github.com/release-it/release-it/blob/master/docs/pre-releases.md

- Upgrade dependencies. ([98d81a3](https://github.com/patternslib/dev/commit/98d81a3682ba68058bdc3e263300c0a131f5a4c5))

## [3.1.7](https://github.com/patternslib/dev/compare/3.1.6...3.1.7) (2022-12-11)

### Maintenance

- Include changelog from pre-releases in final. ([b053a10](https://github.com/patternslib/dev/commit/b053a103ae859b1c33904d48fd80076cbec040eb))When doing a final release after a series of pre-releases, include all
  the pre-releases changelog items in the final release.
  See: https://github.com/release-it/release-it/blob/master/docs/pre-releases.md

- Upgrade dependencies. ([98d81a3](https://github.com/patternslib/dev/commit/98d81a3682ba68058bdc3e263300c0a131f5a4c5))

## [3.1.6](https://github.com/patternslib/dev/compare/3.1.5...3.1.6) (2022-12-07)

### Maintenance

- Remove core-js. ([2abfe2b](https://github.com/patternslib/dev/commit/2abfe2b1904aec7a61c498f83b69f44f4b2161ba))

- Upgrade dependencies. ([0a1b506](https://github.com/patternslib/dev/commit/0a1b5068e724c049acc4dc9caca0c4ce420f5178))

## [3.1.5](https://github.com/patternslib/dev/compare/3.1.4...3.1.5) (2022-11-18)

### Bug Fixes

- **Build:** Get the correct version increment for prereleases. ([8947884](https://github.com/patternslib/dev/commit/8947884e2a91fd39305ea9499d112c2dd8c845ae))

## [3.1.4](https://github.com/patternslib/dev/compare/3.1.3...3.1.4) (2022-11-18)

### Bug Fixes

- **Makefile:** Change the 'check' target to not be a double-colon rule, which cannot be overwritten. See: https://www.gnu.org/software/make/manual/html_node/Double_002dColon.html ([5f0f08c](https://github.com/patternslib/dev/commit/5f0f08cd8266f5c2cf5689f3b95a6294990e3dd6))

## [3.1.3](https://github.com/patternslib/dev/compare/3.1.2...3.1.3) (2022-11-18)

### Bug Fixes

- **Webpack:** Add the version banner only to the entry point files. ([6f82df1](https://github.com/patternslib/dev/commit/6f82df1d3215c07d4ff4cc00d3d6fc56f9f1fdca))This fixes a problem where each chunk file was changed with a new release, even if nothing else than the version has changed.
  Adding the version banner only to the entry points still allows to check the version while keeping the changeset for releases small.

### Maintenance

- Upgrade dependencies. ([b2167b4](https://github.com/patternslib/dev/commit/b2167b458711f73480797505e18e75cf3ef8ce33))

## [3.1.2](https://github.com/patternslib/dev/compare/3.1.1...3.1.2) (2022-11-15)

### Bug Fixes

- Fix Makefile to not emit an error when no compiled bundle is found. ([15363a7](https://github.com/patternslib/dev/commit/15363a7e50bc290a7b394f7d3aeeac1634e8ab1d))

## [3.1.1](https://github.com/patternslib/dev/compare/3.1.0...3.1.1) (2022-11-15)

### Bug Fixes

- Fix Makefile error with GitHub release. ([7df20db](https://github.com/patternslib/dev/commit/7df20db4ef54c820b07e49db9123823b23ee1161))

## [3.1.0](https://github.com/patternslib/dev/compare/3.0.0...3.1.0) (2022-11-15)

### Features

- Allow to add the compiled bundles to npm packages. ([84bdefd](https://github.com/patternslib/dev/commit/84bdefd339b9aa553ef78e9448e4cdd998178d40))Creating a npm release with the Makefile prepares now a bundle build
  with the correct package version added as a comment to the bundle files.
  The compiled bundle can then be uploaded to npm if it is part of the git
  repository (included by .gitignore) or part of the npm release
  (preferred, included by .npmignore).

Adding the compiled bundle to npm allows to directly include it via a
CDN like so:

https://cdn.jsdelivr.net/npm/@patternslib/patternslib@9.7.0-alpha.2/dist/bundle.min.js
or
https://unpkg.com/@patternslib/patternslib@9.7.0-alpha.2/dist/bundle.min.js

We have to compile the bundle with the correct version BEFORE the npm
package is created with release-it. The next version is queried using
the LEVEL parameter (set by the different release targets) and the
"semver" tool.

### Maintenance

- Upgrade dependencies. ([e687405](https://github.com/patternslib/dev/commit/e6874052cf9ae2cd359996659c091de532b6f5cb))

## [3.0.0](https://github.com/patternslib/dev/compare/2.7.2...3.0.0) (2022-10-15)

### Features

- **Build:** Add Module Federation configuration for webpack. ([b84c2fb](https://github.com/patternslib/dev/commit/b84c2fb8053837206c044e3148522d9a54afa300))

### Breaking Changes

- **Build:** Remove the showdown-prettify loading config and the now unused imports-loader. ([27ba90f](https://github.com/patternslib/dev/commit/27ba90fc9e615c57b4be0ae20b84c2f16a918759))

- **Tests:** Remove dependency on jQuery. ([259d801](https://github.com/patternslib/dev/commit/259d801ab0a203ea64073e3cc0366976a38f1e0c))Use the following in your test setup to provide jQuery to external
  libraries if they depend on a global jQuery object or extend from the
  jest config from @patternslib/patternslib:

```js
import jquery from "jquery";
global.$ = global.jQuery = jquery;
```

- **Tests:** Remove the Dependency on @patternslib/patternslib. ([afe8fee](https://github.com/patternslib/dev/commit/afe8feec6304d2ce184afd587d429f3ae5bd533c))If you need Patternslib specific test setup, extend from Patternslib.

### Maintenance

- Upgrade dependencies. ([f868454](https://github.com/patternslib/dev/commit/f868454982447190e968ab9eab4988bfee01c43a))

## [2.7.2](https://github.com/patternslib/dev/compare/2.7.1...2.7.2) (2022-09-28)

### Maintenance

- Upgrade dependencies. ([1edd750](https://github.com/patternslib/dev/commit/1edd7508ff8571110c00939f29843ab9a99986d5))

## [2.7.1](https://github.com/patternslib/dev/compare/2.7.0...2.7.1) (2022-09-20)

### Maintenance

- Upgrade dependencies. ([2fa0672](https://github.com/patternslib/dev/commit/2fa067203c73524e95c3e1a5f70b198a8b8d56da))

## [2.7.0](https://github.com/patternslib/dev/compare/2.6.0...2.7.0) (2022-09-15)

### Features

- Define the close, show and showModal methods in dialog elements. ([3b59aed](https://github.com/patternslib/dev/commit/3b59aed8556c5103ada9efa175896f83e0fac6c0))

### Maintenance

- Upgrade dependencies. ([087dca5](https://github.com/patternslib/dev/commit/087dca5d9de49423f80ce670e342bef9629dab1c))

## [2.6.0](https://github.com/patternslib/dev/compare/2.5.0...2.6.0) (2022-09-05)

### Bug Fixes

- Fix GitHub Actions branch name. ([e59126a](https://github.com/patternslib/dev/commit/e59126ab8ba9cc1b284c7b964dabe905de9f9fd1))

### Maintenance

- Upgrade dependencies. ([0720aad](https://github.com/patternslib/dev/commit/0720aadc0d8f8064996b8ec5568ee8d30c84a70c))

## [2.5.0](https://github.com/patternslib/dev/compare/2.4.0...2.5.0) (2022-08-19)

### Features

- **Makefile:** Add empty bundle-pre target for customization. ([0290e61](https://github.com/patternslib/dev/commit/0290e61fac9230e24428dd0b846c5bace145f56d))The empty bundle-pre target is run before the bundle target and can be
  overwritten in extending projects to add some tasks before bundle generation.
  This can be used to unlink and reinstall any dependencies before bundle generation.

### Maintenance

- Upgrade dependencies. ([64094da](https://github.com/patternslib/dev/commit/64094da766b42c245dad7640216009b1d0c2701e))

## [2.4.0](https://github.com/patternslib/dev/compare/2.3.0...2.4.0) (2022-08-11)

### Features

- **Webpack:** Add bundle name and version to the banner. ([1058b6d](https://github.com/patternslib/dev/commit/1058b6d58b6e05c0c841a02a753a7fd823688595))For this, you have to pass your project's package.json as argument to the webpack config factory.
  Both values - name and version - are taken from the package.json data.

- **Webpack:** Add config export with named parameters. ([f7b2471](https://github.com/patternslib/dev/commit/f7b24711ce223eaa51e0ea819643a656cae846f3))Add config export along with the default export to support named parameters via parameter destructuring.

### Maintenance

- Upgrade dependencies. ([9039642](https://github.com/patternslib/dev/commit/90396428d8b00dc6d60137387280e26f335d6128))

- **Webpack:** Correct API doc for shared_from_dependencies. ([f2b0031](https://github.com/patternslib/dev/commit/f2b003193312a332a100b8e1f6939dedcdc0e23d))

## [2.3.0](https://github.com/patternslib/dev/compare/2.2.1...2.3.0) (2022-07-07)

### Features

- **Module Federation:** Add a shared parameter for MF config factory. ([22e4b5e](https://github.com/patternslib/dev/commit/22e4b5e0a4d933a61008c5f203c90ad94d6b084f))The shared parameter allows to directly provide the shared object for the Webpack Module Federation Plugin.
  It extends generated shared definitions from the dependencies object and will overwrite existing entries.

## [2.2.1](https://github.com/patternslib/dev/compare/2.2.0...2.2.1) (2022-07-06)

### Maintenance

- Upgrade dependencies. ([41adefd](https://github.com/patternslib/dev/commit/41adefd711a2ba68ba7327236a365889b4f76205))

## [2.2.0](https://github.com/patternslib/dev/compare/2.1.0...2.2.0) (2022-06-27)

### Bug Fixes

- Fix missing parentheses in release-zip. ([72d435d](https://github.com/patternslib/dev/commit/72d435d500cbf9ec460bf4f5961027025e554221))

### Breaking Changes

- **webpack module federation:** Make wepack module federation config factory more explicit. ([efd266c](https://github.com/patternslib/dev/commit/efd266cfc82372c467eb6a8b470360b72647b9bd))Change signature of the webpack mf config factory to make it simpler, more flexible and more explicit at the cost of having to pass more options.

- Remove parameters `package_json` and `shared` in favor of `dependencies`.
- Explicitly pass all dependencies via `dependencies`, also the base ones from @patternslib/patternslib if wanted.
- Always explicitly pass the module federation name (e.g. the package.json's package name).

This makes the MF config factory simpler although you probably have to pass more options.
You now can easily just add the dependencies you want instead of having
always @patternslib/patternslib dependencies added.

### Maintenance

- Add [@plone](https://github.com/plone) to jest and webpack transform ignores. ([678bf09](https://github.com/patternslib/dev/commit/678bf090be043c90c462075980db5ac1a9470d39))

- Remove unnecessary import from webpack.config.js. ([6658497](https://github.com/patternslib/dev/commit/6658497746e9fd948dbbacd5ad6cfa42b98168af))

- Upgrade dependencies. ([e1e423e](https://github.com/patternslib/dev/commit/e1e423eb3371f5c4792ad246e9df8ed2d3d434d9))

## [2.1.0](https://github.com/patternslib/dev/compare/2.0.0...2.1.0) (2022-06-25)

### Features

- Do not build a bundle and a release-zip for @patternslib/dev. ([085a019](https://github.com/patternslib/dev/commit/085a019c16a8494a2d6fa0203d880325c996aba6))Still, we have the Makefile targets `bundle` and `release-zip`
  defined in the Makefile, making it possible to let other packages
  include this Makefile and extend from it while it is fully functioning
  for @patternslib/dev too.

### Maintenance

- Add jquery and @patternslib/patternslib to devDependencies, so that setup_tests.js does not fail when testing this package. ([edae3f7](https://github.com/patternslib/dev/commit/edae3f771ac71f0a26e87c2e78d16e0b2aaaf122))

- Also remove eventual @plone/ from bundle name. ([7696d7d](https://github.com/patternslib/dev/commit/7696d7d2ec8dd1600dc8f2e0cdb85b8aabc44930))

- Ignore .git directory when watching for changes. ([14ff7e9](https://github.com/patternslib/dev/commit/14ff7e905794a340ce23f8afe1c77a2e20b987ca))

- Make @patternslib/patternslib a peer dependency which must be installed if e.g. the webpack.mf.js Webpack config is used. ([987b421](https://github.com/patternslib/dev/commit/987b42175acbf3fc4d2df5416dd3329b610c8116))

- Upgrade dependencies. ([7fac8d7](https://github.com/patternslib/dev/commit/7fac8d79b4ce0e3acd62861bd7bcbe3866f32adc))

- Upgrade dependencies. ([c632f09](https://github.com/patternslib/dev/commit/c632f099f0ba3b542af136feba89b28aeb457385))

## 2.0.0 (2022-06-15)

### Maintenance

- Add test script to package.json. ([55e8a8b](https://github.com/patternslib/dev/commit/55e8a8b00a645b9c3ff1d2f395ee2170c9f64bfb))

- Allow releases from master and from main branches. ([f4f9528](https://github.com/patternslib/dev/commit/f4f952893a67c790bd1d14a151e62e9c84aff4ea))

- Configure commitlint for extendability. ([6488bba](https://github.com/patternslib/dev/commit/6488bbac33e82d713a7d14cf7c94e6206f957983))

- Configure dependencies. ([4db723d](https://github.com/patternslib/dev/commit/4db723dedd245f2c71fe9367b7f82bec1179c024))Use dependencies field in package.json to install all development dependencies.
  This way, when another package depends on it via `devDependencies`,
  all dependencies will be installed.

- Configure jest for extendability. ([f4eeb3c](https://github.com/patternslib/dev/commit/f4eeb3cdbe63e63c3d7f9a79dd6f66759837a417))

- Configure prettier for extendability. ([0f27162](https://github.com/patternslib/dev/commit/0f2716286fff157b66a7d6e16b1048d35e00b6f2))

- Configure release-it for extendability. ([4aedd68](https://github.com/patternslib/dev/commit/4aedd68faea2a6b7a56850ce07e28e03af367b6a))

- Configure webpack for extendability. ([f805856](https://github.com/patternslib/dev/commit/f805856274ccae9f3cad17186dbf5029f8524b9c))

- Initial dev setup, based on @patternslib/patternslib. ([12968fb](https://github.com/patternslib/dev/commit/12968fb0c9ee8d0b858acc88d8d3077a70cfa6d2))

- Upgrade dependencies. ([134295d](https://github.com/patternslib/dev/commit/134295d67fe7c479c73c7878fd1d3ef0a07e5a83))

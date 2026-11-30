# The `matchMedia` mock emulates a desktop device

Status: Accepted (2026-11-30)

## Context

jsDOM does not implement `window.matchMedia`.
`jest/setup-tests.js` provides a mock for it, which until now returned `matches: false` for every media query.

TinyMCE 8.11 changed its touch device detection to `isTouch = isMobile || !matchMedia("(any-pointer:fine)")`.
With the mock, every query fails, so TinyMCE treats the jsDOM test environment as a touch device.
On touch devices TinyMCE disables the editor resize handle by default and adds the `tox-platform-touch` class.
This broke a TinyMCE test in Mockup which checks the translated label of the resize handle.

Other libraries use the same kind of check to switch between a touch and a desktop UI.
Our tests are written with a desktop browser in mind.

## Decision

The `matchMedia` mock emulates a desktop device with a mouse.
The queries `(pointer:fine)`, `(any-pointer:fine)`, `(hover:hover)` and `(any-hover:hover)` match.
Whitespace in the query is ignored, so `(any-pointer: fine)` matches too.
All other queries still don't match.

## Consequences

- Libraries which detect touch devices through pointer or hover media queries render their desktop UI in tests.
- Queries which don't match before, like `(prefers-reduced-motion: reduce)` or `(min-width: 768px)`, still don't match.
- Combined queries like `(pointer:fine) and (hover:hover)` don't match.
  The mock does not parse media queries.
- Tests which relied on the touch UI in jsDOM need to override `window.matchMedia` themselves.

# Link sunburst segments to the existing asset filter

Status: Superseded by 0004 (2026-12-01)

## Context

The sunburst's overview groups modules by path. Its filter lists emitted
JavaScript assets by filename, so finding the assets that contain a given
module or directory requires trying options individually.

## Decision

Add a small script to the generated report. Use the modules in each asset's
chart to find matching filter options for a selected arc. For a directory
arc, include assets that contain any of its visible subtree's modules.
Apply the selected asset through the visualizer's existing filter.

When a segment is activated, hide and disable nonmatching asset options in
the existing dropdown. Preserve the option nodes and values so the visualizer's
React component can handle selection. Keep the current selection and All Chunks
available. Restore the full list when users make a selection or clear the filter.

## Consequences

- The report remains a single HTML file and uses the existing chart renderer.
- A module can point to several assets when it is present in multiple chunks.
- Clearing the filter leaves the current chart selection in place.
- The script relies on the visualizer's SVG structure, the hierarchy nodes
  bound by D3, and its asset selector. Check chart navigation when upgrading
  the visualizer.

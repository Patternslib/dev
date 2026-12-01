# Select a matching chunk when a sunburst segment is activated

Status: Proposed (2026-12-01)

## Context

ADR 0003 filtered the chunk dropdown when a sunburst segment was activated,
but kept the current selection. The chart therefore did not change, and
users still had to pick a chunk themselves. Clearing the filter also kept
the selected chunk, so the chart and the dropdown could show a chunk the
user no longer meant to inspect.

The dropdown is a controlled React `<select>`. Setting `option.selected`
or hiding options does not update the visualizer's state.

## Decision

When a segment is activated, hide and disable nonmatching options as before
and select a matching chunk: keep the current chunk if it matches, otherwise
select the first match. Without matches, keep the current selection.

Select an option by setting the select's value and dispatching a bubbling
`change` event, so that the visualizer's React `onChange` handler updates
its state and redraws the chart.

Keep the filter while users switch between the matching chunks. Only
"Clear chunk filter" restores the full list, and it also selects
"All Chunks".

## Consequences

- Activating a segment shows the chart of a chunk containing it.
- Users can compare the matching chunks without losing the filter.
- Clearing the filter returns to the "All Modules" overview.
- The script relies on React handling a dispatched `change` event on the
  select. Check this when upgrading the visualizer.

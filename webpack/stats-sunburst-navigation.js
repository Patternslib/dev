// This script runs after webpack-visualizer-plugin2 renders into #App.
(() => {
    const app = document.querySelector("#App");
    const asset_filter = app.querySelector("select");
    if (!asset_filter) {
        return;
    }

    const chunks_by_id = new Map(window.stats.chunks.map((chunk) => [chunk.id, chunk]));
    const assets_by_name = new Map(
        window.stats.assets.map((asset) => [asset.name, asset]),
    );
    const assets_by_module = new Map();
    const module_key = (name, id) => JSON.stringify([name, id]);
    const asset_options = Array.from(asset_filter.options).slice(1);

    for (const option of asset_options) {
        const asset = assets_by_name.get(option.text);
        // The visualizer renders the first chunk assigned to a JavaScript asset.
        const chunk = chunks_by_id.get(asset?.chunks?.[0]);
        for (const module of chunk?.modules || []) {
            const key = module_key(module.name, module.id);
            if (!assets_by_module.has(key)) {
                assets_by_module.set(key, new Set());
            }
            assets_by_module.get(key).add(option);
        }
    }

    const filter_status = document.createElement("div");
    filter_status.setAttribute("role", "status");
    const reset_filter = document.createElement("button");
    reset_filter.type = "button";
    reset_filter.textContent = "Clear chunk filter";
    reset_filter.hidden = true;
    asset_filter.after(reset_filter, filter_status);

    // The dropdown is a controlled React component. Set the value and
    // dispatch a change event so that React updates its state and the chart.
    function select_option(option) {
        if (option.selected) {
            return;
        }
        asset_filter.value = option.value;
        asset_filter.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function clear_filter() {
        for (const option of asset_options) {
            option.hidden = false;
            option.disabled = false;
        }
        filter_status.textContent = "";
        reset_filter.hidden = true;
        select_option(asset_filter.options[0]);
    }

    function show_assets(segment) {
        const assets = new Set();
        const pending = [segment];
        while (pending.length) {
            const node = pending.pop();
            if (node.children) {
                for (const child of node.children) {
                    pending.push(child);
                }
            } else {
                for (const option of assets_by_module.get(
                    module_key(node.fullName, node.id),
                ) || []) {
                    assets.add(option);
                }
            }
        }

        // Select a matching chunk, unless the current one already matches.
        // Without matches, keep the current selection.
        const selected = asset_filter.selectedOptions[0];
        const target = assets.has(selected)
            ? selected
            : asset_options.find((option) => assets.has(option)) || selected;

        // Keep React's option nodes in place. Disable hidden options so they
        // are also skipped during keyboard navigation.
        for (const option of asset_options) {
            const excluded = option !== target && !assets.has(option);
            option.hidden = excluded;
            option.disabled = excluded;
        }
        select_option(target);
        const segment_name = segment.fullName || segment.name;
        filter_status.textContent = assets.size
            ? `Showing chunks containing ${segment_name}.`
            : `No chunks found containing ${segment_name}.`;
        reset_filter.hidden = false;
        asset_filter.focus();
    }

    reset_filter.addEventListener("click", () => {
        clear_filter();
        asset_filter.focus();
    });

    // D3 attaches the current hierarchy node to each arc and replaces the
    // arcs on filter changes. Keep the keyboard controls on the new arcs.
    function configure_segments() {
        for (const arc of app.querySelectorAll(
            '#svgWrapper path:not([display="none"])',
        )) {
            arc.setAttribute("tabindex", "0");
            arc.setAttribute("role", "button");
            const { fullName, name } = arc.__data__;
            arc.setAttribute("aria-label", `Find chunks containing ${fullName || name}`);
            arc.style.cursor = "pointer";
        }
    }

    function activate_segment(event) {
        const arc = event.target.closest('#svgWrapper path:not([display="none"])');
        if (arc?.__data__) {
            event.preventDefault();
            show_assets(arc.__data__);
        }
    }

    app.addEventListener("click", activate_segment);
    app.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            activate_segment(event);
        }
    });
    new MutationObserver(configure_segments).observe(app.querySelector(".chart"), {
        childList: true,
        subtree: true,
    });
    configure_segments();
})();

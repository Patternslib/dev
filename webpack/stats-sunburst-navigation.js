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

    for (const option of Array.from(asset_filter.options).slice(1)) {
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

    const segment_filter = document.createElement("select");
    const label = document.createElement("label");
    const label_text = document.createTextNode("");
    label.append(label_text, segment_filter);
    label.hidden = true;
    asset_filter.parentElement.after(label);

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

        const options = Array.from(assets).sort((a, b) => a.index - b.index);
        const hint = options.length ? "Choose a chunk" : "No matching chunks";
        const placeholder = new Option(hint, "", true, true);
        placeholder.disabled = true;
        segment_filter.replaceChildren(
            placeholder,
            ...options.map((option) => new Option(option.text, option.value)),
        );
        label_text.textContent = `Chunks containing ${segment.fullName || segment.name}: `;
        label.hidden = false;
        segment_filter.focus();
    }

    segment_filter.addEventListener("change", () => {
        asset_filter.value = segment_filter.value;
        asset_filter.dispatchEvent(new Event("change", { bubbles: true }));
        asset_filter.focus();
    });
    asset_filter.addEventListener("change", () => {
        label.hidden = true;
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

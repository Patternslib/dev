// Render a webpack stats.json file as a sunburst chart.
//
// Uses the prebuilt, self-contained frontend of webpack-visualizer-plugin2
// (https://github.com/jonamat/webpack-visualizer, a maintained fork of
// https://github.com/chrisbateman/webpack-visualizer) without having to add
// the plugin to the webpack configuration or to install its dependencies.
//
// Usage:
//     node stats-sunburst.js VISUALIZER_PACKAGE_DIR STATS_JSON OUTPUT_HTML
//
// The stats are reduced to the data which is needed by the chart. A full
// stats.json can easily be a few hundred megabytes, which is too much to be
// embedded in a HTML page.
const fs = require("fs");
const path = require("path");

const [visualizer_dir, stats_file, output_file] = process.argv.slice(2);
if (!visualizer_dir || !stats_file || !output_file) {
    console.error(
        "Usage: node stats-sunburst.js VISUALIZER_PACKAGE_DIR STATS_JSON OUTPUT_HTML",
    );
    process.exit(1);
}

const stats = JSON.parse(fs.readFileSync(stats_file, "utf8"));

// Return the modules with the fields used by the chart.
// Concatenated modules (e.g. "./src/index.js + 2 modules") are replaced by
// their individual modules, so that they show up at their real location.
const reduce_modules = (modules = []) =>
    modules.flatMap((module) =>
        module.modules
            ? reduce_modules(module.modules)
            : [
                  {
                      id: module.id,
                      identifier: module.identifier,
                      issuer: module.issuer,
                      index: module.index,
                      name: module.name,
                      size: module.size,
                  },
              ],
    );

const chunks = stats.chunks || [];
const modules_by_chunk = new Map(
    chunks.filter((chunk) => chunk.modules == null).map((chunk) => [chunk.id, []]),
);

// Compact stats record chunk membership on the top-level modules. Index
// those modules before flattening, since concatenated children may lack IDs
// for the chunks they belong to.
if (modules_by_chunk.size) {
    for (const module of stats.modules || []) {
        for (const chunk_id of module.chunks || []) {
            modules_by_chunk.get(chunk_id)?.push(module);
        }
    }
}

const reduced_stats = {
    assets: (stats.assets || []).map((asset) => ({
        name: asset.name,
        size: asset.size,
        chunks: asset.chunks,
    })),
    chunks: chunks.map((chunk) => ({
        id: chunk.id,
        size: chunk.size,
        modules: reduce_modules(chunk.modules ?? modules_by_chunk.get(chunk.id)),
    })),
    modules: reduce_modules(stats.modules),
};

const read = (file) => fs.readFileSync(path.join(visualizer_dir, "lib", file), "utf8");

// Escape "<" and ">" like the original plugin, so that the stats cannot
// close the script tag.
const stats_string = JSON.stringify(reduced_stats)
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const html = `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Webpack Visualizer - ${path.basename(path.resolve(stats_file, "../"))}</title>
        <style>${read("style.css")}</style>
    </head>
    <body>
        <div id="App"></div>
        <script>window.stats = ${stats_string};</script>
        <script>${read("main.js")}</script>
        <script>${fs.readFileSync(path.join(__dirname, "stats-sunburst-navigation.js"), "utf8")}</script>
    </body>
</html>
`;

fs.writeFileSync(output_file, html);
console.log(`Sunburst chart written to: ${path.resolve(output_file)}`);

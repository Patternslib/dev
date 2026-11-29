process.traceDeprecation = true;
const webpack = require("webpack");

// plugins
const TerserPlugin = require("terser-webpack-plugin");

const config_factory = (env, argv, config, babel_include = [], package_json) => {
    // Webpack config

    // Packages in node_modules to NOT exclude from babel processing.
    // We exclude everything under `node_modules` except packages listed in
    // babel_include, like any packages within `@patternslib`, any other
    // `pat-*` and other packges which need babel processing so that node can
    // make sense of it when compiling.
    babel_include = new Set([
        "@patternslib/.*",
        "@plone/.*",
        "pat-.*",
        "screenfull",
        ...babel_include,
    ]);
    let babel_exclude = "";
    for (const it of babel_include) {
        babel_exclude += `(?!(${it})/)`;
    }
    babel_exclude = `node_modules/${babel_exclude}.*`;

    const is_development = process.env.NODE_ENV === "development";
    const is_production = process.env.NODE_ENV === "production";

    const base_config = {
        entry: {}, // Entry point files for your JavaScript application.
        externals: [
            {
                window: "window",
            },
        ],
        output: {
            filename: "[name].js",
            chunkFilename: "chunks/[name].[contenthash].min.js",
            // output.path: Set default to "dist/" which probably will work in
            // projects which extend this webpack config.
            // Note the extendee's webpack config should be in the top-level that
            // "dist" can be found in the top level too.
            path: "./dist",
            clean: true, // Clean directory before compiling
            publicPath: "auto",
        },
        optimization: {},
        module: {
            // Loaders are resolved from @patternslib/dev and not from the
            // consuming project, which might not have them installed - e.g.
            // when @patternslib/dev is linked or not hoisted.
            rules: [
                {
                    test: /\.js$/,
                    // Exclude node modules except patternslib, pat-* and mockup packgages.
                    // Allows for extending this file without needing to override for a successful webpack build.
                    exclude: new RegExp(babel_exclude),
                    loader: require.resolve("babel-loader"),
                },
                {
                    test: /\.(?:sass|scss|css)$/i,
                    use: [
                        {
                            loader: require.resolve("style-loader"),
                            options: {
                                insert: require.resolve("./style-inserter"),
                            },
                        },
                        {
                            loader: require.resolve("css-loader"),
                            options: {
                                // production: false, others: loader defaults
                                sourceMap: is_production ? false : undefined,
                            },
                        },
                        {
                            loader: require.resolve("sass-loader"),
                            options: {
                                // production: false, others: loader defaults
                                sourceMap: is_production ? false : undefined,
                            },
                        },
                    ],
                },
                {
                    test: /\.(?:html|xml)$/i,
                    type: "asset/source",
                },
                {
                    test: /\.svg$/i,
                    oneOf: [
                        {
                            // Keep resource imports for CSS url(...) and
                            // JavaScript new URL(..., import.meta.url)
                            dependency: "url",
                            type: "asset/resource",
                        },
                        {
                            // Preserve raw markup for ordinary JavaScript SVG imports.
                            type: "asset/source",
                        },
                    ],
                },
                {
                    test: /\.(eot|woff|woff2|ttf|png|jpe?g|gif|webp)$/i,
                    type: "asset/resource",
                },
            ],
        },
        resolve: {
            alias: {},
        },
        plugins: [
            new webpack.IgnorePlugin({
                resourceRegExp: /^\.\/locale$/,
                contextRegExp: /moment$/,
            }),
        ],
    };

    if (package_json && package_json.version && package_json.name) {
        // Add a banner to the generated bundle with the bundle name and version.
        base_config.plugins.push(
            new webpack.BannerPlugin({
                banner: `${package_json.name} ${package_json.version}`,
                entryOnly: true,
            }),
        );
    }

    // Override base_config with entries from config.
    // Most useful the ``entry`` entry.
    config = Object.assign(base_config, config);

    if (is_development) {
        // Add a dev server.
        config.devServer = {
            static: {
                directory: "./",
            },
            port: "3001",
            host: "0.0.0.0",
            headers: {
                "Access-Control-Allow-Origin": "*",
            },
        };

        if (config.devtool === undefined) {
            // Build: slow, rebuild: fast - good compromise for development
            // debuggability.
            // Set to `false` for no source maps.
            config.devtool = "eval-cheap-module-source-map";
        }

        config.optimization.minimize = false;
        config.watchOptions = {
            ignored: ["node_modules/**", "docs/**", ".git/**"],
        };
    }

    if (is_production) {
        // Minify all JS files in production mode.
        config.optimization.minimizer = [
            new TerserPlugin({
                include: /(\.js$)/,
                extractComments: false,
            }),
        ];

        if (config.devtool === undefined) {
            // Build: slowest, rebuild: slowest - Reduce bundle size but allow
            // tracebacks with original line numbers.
            // Set to `false` for no source maps.
            config.devtool = "nosources-source-map";
        }
    }
    return config;
};

// Default export
const module_exports = (module.exports = config_factory);

// Named exports
module_exports.config = ({ env, argv, config, babel_include = [], package_json }) => {
    return config_factory(env, argv, config, babel_include, package_json);
};

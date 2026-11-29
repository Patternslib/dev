// Resolve the preset from @patternslib/dev. Babel resolves preset names
// relative to the consuming project's config file, which might not have it
// installed - e.g. when @patternslib/dev is linked or not hoisted.
const preset_env = require.resolve("@babel/preset-env");

module.exports = (api) => {
    let config = {
        presets: [
            [
                preset_env,
                {
                    modules: "auto",
                },
            ],
        ],
    };

    // passed via NODE_ENV=development environment variable.
    if (api.env() === "development") {
        // For development, do less transformations for better readability.
        config = {
            presets: [
                [
                    preset_env,
                    {
                        debug: true,
                        modules: false,
                    },
                ],
            ],
            targets: "last 1 Chrome version, last 1 Firefox version",
        };
    }

    return config;
};

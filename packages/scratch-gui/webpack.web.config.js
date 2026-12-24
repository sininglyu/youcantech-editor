// Webpack config for hosting the editor as a website (scripts/build-web.sh): only the editor page, without
// source maps. Building every playground page and its source maps needs more memory than Vercel's build machine has.
const HtmlWebpackPlugin = require('html-webpack-plugin');

const config = require('./webpack.config.js');

module.exports = {
    ...config,
    entry: {gui: config.entry.gui},
    plugins: config.plugins.filter(plugin =>
        !(plugin instanceof HtmlWebpackPlugin) || plugin.userOptions.chunks.includes('gui')),
    devtool: false
};

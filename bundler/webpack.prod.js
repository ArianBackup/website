const { merge } = require('webpack-merge')
const commonConfiguration = require('./webpack.common.js')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const MinimizerPlugin = require('minimizer-webpack-plugin')

module.exports = merge(
    commonConfiguration,
    {
        mode: 'production',
        optimization:
        {
            // Minify with terser, named outright. webpack 5.114 swapped its
            // default for its own printer, whose output breaks React 17 at
            // mount (a black screen on load), so the choice is not left to
            // whichever webpack an install resolves.
            minimizer:
            [
                new MinimizerPlugin({
                    minify: MinimizerPlugin.terserMinify,
                    minimizerOptions: { compress: { passes: 2 } }
                })
            ]
        },
        plugins:
        [
            new CleanWebpackPlugin()
        ]
    }
)

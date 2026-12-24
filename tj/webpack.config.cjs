const HTMLWebpackPlugin = require('html-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');
const WebpackUtil = require('./config/webpack.utils.cjs');
const Dotenv = require('dotenv-webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const Path = require('path');

const baseUrl = '/';

module.exports = (env = {}, options = {}) => {
    // Respect the mode supplied by webpack CLI: --mode development/production.
    const mode = options.mode || env.mode || 'development';
    const isDevelopment = mode === 'development';
    const isProduction = mode === 'production';

    const webpackConfigAlias = WebpackUtil.webpackLibraryAliasConfiguration(['e-ui-react']);

    const plugins = [
        new Dotenv({
            path: Path.resolve(
                __dirname,
                isDevelopment ? '.env.development' : '.env.production'
            ),
            // Keep missing .env files from preventing a build. Environment variables
            // supplied by the build environment can still be used.
            allowEmptyValues: true,
        }),

        new HTMLWebpackPlugin({
            template: Path.resolve(__dirname, 'public', 'index.html'),
            filename: 'index.html',
            inject: 'body',
        }),

        new CopyWebpackPlugin({
            patterns: [
                {
                    from: Path.resolve(__dirname, 'public', 'assets'),
                    to: 'assets',
                    noErrorOnMissing: true,
                    globOptions: { dot: true },
                },
                {
                    from: Path.resolve(__dirname, 'public', '.htaccess'),
                    to: '.htaccess',
                    noErrorOnMissing: true,
                },
                {
                    from: Path.resolve(__dirname, 'nexus'),
                    to: 'nexus',
                    noErrorOnMissing: true,
                    globOptions: { dot: true },
                },
            ],
        }),
    ];

    // Obfuscation is intentionally limited to production builds. It increases
    // build time and does not replace server-side security or secret management.
    if (isProduction) {
        plugins.push(
            new WebpackObfuscator(
                {
                    compact: true,
                    controlFlowFlattening: false,
                    deadCodeInjection: false,
                    stringArray: true,
                    rotateStringArray: true,
                },
                []
            )
        );
    }

    return {
        mode,

        entry: Path.resolve(__dirname, 'src', 'index.js'),

        output: {
            path: Path.resolve(__dirname, 'dist'),
            // Keep the entry bundle named main.js while giving split vendor/other
            // initial chunks their own filenames. A fixed 'main.js' here
            // makes every initial chunk target the same asset.
            filename: '[name].js',
            chunkFilename: 'chunks/[name].[contenthash:8].js',
            assetModuleFilename: 'assets/images/[name].[contenthash:8][ext]',
            publicPath: baseUrl,
            clean: true,
        },

        performance: {
            hints: isProduction ? 'warning' : false,
            maxAssetSize: 512000,
            maxEntrypointSize: 512000,
        },

        devtool: isDevelopment ? 'eval-source-map' : false,

        module: {
            rules: [
                {
                    test: /\.txt$/i,
                    use: 'raw-loader',
                },
                {
                    // Webpack 5 asset modules replace the older file-loader.
                    test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
                    type: 'asset/resource',
                },
                {
                    test: /\.css$/i,
                    use: ['style-loader', 'css-loader'],
                },
                {
                    test: /\.s[ac]ss$/i,
                    use: ['style-loader', 'css-loader', 'sass-loader'],
                },
                {
                    test: /\.m?js$/,
                    exclude: /node_modules/,
                    use: {
                        loader: 'babel-loader',
                        options: {
                            presets: [
                                '@babel/preset-env',
                                ['@babel/preset-react', { runtime: 'automatic' }],
                            ],
                        },
                    },
                },
            ],
        },

        plugins,

        optimization: {
            splitChunks: {
                chunks: 'all',
            },
        },

        resolve: {
            // Keep this setting if e-ui-react is linked locally with npm link.
            symlinks: false,
            extensions: ['.js', '.jsx', '.mjs', '.json'],
            alias: {
                ...webpackConfigAlias,
                '@Assets': Path.resolve(__dirname, 'public', 'assets'),
                '@Components': Path.resolve(__dirname, 'src', 'components'),
                '@Config': Path.resolve(__dirname, 'src', 'config'),
                '@Enums': Path.resolve(__dirname, 'src', 'enums'),
                '@Hooks': Path.resolve(__dirname, 'src', 'hooks'),
                '@Pages': Path.resolve(__dirname, 'src', 'pages'),
                '@Templates': Path.resolve(__dirname, 'src', 'templates'),
                '@Utils': Path.resolve(__dirname, 'src', 'utils'),

                // Helps prevent multiple React instances when e-ui-react is linked.
                react: Path.resolve(__dirname, 'node_modules', 'react'),
            },
        },

        devServer: {
            historyApiFallback: true,
            port: 7051,
            hot: true,
            static: {
                directory: Path.resolve(__dirname, 'public'),
            },
        },
    };
};

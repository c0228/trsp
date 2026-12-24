
const HTMLWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const Dotenv = require('dotenv-webpack');
const Path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const WebpackUtil = require('./config/webpack.utils.cjs');

const webpackConfigAlias =
    WebpackUtil.webpackLibraryAliasConfiguration(['e-ui-react']);

const webpackAliasInfo = {
    '@Assets': Path.resolve(__dirname, 'public/assets'),

    // Main Module
    '@MainComponents': Path.resolve(__dirname, 'src/main/components'),
    '@MainConfig': Path.resolve(__dirname, 'src/main/config'),
    '@MainEnums': Path.resolve(__dirname, 'src/main/enums'),
    '@MainHooks': Path.resolve(__dirname, 'src/main/hooks'),
    '@MainPages': Path.resolve(__dirname, 'src/main/pages'),
    '@MainTemplates': Path.resolve(__dirname, 'src/main/templates'),
    '@MainUtils': Path.resolve(__dirname, 'src/main/utils'),
    '@MainStaticData': Path.resolve(__dirname, 'src/main/static-data'),

    // Admin Module
    '@AdminComponents': Path.resolve(__dirname, 'src/admin/components'),
    '@AdminConfig': Path.resolve(__dirname, 'src/admin/config'),
    '@AdminPages': Path.resolve(__dirname, 'src/admin/pages'),
    '@AdminTemplates': Path.resolve(__dirname, 'src/admin/templates'),
    '@AdminStaticData': Path.resolve(__dirname, 'src/admin/static-data'),

    // Linked React library
    react: Path.resolve(__dirname, 'node_modules/react'),
};

const baseUrl = '/';

const createTargetConfig = (
    {
        targetName,
        defaultBuildType,
        entry,
        outputPath,
        port,
        extraCopyPatterns = [],
    },
    env = {},
    options = {}
) => {

    const isDevelopment = options.mode === 'development';

    const buildType = (env && env.buildType) || defaultBuildType;

    const styleHandler = isDevelopment
        ? 'style-loader'
        : MiniCssExtractPlugin.loader;

    const copyPatterns = [
        {
            from: Path.join(__dirname, 'public/fonts'),
            to: Path.join(outputPath, 'fonts'),
            globOptions: {
                dot: true,
                ignore: ['**/.DS_Store'],
            },
            noErrorOnMissing: true,
        },
        ...extraCopyPatterns,
    ];

    const plugins = [
        new Dotenv({
            path: Path.resolve(
                __dirname,
                `env/${buildType}/.env.${isDevelopment ? 'development' : 'production'}`
            ),
            systemvars: true,
            allowEmptyValues: true,
        }),

        new HTMLWebpackPlugin({
            template: Path.resolve(__dirname, 'public/index.html'),
            filename: 'index.html',
            inject: 'body',
        }),

        new CopyWebpackPlugin({
            patterns: copyPatterns,
        }),
    ];

    if (!isDevelopment) {
        plugins.push(
            new MiniCssExtractPlugin({
                filename: '[name].[contenthash].css',
                chunkFilename: '[id].[contenthash].css',
            })
        );
    }

    return {
        name: targetName,

        mode: isDevelopment ? 'development' : 'production',

        devtool: isDevelopment
            ? 'eval-cheap-module-source-map'
            : false,

        performance: {
            hints: isDevelopment ? false : 'warning',
            maxAssetSize: 512000,
            maxEntrypointSize: 512000,
        },

        entry,

        output: {
            path: outputPath,
            filename: isDevelopment
                ? '[name].bundle.js'
                : '[name].[contenthash].bundle.js',
            chunkFilename: isDevelopment
                ? '[name].chunk.js'
                : '[name].[contenthash].chunk.js',
            assetModuleFilename: 'assets/[name].[hash][ext]',
            publicPath: baseUrl,

            // Cleaning is handled by npm run clean.
            // Never let one application delete the other.
            clean: false,
        },

        module: {
            rules: [
                {
                    test: /\.txt$/i,
                    type: 'asset/source',
                },
                {
                    test: /\.(png|jpe?g|gif|webp|svg|ico)$/i,
                    type: 'asset/resource',
                },
                {
                    test: /\.(woff2?|eot|ttf|otf)$/i,
                    type: 'asset/resource',
                    generator: {
                        filename: 'fonts/[name].[hash][ext]',
                    },
                },
                {
                    test: /\.css$/i,
                    use: [styleHandler, 'css-loader'],
                },
                {
                    test: /\.s[ac]ss$/i,
                    use: [styleHandler, 'css-loader', 'sass-loader'],
                },
                {
                    test: /\.(m?js|jsx)$/i,
                    exclude: /node_modules/,
                    use: [
                        {
                            loader: 'babel-loader',
                            options: {
                                cacheDirectory: true,
                                presets: [
                                    '@babel/preset-env',
                                    ['@babel/preset-react', {
                                        runtime: 'automatic',
                                    }],
                                ],
                            },
                        },
                    ],
                },
            ],
        },

        plugins,

        optimization: {
            splitChunks: {
                chunks: 'all',
            },
            runtimeChunk: isDevelopment ? false : 'single',
        },

        resolve: {
            symlinks: false,
            extensions: ['.js', '.jsx', '.mjs', '.json'],
            alias: Object.assign(
                {},
                webpackConfigAlias,
                webpackAliasInfo
            ),
        },

        devServer: {
            historyApiFallback: true,
            port,
            hot: true,
            open: false,
            static: {
                directory: Path.resolve(__dirname, 'public'),
            },
        },
    };
};

const targets = {

    // Main Website
    main: {
        targetName: 'main',
        defaultBuildType: 'main',
        entry: './src/main/index.js',
        outputPath: Path.resolve(__dirname, 'dist'),
        port: 7051,

        extraCopyPatterns: [
            {
                from: Path.join(__dirname, 'public/assets'),
                to: Path.join(__dirname, 'dist/assets'),
                globOptions: {
                    dot: true,
                    ignore: ['**/.DS_Store'],
                },
                noErrorOnMissing: true,
            },
            {
                from: Path.join(__dirname, 'public/.htaccess'),
                to: Path.join(__dirname, 'dist'),
                noErrorOnMissing: true,
            },
            {
                from: Path.join(__dirname, 'public/robots.txt'),
                to: Path.join(__dirname, 'dist'),
                noErrorOnMissing: true,
            },
            {
                from: Path.join(__dirname, 'public/sitemaps'),
                to: Path.join(__dirname, 'dist/sitemaps'),
                globOptions: {
                    dot: true,
                    ignore: ['**/.DS_Store'],
                },
                noErrorOnMissing: true,
            },
            {
                from: Path.join(__dirname, 'nexus'),
                to: Path.join(__dirname, 'dist/nexus'),
                globOptions: {
                    dot: true,
                    ignore: ['**/.DS_Store'],
                },
                noErrorOnMissing: true,
            },
        ],
    },

    // Admin Panel
    admin: {
        targetName: 'admin',
        defaultBuildType: 'admin',
        entry: './src/admin/index.js',
        outputPath: Path.resolve(__dirname, 'dist/admin'),
        port: 7054,

        extraCopyPatterns: [
            {
                from: Path.join(__dirname, 'public/admin-assets'),
                to: Path.join(__dirname, 'dist/admin/assets'),
                globOptions: {
                    dot: true,
                    ignore: ['**/.DS_Store'],
                },
                noErrorOnMissing: true,
            },
            {
                from: Path.join(__dirname, 'public/.htaccess'),
                to: Path.join(__dirname, 'dist/admin'),
                noErrorOnMissing: true,
            },
        ],
    },
};

module.exports = (env = {}, options = {}) => {

    const selectedTarget = env && env.target;

    if (selectedTarget) {
        if (!targets[selectedTarget]) {
            throw new Error(`Unknown webpack target: ${selectedTarget}`);
        }

        return createTargetConfig(
            targets[selectedTarget],
            env,
            options
        );
    }

    if (options.mode === 'development') {
        return createTargetConfig(
            targets.main,
            env,
            options
        );
    }

    return [
        createTargetConfig(targets.main, env, options),
        createTargetConfig(targets.admin, env, options),
    ];
};

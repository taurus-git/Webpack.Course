import path from 'path';
import webpack, { Configuration } from "webpack";
import { BuildOptions, isDev, isProd } from "./types/types";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";

export function buildPlugins( options: BuildOptions ): Configuration['plugins'] {
    const { paths, mode, platform, analyzer } = options;
    const dev = isDev( mode );
    const prod = isProd( mode );

    const commonPlugins: Configuration['plugins'] = [
        new HtmlWebpackPlugin( {
            template: paths.html,
            favicon: path.resolve( paths.public, 'favicon.ico' ),
        } ),
        new webpack.DefinePlugin( {
            __PLATFORM__: JSON.stringify( platform ),
            __ENV__: JSON.stringify( mode ),
        } ),
    ];

    const devPlugins = dev ? [
        new webpack.ProgressPlugin(),
        // Проверка типов в отдельном процессе (ошибки будут в терминале),
        // сборка не нарушается, сборка будет быстрее
        new ForkTsCheckerWebpackPlugin(),
        new ReactRefreshWebpackPlugin(),
    ] : [];

    const prodPlugins = prod ? [
        new MiniCssExtractPlugin( {
            filename: 'css/[name].[contenthash:8].css',
            chunkFilename: 'css/[name].[contenthash:8].css'
        } ),
        new CopyPlugin( {
            patterns: [
                {
                    from: path.resolve( paths.public, 'locales' ),
                    to: path.resolve( paths.output, 'locales' ),
                },
            ],
        } ),
    ] : [];

    const analyzerPlugin = analyzer ? [
        new BundleAnalyzerPlugin(),
    ] : [];

    return [
        ...commonPlugins,
        ...devPlugins,
        ...prodPlugins,
        ...analyzerPlugin,
    ];
}

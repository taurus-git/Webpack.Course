import { ModuleOptions } from "webpack";
import { BuildOptions, isDev } from "./types/types";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import ReactRefreshTypeScript from "react-refresh-typescript";
import { babelLoaderOptions } from "./babel/buildBabelLoader";

export function buildLoaders( options: BuildOptions ): ModuleOptions['rules'] {
    const { mode } = options;
    const dev = isDev( mode );

    const cssLoaderWithModules = {
        loader: "css-loader",
        options: {
            modules: {
                localIdentName: dev ? '[path][name]__[local]' : '[hash:base64:8]',
            }
        },
    };

    const assetLoader = {
        test: /\.(png|jpg|jpeg|gif)$/i, // здесь удаляем формат svg
        type: 'asset/resource',
    };

    const svgrLoader = { // SVG into React components
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        use: [
            {
                loader: '@svgr/webpack',
                options: {
                    icon: true,
                }
            }
        ],
    };

    const scssLoader = {
        test: /\.s[ac]ss$/i,
        use: [
            // порядок важен
            dev ? 'style-loader' : MiniCssExtractPlugin.loader,
            cssLoaderWithModules,
            "sass-loader",
        ],
    };

    /*const tsLoader = {  // ts-loader умеет работать с JSX
        // Если бы не использовали ts, нужен был бы babel-loader
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
    };*/

    const tsLoader = {
        test: /\.tsx?$/,
        use: [
            {
                loader: 'ts-loader',
                options: {
                    transpileOnly: dev,
                    getCustomTransformers: () => ({
                        before: [ dev && ReactRefreshTypeScript() ].filter( Boolean ),
                    }),
                }
            }
        ]
    };

    const babelLoader = babelLoaderOptions( options );

    return [
        assetLoader,
        svgrLoader,
        scssLoader,
        //tsLoader,
        babelLoader,
    ];
}

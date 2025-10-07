import { BuildOptions, isDev, isProd } from "../types/types";
import { removeDateTestIdBabelPlugin } from "./removeDateTestIdBabelPlugin";

export function babelLoaderOptions( options: BuildOptions ) {
    const { mode } = options;
    const dev = isDev( mode );
    const prod = isProd( mode );
    const plugins = [];

    if ( prod ) {
        plugins.push( [
            removeDateTestIdBabelPlugin,
            {
                props: [ 'data-testid' ],
            }
        ] );
    }

    return {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
            loader: "babel-loader",
            options: {
                presets: [
                    '@babel/preset-env',
                    '@babel/preset-typescript',
                    [ '@babel/preset-react', {
                        runtime: dev ? 'automatic' : 'classic',
                    } ],
                ],
                plugins: plugins.length ? plugins : undefined,
            }
        }
    }
}

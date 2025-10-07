import path from 'path';
import webpack from 'webpack';
import { buildWebpack } from "./config/build/buildWebpack";
import { BuildMode, BuildPath, BuildPlatform, MODE, PLATFORM } from "./config/build/types/types";

interface EnvVariables {
    mode?: BuildMode;
    port?: number;
    platform?: BuildPlatform;
    analyzer?: boolean;
}

export default ( env: EnvVariables ) => {
    const paths: BuildPath = {
        output: path.resolve( __dirname, 'build' ),
        entry: path.resolve( __dirname, 'src', 'index.tsx' ),
        html: path.resolve( __dirname, 'public', 'index.html' ),
        public: path.resolve( __dirname, 'public' ),
        src: path.resolve( __dirname, 'src' ),
    };

    const config: webpack.Configuration = buildWebpack( {
        mode: env.mode ?? MODE.DEV,
        port: env.port ?? 3000,
        platform: env.platform ?? PLATFORM.DESKTOP,
        analyzer: env.analyzer ?? false,
        paths,
    } );

    config.watchOptions = {
        ignored: /node_modules/, // не следить за node_modules
        poll: 1000,              // включаем polling, чтобы избежать EMFILE. Для macOS (особенно на M1/M2)
    };

    return config;
}

import webpack from "webpack";
import { buildDevServer } from "./buildDevServer";
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildResolvers } from "./buildResolvers";
import { BuildOptions, isDev } from "./types/types";

export function buildWebpack( options: BuildOptions ): webpack.Configuration {
    const { port, paths, mode } = options;
    const dev = isDev( mode );

    return {
        mode: mode ?? 'development',
        entry: paths.entry,  // путь до входного файла, точка входа в приложение
        output: { // куда происходит сборка
            filename: '[name].[contenthash].js',
            path: paths.output,
            clean: true, // удаляет файлы в папке build
        },
        plugins: buildPlugins( options ),
        module: { // как-то обрабатывают файлы с разными разсшинениями
            rules: buildLoaders( options ),
        },
        resolve: buildResolvers( options ),
        devtool: dev ? 'eval-cheap-module-source-map' : 'source-map',
        devServer: dev ? buildDevServer( options ) : undefined,
    }
}

import { Configuration } from "webpack";
import { BuildOptions } from "./types/types";

export function buildResolvers(options: BuildOptions): Configuration['resolve'] {
    return {
        extensions: ['.tsx', '.ts', '.js'], // указали resolving расширений файлов с исходным кодом
        alias: {
            "@": options.paths.src,
        },
    }
}

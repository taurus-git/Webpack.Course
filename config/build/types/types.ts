export interface BuildPath {
    entry: string;
    html: string;
    public: string;
    output: string;
    src: string;
}

export const MODE = {
    DEV: 'development',
    PROD: 'production',
} as const;

export type BuildMode = typeof MODE[keyof typeof MODE];

export const isDev = ( mode: BuildMode ) => mode === MODE.DEV;
export const isProd = ( mode: BuildMode ) => mode === MODE.PROD;

export const PLATFORM = {
    MOBILE: 'mobile',
    DESKTOP: 'desktop',
} as const;

export type BuildPlatform = typeof PLATFORM[keyof typeof PLATFORM];

export interface BuildOptions {
    port: number;
    paths: BuildPath;
    mode: BuildMode;
    platform: BuildPlatform;
    analyzer?: boolean;
}

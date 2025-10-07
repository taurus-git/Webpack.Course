declare module '*.module.scss' {
    const classes: { [key: string]: string };
    export = classes;
}

declare module '*.png' {
    const value: string;
    export default value;
}

declare module '*.jpg' {
    const value: string;
    export default value;
}

declare module '*.jpeg' {
    const value: string;
    export default value;
}

declare module '*.gif' {
    const value: string;
    export default value;
}

declare module '*.webp' {
    const value: string;
    export default value;
}

declare module '*.svg' {
    import { FC, SVGProps } from 'react'
    const content: FC<SVGProps<SVGElement>>
    export default content
}

declare module '*.svg?url' {
    const content: any
    export default content
}

declare const __PLATFORM__: 'mobile' | 'desktop'; // get a lot of errors using BuildPlatform or PLATFORM.MOBILE
declare const __ENV__: 'development' | 'production'; // get a lot of errors using TS const

// Ambient module declarations so TypeScript accepts side-effect CSS imports.
// Next.js compiles CSS via Webpack/Turbopack; types are needed only for the editor.
declare module '*.css'

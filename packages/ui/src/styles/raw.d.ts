/** Lets the contrast test read the stylesheets as text. */
declare module '*.css?raw' {
  const source: string;
  export default source;
}

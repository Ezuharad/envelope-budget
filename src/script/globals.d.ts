// Names the Scriptable side has that the type checker can't know about.

/** The page's bundled code, put in by the build (scripts/build.js). */
declare const __PAGE_JS__: string;
/** The build stamp, e.g. "57 · 3f9a2c1", put in by the build. */
declare const __BUILD__: string;
/** The public keys releases must be signed with (base64), put in by the build. */
declare const __RELEASE_KEYS__: { ed25519: string, slhdsa: string };

/** CSS files are imported as text. */
declare module "*.css" {
  const text: string;
  export default text;
}

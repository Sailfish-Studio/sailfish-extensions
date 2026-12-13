/**
 * @fileoverview Transpiles TypeScript to JavaScript.
 *
 * Under Node we use the built-in type stripping (node:module stripTypeScriptTypes).
 * Bun's node:module shim does not implement it, so under Bun we fall back to
 * Bun.Transpiler, which also supports type stripping for .ts sources.
 */

/** @type {((code: string, options?: {mode?: string}) => string) | null} */
let nativeStrip = null;
try {
  const nodeModule = await import("node:module");
  if (typeof nodeModule.stripTypeScriptTypes === "function") {
    nativeStrip = nodeModule.stripTypeScriptTypes;
  }
} catch {
  // Bun: node:module does not export stripTypeScriptTypes.
}

const bunTranspiler =
  typeof globalThis.Bun !== "undefined"
    ? new globalThis.Bun.Transpiler({ loader: "ts" })
    : null;

/**
 * @param {string} tsCode TypeScript code
 * @returns {string} JavaScript code
 */
/**
 * The build reads extension metadata (`// Name:`, `// ID:`, ...) from the file
 * header, so the leading comment block has to survive transpilation. Bun's
 * transpiler drops comments, so re-attach the header afterwards.
 * @param {string} code TypeScript source
 * @returns {string}
 */
const leadingComments = (code) => {
  const match = code.match(
    /^(?:\s*(?:(?:\/\/[^\n]*\n)|(?:\/\*[\s\S]*?\*\/\s*\n)))+/
  );
  return match ? match[0] : "";
};

const keepHeader = (tsCode, jsCode) => {
  const header = leadingComments(tsCode);
  if (header && !jsCode.startsWith(header)) {
    return header + jsCode;
  }
  return jsCode;
};

const transpileTypeScript = (tsCode) => {
  if (nativeStrip) {
    return keepHeader(tsCode, nativeStrip(tsCode, { mode: "strip" }));
  }
  if (bunTranspiler) {
    return keepHeader(tsCode, bunTranspiler.transformSync(tsCode));
  }
  throw new Error(
    "No TypeScript transpiler available: run this script with Node 22.13+ or Bun"
  );
};

export default transpileTypeScript;

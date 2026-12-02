import MarkdownIt from "markdown-it";

//#region src/mathjax.d.mts

import * as import_mathxyjax3 from "mathxyjax3";
//#endregion
//#region src/index.d.ts
type MathjaxOptions = mathjax_d_exports.MathJaxOptions;
type MathjaxPluginFn = MarkdownIt.PluginWithOptions<MathjaxOptions>;
type MathjaxPlugin = MathjaxPluginFn & {
  default: MathjaxPluginFn;
};
declare const plugin: MathjaxPlugin;
//#endregion
export { plugin as default };
import MarkdownIt from "markdown-it";
import { MathJaxOptions } from "mathxyjax3";

//#region src/index.d.ts
type MathjaxOptions = MathJaxOptions;
type MathjaxPluginFn = MarkdownIt.PluginWithOptions<MathjaxOptions>;
type MathjaxPlugin = MathjaxPluginFn & {
  default: MathjaxPluginFn;
};
declare const plugin: MathjaxPlugin;
export = plugin;
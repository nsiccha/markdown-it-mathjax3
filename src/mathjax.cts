import { deasync } from "@se-oss/deasync";
import util from "node:util";
const import_ = deasync(util.callbackify((path: string) => import(path)));
export const { createTex2Svg, tex2svgHtml } = import_(
  "mathxyjax3",
) as typeof import("mathxyjax3");
export type { MathJaxOptions } from "mathxyjax3";

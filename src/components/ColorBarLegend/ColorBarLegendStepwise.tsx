/*
 * Copyright (c) 2019-2026 by xcube team and contributors
 * Permissions are hereby granted under the terms of the MIT License:
 * https://opensource.org/licenses/MIT.
 */

import { CssColorRecord } from "@/model/colorBar";
import { getLabelForValue } from "@/util/label";
import ColorBarLegendDiscrete from "./ColorBarLegendDiscrete";
import ColorBarLegendScalable, {
  ColorBarLegendScalableProps,
} from "./ColorBarLegendScalable";

export default function ColorBarLegendStepwise(
  props: ColorBarLegendScalableProps,
) {
  const { variableColorBar, variableColorBarMinMax, onOpenColorBarEditor } =
    props;
  const categories: CssColorRecord[] = variableColorBar.colorRecords || [];
  if (categories.length < 2) {
    return null;
  }
  const [min, max] = variableColorBarMinMax;
  const first = categories[0].value;
  const span = categories[categories.length - 1].value - first;
  const valueAt = (value: number) => {
    const t = (value - first) / span;
    if (t === 0) return min;
    if (t === 1) return max;
    return min + t * (max - min);
  };
  // The final record supplies the upper boundary, not another color.
  const entries = categories.slice(0, -1).map((category, index) => {
    const bounds = [
      valueAt(category.value),
      valueAt(categories[index + 1].value),
    ]
      .sort((a, b) => a - b)
      .map((value) => getLabelForValue(value));
    const interval = bounds.join(" – ");
    return {
      color: category.color,
      label: category.label ? `${category.label} (${interval})` : interval,
    };
  });
  return (
    <ColorBarLegendScalable {...props}>
      <ColorBarLegendDiscrete
        entries={entries}
        onOpenColorBarEditor={onOpenColorBarEditor}
      />
    </ColorBarLegendScalable>
  );
}

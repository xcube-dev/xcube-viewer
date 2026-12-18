/*
 * Copyright (c) 2019-2026 by xcube team and contributors
 * Permissions are hereby granted under the terms of the MIT License:
 * https://opensource.org/licenses/MIT.
 */

import { CssColorRecord } from "@/model/colorBar";
import ColorBarLegendDiscrete from "./ColorBarLegendDiscrete";

export interface ColorBarLegendCategoricalProps {
  categories?: CssColorRecord[];
  onOpenColorBarEditor: () => void;
}

export default function ColorBarLegendCategorical({
  categories,
  onOpenColorBarEditor,
}: ColorBarLegendCategoricalProps) {
  if (!categories || categories.length === 0) {
    return null;
  }
  const entries = categories.map((category, index) => ({
    color: category.color,
    label: `${category.label || `Category ${index + 1}`} (${category.value})`,
  }));
  return (
    <ColorBarLegendDiscrete
      entries={entries}
      onOpenColorBarEditor={onOpenColorBarEditor}
    />
  );
}

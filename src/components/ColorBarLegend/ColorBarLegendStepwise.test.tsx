/*
 * Copyright (c) 2019-2026 by xcube team and contributors
 * Permissions are hereby granted under the terms of the MIT License:
 * https://opensource.org/licenses/MIT.
 */

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import ColorBarLegendStepwise from "./ColorBarLegendStepwise";
import type { ColorBarLegendScalableProps } from "./ColorBarLegendScalable";

afterEach(cleanup);

const props: ColorBarLegendScalableProps = {
  variableColorBar: {
    baseName: "steps",
    type: "stepwise",
    isAlpha: false,
    isReversed: false,
    colorRecords: [
      { value: 0, color: "blue", label: "Low" },
      { value: 0.5, color: "red", label: "High" },
      { value: 1, color: "green" },
    ],
  },
  variableColorBarName: "steps",
  variableColorBarMinMax: [1, 100],
  variableColorBarNorm: "lin",
  variableOpacity: 1,
  updateVariableColorBar: () => undefined,
  onOpenColorBarEditor: () => undefined,
};

describe("stepwise legend normalization", () => {
  it("shows a midpoint of 50.5 for a linear range of 1–100", () => {
    const { getByText } = render(
      <ColorBarLegendStepwise {...props} variableColorBarNorm="lin" />,
    );
    expect(getByText("Low (1 – 50.5)")).toBeInTheDocument();
    expect(getByText("High (50.5 – 100)")).toBeInTheDocument();
  });

  it("shows a midpoint of 10 for a logarithmic range of 1–100", () => {
    const { getByText } = render(
      <ColorBarLegendStepwise {...props} variableColorBarNorm="log" />,
    );
    expect(getByText("Low (1 – 10)")).toBeInTheDocument();
    expect(getByText("High (10 – 100)")).toBeInTheDocument();
  });

  it("updates intervals when the active normalization changes", () => {
    const { getByText, queryByText, rerender } = render(
      <ColorBarLegendStepwise {...props} />,
    );
    expect(getByText("Low (1 – 50.5)")).toBeInTheDocument();
    rerender(<ColorBarLegendStepwise {...props} variableColorBarNorm="log" />);
    expect(getByText("Low (1 – 10)")).toBeInTheDocument();
    expect(queryByText("Low (1 – 50.5)")).not.toBeInTheDocument();
  });
});

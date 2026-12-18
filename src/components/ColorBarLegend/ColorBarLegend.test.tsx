/*
 * Copyright (c) 2019-2026 by xcube team and contributors
 * Permissions are hereby granted under the terms of the MIT License:
 * https://opensource.org/licenses/MIT.
 */

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import ColorBarLegend from "./ColorBarLegend";
import type { ColorMapType } from "@/model/colorBar";

afterEach(cleanup);

const records = [
  { value: 0, color: "blue", label: "Low" },
  { value: 0.25, color: "red" },
  { value: 1, color: "green", label: "Upper boundary" },
];

function legend(type: ColorMapType) {
  return (
    <ColorBarLegend
      datasetTitle={null}
      variableName="test"
      variableTitle="Test"
      variableUnits="1"
      variableColorBar={{
        baseName: "test",
        type,
        colorRecords: records,
        isAlpha: false,
        isReversed: false,
      }}
      variableColorBarName="test"
      variableColorBarMinMax={[10, 50]}
      variableColorBarNorm="lin"
      variableOpacity={1}
      updateVariableColorBar={() => undefined}
      colorBars={{ groups: [], images: {}, customColorMaps: {} }}
      userColorBars={[]}
      addUserColorBar={() => undefined}
      removeUserColorBar={() => undefined}
      updateUserColorBar={() => undefined}
      updateUserColorBars={() => undefined}
      storeSettings={() => undefined}
    />
  );
}

describe("color bar legend composition", () => {
  it("shows categorical labels and values without a range or canvas", () => {
    const { getByText, queryByText, container } = render(legend("categorical"));
    expect(getByText("Low (0)")).toBeInTheDocument();
    expect(getByText("Category 2 (0.25)")).toBeInTheDocument();
    expect(getByText("Upper boundary (1)")).toBeInTheDocument();
    expect(queryByText("10")).not.toBeInTheDocument();
    expect(container.querySelector("canvas")).toBeNull();
  });

  it("shows step intervals with their colors and keeps the range editor accessible", () => {
    const { getByText, queryByText, container, getByLabelText } = render(
      legend("stepwise"),
    );
    expect(getByText("Low (10 – 20)").previousElementSibling).toHaveStyle({
      backgroundColor: "rgb(0, 0, 255)",
    });
    expect(getByText("20 – 50").previousElementSibling).toHaveStyle({
      backgroundColor: "rgb(255, 0, 0)",
    });
    expect(queryByText(/Upper boundary/)).not.toBeInTheDocument();
    expect(container.querySelector("canvas")).toBeNull();
    fireEvent.click(getByText("10"));
    expect(getByLabelText("Minimum")).toHaveValue("10");
    expect(getByLabelText("Maximum")).toHaveValue("50");
  });

  it("renders a canvas and range labels for continuous color maps", () => {
    const html = renderToStaticMarkup(legend("continuous"));
    const container = document.createElement("div");
    container.innerHTML = html;

    expect(container.querySelector("canvas")).not.toBeNull();
    expect(container).toHaveTextContent("10");
    expect(container).toHaveTextContent("50");
  });
});

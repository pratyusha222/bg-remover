import React from "react";
import { TEXT_STYLES, applyTextStyle, addTypographyPair } from "./textStyles";
const TextStylesPanel = ({ canvas, selected }) => {
  return (
    <div className="text-styles-panel">
      <h3>Text Styles</h3>

      <div className="color-picker">
        <label>Fill: </label>
        <input
          type="color"
          onChange={(e) => {
            if (selected) {
              selected.set("fill", e.target.value);
              if (canvas) canvas.renderAll();
            }
          }}
        />
      </div>

      {TEXT_STYLES.map((preset) => (
        <button
          key={preset.id}
          className="style-btn"
          onClick={() =>
            preset.type === "pair"
              ? addTypographyPair(canvas, preset)
              : applyTextStyle(canvas, selected, preset)
          }
        >
          {preset.name}
        </button>
      ))}
    </div>
  );
};

export default TextStylesPanel;

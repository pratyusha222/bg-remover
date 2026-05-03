export const TEXT_STYLES = [
  {
    id: "style1",
    name: "Bold Title",
    style: {
      fontSize: 48,
      fontWeight: "bold",
      fill: "#000",
    },
  },
  {
    id: "style2",
    name: "Minimal Subtitle",
    style: {
      fontSize: 24,
      fontWeight: "normal",
      fill: "#555",
      opacity: 0.9
    },
  },
  {
    id: "style3",
    name: "Outline Text",
    style: {
      fontSize: 40,
      stroke: "#000",
      strokeWidth: 2,
      fill: "white",
    },
  },
  {
    id: "style4",
    name: "Shadow Text",
    style: {
      fontSize: 42,
      fill: "#000",
      shadow: {
        color: "rgba(0,0,0,0.4)",
        blur: 10,
        offsetX: 5,
        offsetY: 5,
      },
    },
  },
  {
    id: "style5",
    name: "Glow Text",
    style: {
      fontSize: 44,
      fill: "#ffffff",
      shadow: {
        color: "#00d4ff",
        blur: 20,
      },
    },
  }
];

export const applyTextStyle = (canvas, object, preset) => {
  if (!object || object.type !== "textbox") return;

  // Apply normal styles
  if (preset.style) {
    Object.keys(preset.style).forEach((key) => {
      object.set(key, preset.style[key]);
    });
  }

  // Apply gradient
  if (preset.gradient) {
    object.set("fill", new fabric.Gradient({
      type: "linear",
      gradientUnits: "percentage",
      coords: { x1: 0, y1: 0, x2: 1, y2: 0 },
      colorStops: preset.gradient.colors.map((c, i) => ({
        offset: i / (preset.gradient.colors.length - 1),
        color: c
      }))
    }));
  }

  canvas.renderAll();
};

export const addTypographyPair = (canvas, preset) => {
  const heading = new fabric.Textbox(preset.heading.text, preset.heading.style);
  const subtitle = new fabric.Textbox(preset.subtitle.text, preset.subtitle.style);

  subtitle.top = heading.top + heading.height + 10;

  canvas.add(heading);
  canvas.add(subtitle);
  canvas.renderAll();
};

import React, { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";

export default function TemplateEditor() {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);

  useEffect(() => {
    const c = new fabric.Canvas("editorCanvas", {
      height: 600,
      width: 600,
      backgroundColor: "#ffffff",
    });
    setCanvas(c);
  }, []);

  // Add Text
  const addText = () => {
    const text = new fabric.IText("Edit Me", {
      left: 100,
      top: 100,
      fill: "#000",
      fontSize: 28,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
  };

  // Add Image
  const uploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (f) {
      fabric.Image.fromURL(f.target.result, (img) => {
        img.scaleToWidth(300);
        canvas.add(img);
        canvas.renderAll();
      });
    };
    reader.readAsDataURL(file);
  };

  // Change Text Color
  const changeTextColor = (e) => {
    const obj = canvas.getActiveObject();
    if (obj && obj.type === "i-text") {
      obj.set("fill", e.target.value);
      canvas.renderAll();
    }
  };

  // Change Background
  const changeBackground = (e) => {
    canvas.setBackgroundColor(e.target.value, canvas.renderAll.bind(canvas));
  };

  // Download as Image
  const downloadPNG = () => {
    const url = canvas.toDataURL({
      format: "png",
      quality: 1,
    });

    const link = document.createElement("a");
    link.href = url;
    link.download = "template.png";
    link.click();
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* Tools Panel */}
      <div style={{ width: "200px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={addText}>Add Text</button>

        <label>
          Upload Image:
          <input type="file" onChange={uploadImage} />
        </label>

        <label>
          Text Color:
          <input type="color" onChange={changeTextColor} />
        </label>

        <label>
          Background:
          <input type="color" onChange={changeBackground} />
        </label>

        <button onClick={downloadPNG}>Download PNG</button>
      </div>

      {/* Canvas Area */}
      <canvas
        id="editorCanvas"
        ref={canvasRef}
        style={{ border: "1px solid black", borderRadius: "8px" }}
      ></canvas>
    </div>
  );
}

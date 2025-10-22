import React, { useEffect, useRef, useState } from "react";
import grapesjs from "grapesjs";
import 'grapesjs/dist/css/grapes.min.css';
import './GrapesEditor.css'; // 👈 we'll define styles here
import { motion } from "framer-motion";

const PRIMARY_COLOR = "#02343F"; // Dark teal/navy
const SECONDARY_COLOR = "#F0EDCC"; // Light cream

const GrapesEditor: React.FC = () => {
  const editorRef = useRef<any>(null);
  const [_loading, setLoading] = useState(true);

  useEffect(() => {
    if (editorRef.current) editorRef.current.destroy();

    const editor = grapesjs.init({
      container: "#gjs",
      height: "100vh",
      width: "100%",
      storageManager: false,
      blockManager: { appendTo: "#blocks" },
      canvas: {
        styles: [
          `
          body {
            background-color: ${SECONDARY_COLOR};
            font-family: 'Roboto', sans-serif;
            margin: 0;
            padding: 0;
          }

          .canvas-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            width: 100%;
            min-height: 100vh;
          }

          .custom-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 28px rgba(2, 52, 63, 0.2);
          }

          @media (max-width: 600px) {
            .custom-card {
              width: 90%;
            }
          }
          `,
        ],
      },
    });

    editor.setComponents('<div class="canvas-wrapper"></div>');

    // Register custom card component
    editor.DomComponents.addType("custom-card", {
      model: {
        defaults: {
          tagName: "div",
          classes: ["custom-card"],
          traits: [
            { type: "text", label: "Title", name: "title", changeProp: true },
            { type: "text", label: "Description", name: "description", changeProp: true },
            { type: "text", label: "Image URL", name: "image", changeProp: true },
            { type: "text", label: "Button Label", name: "buttonLabel", changeProp: true },
            { type: "text", label: "Button URL", name: "buttonUrl", changeProp: true },
          ],
          components: [
            {
              type: "image",
              tagName: "img",
              attributes: { src: "https://via.placeholder.com/300x150" },
              style: {
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "12px 12px 0 0",
                display: "block",
              },
            },
            {
              type: "text",
              tagName: "div",
              attributes: { class: "card-content" },
              style: { padding: "24px" },
              components: [
                {
                  type: "text",
                  tagName: "h2",
                  content: "Card Title",
                  style: {
                    margin: "0 0 12px 0",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: PRIMARY_COLOR,
                  },
                },
                {
                  type: "text",
                  tagName: "p",
                  content: "Card description goes here...",
                  style: {
                    margin: "0 0 20px 0",
                    color: PRIMARY_COLOR,
                    opacity: "0.8",
                    fontSize: "0.95rem",
                    lineHeight: "1.6",
                  },
                },
                {
                  type: "link",
                  tagName: "a",
                  content: "Click Me",
                  attributes: { href: "#" },
                  style: {
                    display: "inline-block",
                    padding: "10px 16px",
                    backgroundColor: SECONDARY_COLOR,
                    color: PRIMARY_COLOR,
                    textDecoration: "none",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 6px rgba(2, 52, 63, 0.2)",
                  },
                },
              ],
            },
          ],
          style: {
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            boxShadow: "0 8px 24px rgba(2, 52, 63, 0.12)",
            width: "380px",
            margin: "20px auto",
            overflow: "hidden",
            transition: "all 0.3s ease",
            border: `2px solid ${SECONDARY_COLOR}`,
          },
        },
        init() {
          this.on("change:title", () => {
            const content = this.components().at(1);
            if (content) content.components().at(0).set("content", this.get("title"));
          });
          this.on("change:description", () => {
            const content = this.components().at(1);
            if (content) content.components().at(1).set("content", this.get("description"));
          });
          this.on("change:image", () => {
            this.components().at(0).set("attributes", { src: this.get("image") });
          });
          this.on("change:buttonLabel", () => {
            const content = this.components().at(1);
            if (content) content.components().at(2).set("content", this.get("buttonLabel"));
          });
          this.on("change:buttonUrl", () => {
            const content = this.components().at(1);
            if (content) content.components().at(2).set("attributes", { href: this.get("buttonUrl") });
          });
        },
      },
      view: {},
    });

    // Add custom block
    editor.BlockManager.add("custom-card-block", {
      label: `
        <div style="text-align: center; padding: 8px;">
          <div style="background: ${PRIMARY_COLOR}; color: ${SECONDARY_COLOR}; padding: 16px; border-radius: 8px; margin-bottom: 8px;">
            <div style="font-size: 24px; margin-bottom: 4px;">📇</div>
            <div style="font-weight: 600;">Custom Card</div>
          </div>
        </div>
      `,
      category: "Custom Components",
      content: { type: "custom-card" },
    });

    editorRef.current = editor;
    setTimeout(() => setLoading(false), 500);

    return () => {
      if (editorRef.current) editorRef.current.destroy();
    };
  }, []);

  const exportHtml = () => {
    if (!editorRef.current) return;
    const html = editorRef.current.getHtml();
    const css = editorRef.current.getCss();
    const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Exported Design</title>
<style>${css}</style>
</head>
<body>${html}</body>
</html>`;
    const blob = new Blob([fullHtml], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "design.html";
    link.click();
  };

  return (
    <div className="editor-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">Components</h2>
        <button className="export-button" onClick={exportHtml}>Export HTML</button>
        {/* {loading && <div className="loading-box">Loading...</div>}/ */}
        <div id="blocks" className="blocks-container"></div>
      </div>

      {/* GrapesJS Editor */}
      <motion.div
        id="gjs"
        className="editor-canvas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};

export default GrapesEditor;

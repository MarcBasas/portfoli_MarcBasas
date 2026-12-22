import { useEffect, useRef, useState } from "react";
import "./LiveEditor.css";

const EditorTopBar = ({ activeTab, setActiveTab }) => (
  <div className="editor-top-bar">
    <div className="tabs" style={{ width: '100%' }}>
      <button
        key="project"
        onClick={() => setActiveTab("project")}
        className={`tab-button ${activeTab === "project" ? "active" : ""}`}
        style={{ width: '100%' }}
      >
        PROJECT
      </button>
    </div>
  </div>
);

const LiveEditorMobile = ({ project }) => {
  const iframeRef = useRef();
  const [activeTab, setActiveTab] = useState("project");
  const [previewKey, setPreviewKey] = useState(0);

  const updateIframe = () => {
    const iframe = iframeRef.current;
    if (!iframe || !project?.files) return;
    
    try {
      const htmlContent = project.files.html || "";
      const cssContent = project.files.css || "";
      const jsContent = project.files.js || "";
      const fullHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 100%; max-width: 100%; overflow-x: hidden; }
img { max-width: 100%; height: auto; }
${cssContent}
</style>
</head>
<body>
${htmlContent}
<script>${jsContent}</script>
</body>
</html>`;
      
      // Usar Blob con encoding UTF-8 explícito para mejor manejo de caracteres especiales
      const blob = new Blob(['\ufeff', fullHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      iframe.src = url;
      
      // Limpiar URL después de cargar
      iframe.onload = () => {
        URL.revokeObjectURL(url);
      };
    } catch (error) {
      console.warn('LiveEditorMobile: Error updating iframe:', error);
    }
  };

  useEffect(() => {
    setActiveTab("project");
  }, [project]);

  useEffect(() => {
    if (activeTab === "project") {
      setPreviewKey((k) => k + 1);
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === "project") {
      updateIframe();
    }
  }, [activeTab, previewKey]);

  return (
    <div className="live-editor-container">
      <EditorTopBar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="editor-wrapper">
        <div className="preview-column" style={{ width: "100%" }}>
          <div className="preview-container">
            <iframe
              ref={iframeRef}
              key={previewKey}
              className={`preview-frame mobile-view`}
              title="Vista previa"
              style={{ pointerEvents: "auto" }}
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveEditorMobile; 
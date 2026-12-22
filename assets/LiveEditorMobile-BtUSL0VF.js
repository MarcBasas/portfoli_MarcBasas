import{r as s,j as t}from"./index-vYdAefQM.js";/* empty css                   */const b=({activeTab:e,setActiveTab:a})=>t.jsx("div",{className:"editor-top-bar",children:t.jsx("div",{className:"tabs",style:{width:"100%"},children:t.jsx("button",{onClick:()=>a("project"),className:`tab-button ${e==="project"?"active":""}`,style:{width:"100%"},children:"PROJECT"},"project")})}),x=({project:e})=>{const a=s.useRef(),[i,c]=s.useState("project"),[n,d]=s.useState(0),m=()=>{const r=a.current;if(!(!r||!(e!=null&&e.files)))try{const o=e.files.html||"",h=e.files.css||"",f=e.files.js||"",v=`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 100%; max-width: 100%; overflow-x: hidden; }
img { max-width: 100%; height: auto; }
${h}
</style>
</head>
<body>
${o}
<script>${f}<\/script>
</body>
</html>`,u=new Blob(["\uFEFF",v],{type:"text/html;charset=utf-8"}),l=URL.createObjectURL(u);r.src=l,r.onload=()=>{URL.revokeObjectURL(l)}}catch(o){console.warn("LiveEditorMobile: Error updating iframe:",o)}};return s.useEffect(()=>{c("project")},[e]),s.useEffect(()=>{i==="project"&&d(r=>r+1)},[i]),s.useEffect(()=>{i==="project"&&m()},[i,n]),t.jsxs("div",{className:"live-editor-container",children:[t.jsx(b,{activeTab:i,setActiveTab:c}),t.jsx("div",{className:"editor-wrapper",children:t.jsx("div",{className:"preview-column",style:{width:"100%"},children:t.jsx("div",{className:"preview-container",children:t.jsx("iframe",{ref:a,className:"preview-frame mobile-view",title:"Vista previa",style:{pointerEvents:"auto"}},n)})})})]})};export{x as default};

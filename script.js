const htmlEditor = document.getElementById("htmlEditor");
const cssEditor = document.getElementById("cssEditor");
const lineNumbers = document.getElementById("lineNumbers");
const highlightLayer = document.getElementById("highlightLayer");
const highlightCode = document.getElementById("highlightCode");
const previewFrame = document.getElementById("previewFrame");
const iframeWrapper = document.getElementById("iframeWrapper");
const templateSelect = document.getElementById("templateSelect");
const resetBtn = document.getElementById("resetBtn");
const checkBtn = document.getElementById("checkBtn");
const checkPanel = document.getElementById("checkPanel");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const formatBtn = document.getElementById("formatBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const cheatBtn = document.getElementById("cheatBtn");
const closeCheatBtn = document.getElementById("closeCheatBtn");
const cheatDrawer = document.getElementById("cheatDrawer");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");
const downloadCssBtn = document.getElementById("downloadCssBtn");
const themeBtn = document.getElementById("themeBtn");
const saveStatus = document.getElementById("saveStatus");
const editorStats = document.getElementById("editorStats");
const workspace = document.getElementById("workspace");
const modeButtons = document.querySelectorAll(".mode-btn");
const tabButtons = document.querySelectorAll(".tab-btn");
const deviceButtons = document.querySelectorAll(".device-btn");
const tagButtons = document.querySelectorAll(".tag-btn");
const resizer = document.getElementById("resizer");
const editorPane = document.querySelector(".editor-pane");
const previewPane = document.querySelector(".preview-pane");
const tagSuggestions = document.getElementById("tagSuggestions");

let activeEditor = htmlEditor;
let editorFontSize = 13.5;

const HTML_TAGS = [
  { tag: "html", desc: "Root element", attrs: ' lang="en"' },
  { tag: "head", desc: "Document metadata" },
  { tag: "title", desc: "Browser tab title" },
  { tag: "meta", desc: "Meta tag", selfClosing: true, attrs: ' name="description" content=""' },
  { tag: "link", desc: "External CSS", selfClosing: true, attrs: ' rel="stylesheet" href="style.css"' },
  { tag: "style", desc: "Internal CSS" },
  { tag: "script", desc: "JavaScript" },
  { tag: "body", desc: "Page content" },
  { tag: "h1", desc: "Heading 1" }, { tag: "h2", desc: "Heading 2" },
  { tag: "h3", desc: "Heading 3" }, { tag: "h4", desc: "Heading 4" },
  { tag: "h5", desc: "Heading 5" }, { tag: "h6", desc: "Heading 6" },
  { tag: "p", desc: "Paragraph" },
  { tag: "br", desc: "Line break", selfClosing: true },
  { tag: "hr", desc: "Horizontal line", selfClosing: true },
  { tag: "strong", desc: "Important (bold)" }, { tag: "b", desc: "Bold" },
  { tag: "em", desc: "Emphasis (italic)" }, { tag: "i", desc: "Italic" },
  { tag: "u", desc: "Underline" }, { tag: "s", desc: "Strikethrough" },
  { tag: "del", desc: "Deleted" }, { tag: "ins", desc: "Inserted" },
  { tag: "mark", desc: "Highlight" }, { tag: "small", desc: "Small text" },
  { tag: "sub", desc: "Subscript" }, { tag: "sup", desc: "Superscript" },
  { tag: "blockquote", desc: "Block quote" }, { tag: "q", desc: "Inline quote" },
  { tag: "cite", desc: "Citation" }, { tag: "abbr", desc: "Abbreviation", attrs: ' title=""' },
  { tag: "code", desc: "Inline code" }, { tag: "pre", desc: "Preformatted" },
  { tag: "wbr", desc: "Word break", selfClosing: true },
  { tag: "!--", desc: "HTML comment", attrs: " comment --", selfClosing: true },
  { tag: "a", desc: "Hyperlink", attrs: ' href="" target="_self"' },
  { tag: "ul", desc: "Bullet list" }, { tag: "ol", desc: "Numbered list" }, { tag: "li", desc: "List item" },
  { tag: "dl", desc: "Description list" }, { tag: "dt", desc: "Term" }, { tag: "dd", desc: "Detail" },
  { tag: "table", desc: "Table" }, { tag: "caption", desc: "Table caption" },
  { tag: "thead", desc: "Table head" }, { tag: "tbody", desc: "Table body" }, { tag: "tfoot", desc: "Table foot" },
  { tag: "colgroup", desc: "Column group" }, { tag: "col", desc: "Column", selfClosing: true },
  { tag: "tr", desc: "Table row" }, { tag: "th", desc: "Header cell", attrs: ' scope="col"' }, { tag: "td", desc: "Data cell" },
  { tag: "img", desc: "Image", selfClosing: true, attrs: ' src="" alt="" width="" height=""' },
  { tag: "figure", desc: "Media container" }, { tag: "figcaption", desc: "Caption" },
  { tag: "picture", desc: "Responsive image" },
  { tag: "audio", desc: "Audio player", attrs: " controls" },
  { tag: "video", desc: "Video player", attrs: ' width="360" height="200" controls' },
  { tag: "source", desc: "Media source", selfClosing: true, attrs: ' src="" type=""' },
  { tag: "track", desc: "Subtitles", selfClosing: true, attrs: ' kind="subtitles" src="" srclang="en"' },
  { tag: "iframe", desc: "Embedded frame", attrs: ' src="" title="" width="400" height="220"' },
  { tag: "form", desc: "Form", attrs: ' action="" method="post"' },
  { tag: "fieldset", desc: "Group fields" }, { tag: "legend", desc: "Fieldset title" },
  { tag: "label", desc: "Label", attrs: ' for=""' },
  { tag: "input", desc: "Input", selfClosing: true, attrs: ' type="text" name=""' },
  { tag: "select", desc: "Dropdown", attrs: ' name=""' }, { tag: "option", desc: "Option", attrs: ' value=""' },
  { tag: "datalist", desc: "Options list", attrs: ' id=""' },
  { tag: "textarea", desc: "Multi-line text", attrs: ' rows="3" cols="30"' },
  { tag: "button", desc: "Button", attrs: ' type="button"' },
  { tag: "header", desc: "Header" }, { tag: "nav", desc: "Navigation" }, { tag: "main", desc: "Main" },
  { tag: "section", desc: "Section" }, { tag: "article", desc: "Article" }, { tag: "aside", desc: "Sidebar" },
  { tag: "footer", desc: "Footer" }, { tag: "div", desc: "Container" }, { tag: "span", desc: "Inline" },
  { tag: "details", desc: "Collapsible" }, { tag: "summary", desc: "Summary" },
  { tag: "progress", desc: "Progress bar", attrs: ' value="70" max="100"' },
  { tag: "meter", desc: "Gauge", attrs: ' value="0.6"' }
];

const CSS_PROPS = [
  { prop: "color", desc: "Text color", val: "#1e293b" },
  { prop: "background-color", desc: "Bg color", val: "#ffffff" },
  { prop: "background-image", desc: "Bg image", val: "url('')" },
  { prop: "background-repeat", desc: "Repeat", val: "no-repeat" },
  { prop: "background-position", desc: "Position", val: "center" },
  { prop: "background-size", desc: "Size", val: "cover" },
  { prop: "font-family", desc: "Font", val: "Arial, sans-serif" },
  { prop: "font-size", desc: "Size", val: "16px" },
  { prop: "font-weight", desc: "Boldness", val: "bold" },
  { prop: "font-style", desc: "Italic", val: "italic" },
  { prop: "text-align", desc: "Align", val: "center" },
  { prop: "text-decoration", desc: "Decoration", val: "none" },
  { prop: "text-transform", desc: "Case", val: "uppercase" },
  { prop: "letter-spacing", desc: "Spacing", val: "1px" },
  { prop: "line-height", desc: "Line height", val: "1.6" },
  { prop: "border", desc: "Border", val: "1px solid #334155" },
  { prop: "border-collapse", desc: "Table border", val: "collapse" },
  { prop: "border-spacing", desc: "Cell gap", val: "6px" },
  { prop: "border-radius", desc: "Radius", val: "6px" },
  { prop: "padding", desc: "Padding", val: "16px" },
  { prop: "margin", desc: "Margin", val: "16px" },
  { prop: "width", desc: "Width", val: "100%" },
  { prop: "height", desc: "Height", val: "auto" },
  { prop: "display", desc: "Display", val: "flex" },
  { prop: "list-style-type", desc: "Bullet", val: "square" },
  { prop: "vertical-align", desc: "Vertical", val: "middle" }
];

const VOID_TAGS = new Set(["meta","link","br","hr","img","input","source","track","col","wbr","area","base","embed"]);
let currentMatches = [];
let selectedIndex = 0;

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightHtml(code) {
  let out = escapeHtml(code);
  out = out.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-comment">$1</span>');
  out = out.replace(/(&lt;!DOCTYPE\s+html&gt;)/gi, '<span class="tok-doctype">$1</span>');
  out = out.replace(/(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g, (_, open, tag, attrs, close) => {
    const styledAttrs = attrs.replace(/([a-zA-Z-:]+)(=)(&quot;|")([\s\S]*?)(\3)/g, '<span class="tok-attr">$1</span>$2<span class="tok-val">$3$4$5</span>');
    return `<span class="tok-bracket">${open}</span><span class="tok-tag">${tag}</span>${styledAttrs}<span class="tok-bracket">${close}</span>`;
  });
  return out + "\n";
}

function highlightCss(code) {
  let out = escapeHtml(code);
  out = out.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>');
  out = out.replace(/([a-zA-Z-]+)(\s*:\s*)([^;{}]+)(;?)/g, '<span class="tok-prop">$1</span>$2<span class="tok-val">$3</span>$4');
  out = out.replace(/(^|[}\n])([^{}/]+)(\{)/g, '$1<span class="tok-selector">$2</span>$3');
  return out + "\n";
}

function syncScroll() {
  lineNumbers.scrollTop = activeEditor.scrollTop;
  highlightLayer.scrollTop = activeEditor.scrollTop;
  highlightLayer.scrollLeft = activeEditor.scrollLeft;
}

function updateHighlight() {
  highlightCode.innerHTML = activeEditor === htmlEditor ? highlightHtml(htmlEditor.value) : highlightCss(cssEditor.value);
  syncScroll();
}

function updateLineNumbers() {
  const lines = activeEditor.value.split("\n").length;
  lineNumbers.textContent = Array.from({ length: lines }, (_, i) => i + 1).join("\n");
}

function updateStats() {
  const val = activeEditor.value;
  const lines = val.split("\n").length;
  const tags = (htmlEditor.value.match(/<[a-zA-Z][^>]*>/g) || []).length;
  editorStats.textContent = `Lines: ${lines} | Chars: ${val.length} | Tags: ${tags}`;
}

function buildDocument() {
  const html = htmlEditor.value;
  const cssTag = `<style>\n${cssEditor.value}\n</style>`;
  return html.includes("</head>") ? html.replace("</head>", `${cssTag}\n</head>`) : `${cssTag}\n${html}`;
}

function updatePreview() {
  previewFrame.srcdoc = buildDocument();
  updateLineNumbers();
  updateHighlight();
  updateStats();
}

function saveToLocal() {
  try {
    localStorage.setItem("igcse_studio_html", htmlEditor.value);
    localStorage.setItem("igcse_studio_css", cssEditor.value);
    localStorage.setItem("igcse_studio_tpl", templateSelect.value);
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    saveStatus.textContent = `Saved ${now}`;
  } catch (e) {
    saveStatus.textContent = "Save unavailable";
  }
}

function loadTemplate(key) {
  if (typeof ICT_TEMPLATES === "undefined") return;
  const tpl = ICT_TEMPLATES[key] || ICT_TEMPLATES.basic;
  htmlEditor.value = tpl.html;
  cssEditor.value = tpl.css;
  updatePreview();
  saveToLocal();
}

// Startup
const savedHtml = localStorage.getItem("igcse_studio_html");
const savedCss = localStorage.getItem("igcse_studio_css");
const savedTpl = localStorage.getItem("igcse_studio_tpl");
if (savedHtml !== null && savedCss !== null) {
  htmlEditor.value = savedHtml;
  cssEditor.value = savedCss;
  if (savedTpl) templateSelect.value = savedTpl;
  updatePreview();
} else {
  loadTemplate("basic");
}

// Autocomplete (HTML & CSS)
function hideSuggestions() {
  tagSuggestions.classList.add("hidden");
  currentMatches = [];
  selectedIndex = 0;
}

function applySuggestion(item) {
  const pos = activeEditor.selectionStart;
  const before = activeEditor.value.substring(0, pos);
  const after = activeEditor.value.substring(pos);
  if (activeEditor === htmlEditor) {
    const start = before.lastIndexOf("<");
    const attrs = item.attrs || "";
    const isSelf = item.selfClosing || VOID_TAGS.has(item.tag);
    const snippet = isSelf ? `<${item.tag}${attrs}>` : `<${item.tag}${attrs}></${item.tag}>`;
    htmlEditor.value = htmlEditor.value.substring(0, start) + snippet + after;
    let cursorOffset = start + `<${item.tag}${attrs}>`.length;
    const q = attrs.indexOf('""');
    if (q !== -1) cursorOffset = start + `<${item.tag}`.length + q + 1;
    htmlEditor.selectionStart = htmlEditor.selectionEnd = cursorOffset;
  } else {
    const m = before.match(/([a-zA-Z-]+)$/);
    const start = m ? pos - m[1].length : pos;
    const snippet = `${item.prop}: ${item.val};`;
    cssEditor.value = cssEditor.value.substring(0, start) + snippet + after;
    cssEditor.selectionStart = cssEditor.selectionEnd = start + item.prop.length + 2;
  }
  activeEditor.focus();
  hideSuggestions();
  updatePreview();
  saveToLocal();
}

function renderSuggestions() {
  const before = activeEditor.value.substring(0, activeEditor.selectionStart);
  if (activeEditor === htmlEditor) {
    const m = before.match(/<([a-zA-Z0-9!-]*)$/);
    if (!m) return hideSuggestions();
    const prefix = m[1].toLowerCase();
    currentMatches = HTML_TAGS.filter(t => t.tag.startsWith(prefix));
  } else {
    const m = before.match(/(?:^|[\s;{])([a-zA-Z-]+)$/);
    if (!m || m[1].length < 2) return hideSuggestions();
    const prefix = m[1].toLowerCase();
    currentMatches = CSS_PROPS.filter(p => p.prop.startsWith(prefix));
  }
  if (currentMatches.length === 0) return hideSuggestions();
  selectedIndex = 0;
  tagSuggestions.innerHTML = currentMatches.map((item, i) =>
    `<div class="suggestion-item${i === 0 ? " active" : ""}" data-index="${i}">
      <span>${item.tag ? `&lt;${item.tag}&gt;` : item.prop}</span>
      <span class="desc">${item.desc}</span>
    </div>`
  ).join("");
  tagSuggestions.querySelectorAll(".suggestion-item").forEach(el => {
    el.addEventListener("mousedown", e => {
      e.preventDefault();
      applySuggestion(currentMatches[Number(el.dataset.index)]);
    });
  });
  tagSuggestions.classList.remove("hidden");
}

[htmlEditor, cssEditor].forEach(ed => {
  ed.addEventListener("input", () => { updatePreview(); saveToLocal(); renderSuggestions(); });
  ed.addEventListener("scroll", syncScroll);
  ed.addEventListener("blur", () => setTimeout(hideSuggestions, 120));
  ed.addEventListener("keydown", e => {
    if (!tagSuggestions.classList.contains("hidden")) {
      if (e.key === "ArrowDown") { e.preventDefault(); selectedIndex = (selectedIndex + 1) % currentMatches.length; tagSuggestions.querySelectorAll(".suggestion-item").forEach((el, i) => el.classList.toggle("active", i === selectedIndex)); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); selectedIndex = (selectedIndex - 1 + currentMatches.length) % currentMatches.length; tagSuggestions.querySelectorAll(".suggestion-item").forEach((el, i) => el.classList.toggle("active", i === selectedIndex)); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); applySuggestion(currentMatches[selectedIndex]); return; }
      if (e.key === "Escape") { hideSuggestions(); return; }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const s = ed.selectionStart, end = ed.selectionEnd;
      ed.value = ed.value.substring(0, s) + "  " + ed.value.substring(end);
      ed.selectionStart = ed.selectionEnd = s + 2;
      updatePreview();
      saveToLocal();
      return;
    }
    if (ed === htmlEditor && e.key === ">") {
      const pos = htmlEditor.selectionStart;
      const before = htmlEditor.value.substring(0, pos);
      const m = before.match(/<([a-zA-Z][a-zA-Z0-9]*)(?:\s[^>]*)?$/);
      if (m && !VOID_TAGS.has(m[1].toLowerCase())) {
        e.preventDefault();
        htmlEditor.value = `${before}></${m[1].toLowerCase()}>${htmlEditor.value.substring(pos)}`;
        htmlEditor.selectionStart = htmlEditor.selectionEnd = pos + 1;
        hideSuggestions();
        updatePreview();
        saveToLocal();
      }
    }
  });
});

// Controls
tabButtons.forEach(btn => btn.addEventListener("click", () => {
  tabButtons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const isHtml = btn.dataset.tab === "html";
  htmlEditor.classList.toggle("hidden", !isHtml);
  cssEditor.classList.toggle("hidden", isHtml);
  activeEditor = isHtml ? htmlEditor : cssEditor;
  hideSuggestions();
  updateLineNumbers();
  updateHighlight();
  updateStats();
}));

tagButtons.forEach(btn => btn.addEventListener("click", () => {
  const snippet = btn.dataset.tag.replace(/\\n/g, "\n");
  const s = activeEditor.selectionStart, end = activeEditor.selectionEnd;
  activeEditor.value = activeEditor.value.substring(0, s) + snippet + activeEditor.value.substring(end);
  activeEditor.focus();
  activeEditor.selectionStart = activeEditor.selectionEnd = s + snippet.length;
  updatePreview();
  saveToLocal();
}));

templateSelect.addEventListener("change", () => loadTemplate(templateSelect.value));
resetBtn.addEventListener("click", () => loadTemplate(templateSelect.value));
themeBtn.addEventListener("click", () => { const isLight = document.body.classList.toggle("light-theme"); themeBtn.textContent = isLight ? "☾" : "☀"; });
undoBtn.addEventListener("click", () => { activeEditor.focus(); document.execCommand("undo"); updatePreview(); saveToLocal(); });
redoBtn.addEventListener("click", () => { activeEditor.focus(); document.execCommand("redo"); updatePreview(); saveToLocal(); });
zoomInBtn.addEventListener("click", () => { editorFontSize = Math.min(24, editorFontSize + 1.5); [htmlEditor, cssEditor, lineNumbers, highlightLayer].forEach(el => el.style.fontSize = `${editorFontSize}px`); });
zoomOutBtn.addEventListener("click", () => { editorFontSize = Math.max(10, editorFontSize - 1.5); [htmlEditor, cssEditor, lineNumbers, highlightLayer].forEach(el => el.style.fontSize = `${editorFontSize}px`); });
cheatBtn.addEventListener("click", () => cheatDrawer.classList.toggle("hidden"));
closeCheatBtn.addEventListener("click", () => cheatDrawer.classList.add("hidden"));
printBtn.addEventListener("click", () => { if (previewFrame.contentWindow) { previewFrame.contentWindow.focus(); previewFrame.contentWindow.print(); } });

formatBtn.addEventListener("click", () => {
  if (activeEditor === htmlEditor) {
    let indent = 0;
    htmlEditor.value = htmlEditor.value.replace(/>\s+</g, ">\n<").split("\n").map(raw => {
      const line = raw.trim();
      if (!line) return "";
      if (/^<\/\w/.test(line)) indent = Math.max(0, indent - 1);
      const out = "  ".repeat(indent) + line;
      if (/^<[a-zA-Z][^>]*[^/]>$/.test(line) && !/<\/[^>]+>$/.test(line)) {
        const tag = line.match(/^<([a-zA-Z0-9]+)/);
        if (tag && !VOID_TAGS.has(tag[1].toLowerCase())) indent++;
      }
      return out;
    }).filter(Boolean).join("\n");
  } else {
    cssEditor.value = cssEditor.value.replace(/\s*{\s*/g, " {\n  ").replace(/;\s*/g, ";\n  ").replace(/\s*}\s*/g, "\n}\n\n").replace(/\n\s*\n\}/g, "\n}").trim();
  }
  updatePreview();
  saveToLocal();
});

checkBtn.addEventListener("click", () => {
  const code = htmlEditor.value, issues = [];
  if (!/<!DOCTYPE\s+html>/i.test(code)) issues.push("Missing <!DOCTYPE html>");
  if (!/<title>[\s\S]*?<\/title>/i.test(code)) issues.push("Missing <title> inside <head>");
  if (!/<link[^>]+rel=["']stylesheet["'][^>]*>/i.test(code)) issues.push("No external stylesheet linked");
  if (!/<meta[^>]+charset=/i.test(code)) issues.push("Missing <meta charset=\"UTF-8\"> inside <head>");
  if (/\b(?:href|src)=["']\s*["']/i.test(code)) issues.push("Empty href=\"\" or src=\"\" attribute found");
  (code.match(/<img\b[^>]*>/gi) || []).forEach((t, i) => { if (!/\balt=["'][^"']*["']/i.test(t)) issues.push(`Image #${i + 1} missing alt=""`); });
  if (issues.length === 0) {
    checkPanel.className = "check-panel ok";
    checkPanel.innerHTML = `<span>✓ All IGCSE ICT basic checks passed!</span><button class="check-close">✕</button>`;
  } else {
    checkPanel.className = "check-panel warn";
    checkPanel.innerHTML = `<ul class="check-list">${issues.map(m => `<li>⚠ ${m}</li>`).join("")}</ul><button class="check-close">✕</button>`;
  }
  checkPanel.querySelector(".check-close").addEventListener("click", () => checkPanel.classList.add("hidden"));
});

modeButtons.forEach(btn => btn.addEventListener("click", () => {
  modeButtons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  workspace.className = btn.dataset.mode;
  if (btn.dataset.mode === "split") { editorPane.style.flex = "1"; previewPane.style.flex = "1"; }
}));

deviceButtons.forEach(btn => btn.addEventListener("click", () => {
  deviceButtons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  iframeWrapper.className = `iframe-wrapper ${btn.dataset.device}`;
}));

downloadBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([buildDocument()], { type: "text/html" }));
  a.download = "igcse-practice.html";
  a.click();
});

downloadCssBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([cssEditor.value], { type: "text/css" }));
  a.download = "style.css";
  a.click();
});

let isResizing = false;
resizer.addEventListener("mousedown", () => { isResizing = true; previewFrame.style.pointerEvents = "none"; });
window.addEventListener("mousemove", e => {
  if (!isResizing) return;
  const pct = (e.clientX / workspace.offsetWidth) * 100;
  if (pct > 15 && pct < 85) { editorPane.style.flex = `0 0 ${pct}%`; previewPane.style.flex = `0 0 ${100 - pct}%`; }
});
window.addEventListener("mouseup", () => { isResizing = false; previewFrame.style.pointerEvents = "auto"; });
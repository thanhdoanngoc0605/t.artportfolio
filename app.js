import * as pdfjsLib from "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";

const PDF_URL = new URL("./document.pdf", window.location.href).href;
const $ = (id) => document.getElementById(id);
const pagesEl = $("pages");
const statusEl = $("status");
const errorBox = $("errorBox");
let pdfDoc = null;
let scale = 1;
let currentPage = 1;
let pageCanvases = [];

function showError(message) {
  statusEl.hidden = true;
  errorBox.hidden = false;
  $("errorMessage").textContent = message;
}

async function renderPage(pageNumber) {
  if (!pdfDoc || pageNumber < 1 || pageNumber > pdfDoc.numPages) return;
  currentPage = pageNumber;
  $("pageNumber").value = currentPage;
  const page = await pdfDoc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  let wrapper = pageCanvases[pageNumber - 1];

  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.className = "pdf-page";
    const canvas = document.createElement("canvas");
    wrapper.appendChild(canvas);
    pagesEl.appendChild(wrapper);
    pageCanvases[pageNumber - 1] = wrapper;
  }

  const canvas = wrapper.querySelector("canvas");
  const context = canvas.getContext("2d", { alpha: false });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(viewport.width * pixelRatio);
  canvas.height = Math.floor(viewport.height * pixelRatio);
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;
  wrapper.style.width = `${viewport.width}px`;
  wrapper.style.height = `${viewport.height}px`;

  await page.render({
    canvasContext: context,
    viewport,
    transform: pixelRatio === 1 ? null : [pixelRatio, 0, 0, pixelRatio, 0, 0]
  }).promise;
}

async function renderAll() {
  if (!pdfDoc) return;
  pagesEl.innerHTML = "";
  pageCanvases = [];
  statusEl.hidden = false;
  statusEl.textContent = "Đang hiển thị tài liệu…";
  for (let n = 1; n <= pdfDoc.numPages; n++) await renderPage(n);
  statusEl.hidden = true;
  $("zoomLabel").textContent = `${Math.round(scale * 100)}%`;
}

function fitWidth() {
  if (!pdfDoc) return;
  pdfDoc.getPage(currentPage).then((page) => {
    const base = page.getViewport({ scale: 1 });
    const available = document.querySelector(".viewer-wrap").clientWidth - 36;
    scale = Math.max(0.35, Math.min(2.5, available / base.width));
    renderAll();
  });
}

$("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) {
    const target = currentPage - 1;
    $("pages").children[target - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
    currentPage = target;
    $("pageNumber").value = target;
  }
});
$("nextBtn").addEventListener("click", () => {
  if (pdfDoc && currentPage < pdfDoc.numPages) {
    const target = currentPage + 1;
    $("pages").children[target - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
    currentPage = target;
    $("pageNumber").value = target;
  }
});
$("pageNumber").addEventListener("change", (event) => {
  const n = Math.max(1, Math.min(pdfDoc?.numPages || 1, Number(event.target.value) || 1));
  currentPage = n;
  $("pages").children[n - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
  event.target.value = n;
});
$("zoomInBtn").addEventListener("click", () => {
  scale = Math.min(2.5, scale + 0.15);
  renderAll();
});
$("zoomOutBtn").addEventListener("click", () => {
  scale = Math.max(0.35, scale - 0.15);
  renderAll();
});
$("fitBtn").addEventListener("click", fitWidth);
$("fullscreenBtn").addEventListener("click", async () => {
  if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.();
  else await document.exitFullscreen?.();
});

try {
  const loadingTask = pdfjsLib.getDocument(PDF_URL);
  pdfDoc = await loadingTask.promise;
  $("pageCount").textContent = pdfDoc.numPages;
  const fileName = decodeURIComponent(PDF_URL.split("/").pop());
  $("docTitle").textContent = fileName === "document.pdf" ? "Tài liệu trực tuyến" : fileName;
  $("downloadBtn").href = PDF_URL;
  await renderAll();
  fitWidth();
} catch (error) {
  console.error(error);
  showError("Không tải được document.pdf. Hãy kiểm tra file PDF đã được tải lên đúng thư mục và tên file chưa.");
}

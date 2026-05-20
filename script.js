const displayCanvas = document.getElementById('greetingCanvas');
const displayCtx = displayCanvas.getContext('2d');
const exportCanvas = document.getElementById('hiddenCanvas');
const exportCtx = exportCanvas.getContext('2d');

const baseImage = new Image();
baseImage.src = 'greeting.png';

const nameInput = document.getElementById('nameInput');

/** Full-resolution Y for the name (export canvas coordinates). X is always centered. */
const NAME_Y = 5609;

/** Preview width in pixels (height follows image aspect ratio). */
const PREVIEW_WIDTH = 768;

/** Font size was tuned for a 1080px-wide canvas; scale from that baseline. */
const FONT_REF_WIDTH = 1080;
const FONT_REF_SIZE = 36;

let exportW = 4096;
let exportH = 6154;

const getFontSize = (canvasWidth) =>
  Math.round(FONT_REF_SIZE * (canvasWidth / FONT_REF_WIDTH));

const drawImageWithName = (ctx, canvas, name = '') => {
  const scale = canvas.width / exportW;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
  ctx.font = `bold ${getFontSize(canvas.width)}px Cairo`;
  ctx.fillStyle = 'white';
  ctx.textAlign = 'center';
  ctx.fillText(name, canvas.width / 2, NAME_Y * scale);
};

const redrawFromInputs = () => {
  const name = nameInput.value;
  drawImageWithName(displayCtx, displayCanvas, name);
  drawImageWithName(exportCtx, exportCanvas, name);
};

const setupCanvasesFromImage = () => {
  exportW = baseImage.naturalWidth;
  exportH = baseImage.naturalHeight;

  exportCanvas.width = exportW;
  exportCanvas.height = exportH;

  const previewH = Math.round(exportH * (PREVIEW_WIDTH / exportW));
  displayCanvas.width = PREVIEW_WIDTH;
  displayCanvas.height = previewH;
};

baseImage.onload = () => {
  setupCanvasesFromImage();
  redrawFromInputs();
  document.getElementById('loading-overlay').style.display = 'none';
};

nameInput.addEventListener('input', redrawFromInputs);

const downloadImage = () => {
  const name = nameInput.value.trim() || 'eid-greeting';
  const link = document.createElement('a');
  link.download = `${name}.png`;
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
};

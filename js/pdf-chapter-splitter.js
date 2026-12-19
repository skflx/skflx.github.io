// PDF chapter splitter: pdf-lib reads the file in this tab, JSZip packs the parts.
// Nothing is uploaded or stored. Rows keep PDF page numbers; the printed-page
// offset only changes how they are shown and typed.

// State
let loadedPdfDoc = null;
let sourceFileName = "Document.pdf";
let totalPdfPages = 0;
let rawBookmarks = [];
let activeItems = [];
let isExtractionCancelled = false;
let isExtracting = false;
let rowsEdited = false;          // true once the user edits, adds or removes a row
let currentMode = 'bookmarks';   // the mode the current rows came from
let pageShift = 0;               // printed page = PDF page - pageShift

const LARGE_FILE_MB = 200;

// Elements
const $ = (id) => document.getElementById(id);
const dropZone = $('dropZone');
const pdfFileInput = $('pdfFileInput');
const dropTitle = $('dropTitle');
const dropSubtitle = $('dropSubtitle');
const fileMetaStrip = $('fileMetaStrip');
const fileNameLabel = $('fileNameLabel');
const fileSizeLabel = $('fileSizeLabel');
const filePagesCountLabel = $('filePagesCountLabel');
const queueBadge = $('queueBadge');
const chapterTableBody = $('chapterTableBody');
const selectAllCheckbox = $('selectAllCheckbox');
const selectedCountDisplay = $('selectedCountDisplay');
const extractZipBtn = $('extractZipBtn');
const addRowBtn = $('addRowBtn');
const resetAppBtn = $('resetAppBtn');
const intervalControls = $('intervalControls');
const intervalInput = $('intervalInput');
const bookmarkDepthControls = $('bookmarkDepthControls');
const outlineDepthSelect = $('outlineDepthSelect');
const pageOffsetInput = $('pageOffsetInput');
const statusLine = $('statusLine');
const progressModal = $('progressModal');
const progressBar = $('progressBar');
const progressBarFill = $('progressBarFill');
const progressPercent = $('progressPercent');
const progressStatus = $('progressStatus');
const cancelExtractionBtn = $('cancelExtractionBtn');

// One status line, kept until the next action (no auto-dismissing toasts).
function setStatus(message, kind = '') {
  statusLine.textContent = message;
  statusLine.className = 'status-line' + (kind ? ' is-' + kind : '');
}

// Keep the title readable; strip only what file systems refuse.
function cleanFileName(str) {
  return String(str || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const toShown = (pdfPage) => pdfPage - pageShift;
const fromShown = (shown) => shown + pageShift;

// --- Bookmark / Outline Parsing Engine ---
async function extractBookmarks(pdfDoc) {
  const bookmarks = [];
  try {
    const catalog = pdfDoc.catalog;
    const pages = pdfDoc.getPages();
    const total = pages.length;

    // Map page references to 1-based page numbers
    const pageRefMap = new Map();
    const pageNodeMap = new Map();

    pages.forEach((p, idx) => {
      const pageNum = idx + 1;
      if (p.ref) {
        pageRefMap.set(p.ref.toString(), pageNum);
        if (p.ref.tag) pageRefMap.set(String(p.ref.tag), pageNum);
      }
      if (p.node) {
        pageNodeMap.set(p.node, pageNum);
      }
    });

    // Named Destinations Map
    const namedDests = new Map();

    // 1. Catalog -> Dests
    try {
      const destsRef = catalog.get(PDFLib.PDFName.of('Dests'));
      if (destsRef) {
        const destsDict = pdfDoc.context.lookup(destsRef);
        if (destsDict instanceof PDFLib.PDFDict) {
          const entries = destsDict.entries();
          for (const [k, v] of entries) {
            const kStr = k.value || (k.asString ? k.asString().replace(/^\//, '') : String(k));
            namedDests.set(kStr, v);
          }
        }
      }
    } catch (e) {}

    // 2. Catalog -> Names -> Dests (Name Tree)
    try {
      const namesRef = catalog.get(PDFLib.PDFName.of('Names'));
      if (namesRef) {
        const namesDict = pdfDoc.context.lookup(namesRef);
        if (namesDict instanceof PDFLib.PDFDict) {
          const treeRef = namesDict.get(PDFLib.PDFName.of('Dests'));
          if (treeRef) {
            parseNameTreeNode(pdfDoc.context.lookup(treeRef), namedDests, pdfDoc);
          }
        }
      }
    } catch (e) {}

    function parseNameTreeNode(node, map, doc) {
      if (!node || !(node instanceof PDFLib.PDFDict)) return;
      const namesArrRef = node.get(PDFLib.PDFName.of('Names'));
      if (namesArrRef) {
        const arr = doc.context.lookup(namesArrRef);
        if (arr instanceof PDFLib.PDFArray) {
          for (let i = 0; i < arr.size(); i += 2) {
            const kObj = doc.context.lookup(arr.get(i));
            const vObj = arr.get(i + 1);
            let key = null;
            if (kObj instanceof PDFLib.PDFString || kObj instanceof PDFLib.PDFHexString) {
              try { key = kObj.decodeText(); } catch (e) { key = kObj.asString(); }
            } else if (kObj instanceof PDFLib.PDFName) {
              key = kObj.value || kObj.asString().replace(/^\//, '');
            }
            if (key) map.set(key, vObj);
          }
        }
      }
      const kidsRef = node.get(PDFLib.PDFName.of('Kids'));
      if (kidsRef) {
        const kids = doc.context.lookup(kidsRef);
        if (kids instanceof PDFLib.PDFArray) {
          for (let i = 0; i < kids.size(); i++) {
            parseNameTreeNode(doc.context.lookup(kids.get(i)), map, doc);
          }
        }
      }
    }

    function resolveDestination(dest) {
      if (!dest) return null;
      let destObj = dest;
      if (destObj instanceof PDFLib.PDFRef) {
        destObj = pdfDoc.context.lookup(destObj);
      }
      if (!destObj) return null;

      // Named Destination (Name or String)
      if (destObj instanceof PDFLib.PDFName || destObj instanceof PDFLib.PDFString || destObj instanceof PDFLib.PDFHexString) {
        let dName = null;
        if (destObj instanceof PDFLib.PDFName) {
          dName = destObj.value || (destObj.asString ? destObj.asString().replace(/^\//, '') : null);
        } else {
          try { dName = destObj.decodeText(); } catch (e) { dName = destObj.asString(); }
        }
        if (dName && namedDests.has(dName)) {
          return resolveDestination(namedDests.get(dName));
        }
        return null;
      }

      // Dictionary with /D or /Dest
      if (destObj instanceof PDFLib.PDFDict) {
        const d = destObj.get(PDFLib.PDFName.of('D')) || destObj.get(PDFLib.PDFName.of('Dest'));
        if (d) return resolveDestination(d);
        return null;
      }

      // Array: [pageRef /Fit ...] or [pageNumber /XYZ ...]
      if (destObj instanceof PDFLib.PDFArray && destObj.size() > 0) {
        const rawTarget = destObj.get(0);
        if (rawTarget instanceof PDFLib.PDFNumber) {
          const val = rawTarget.asNumber();
          if (val >= 0 && val < total) return val + 1;
        }
        if (rawTarget instanceof PDFLib.PDFRef) {
          const refStr = rawTarget.toString();
          if (pageRefMap.has(refStr)) return pageRefMap.get(refStr);
          if (rawTarget.tag && pageRefMap.has(String(rawTarget.tag))) return pageRefMap.get(String(rawTarget.tag));
          const targetDict = pdfDoc.context.lookup(rawTarget);
          if (targetDict && pageNodeMap.has(targetDict)) return pageNodeMap.get(targetDict);
        }
        const lookedUp = pdfDoc.context.lookup(rawTarget);
        if (lookedUp && pageNodeMap.has(lookedUp)) {
          return pageNodeMap.get(lookedUp);
        }
      }

      return null;
    }

    const outlinesRef = catalog.get(PDFLib.PDFName.of('Outlines'));
    if (!outlinesRef) return [];
    const outlines = pdfDoc.context.lookup(outlinesRef);
    if (!outlines || !(outlines instanceof PDFLib.PDFDict)) return [];

    const visited = new Set();

    function traverseNode(nodeRef, depth = 0) {
      if (!nodeRef) return;
      const refKey = nodeRef.toString ? nodeRef.toString() : String(nodeRef);
      if (visited.has(refKey)) return;
      visited.add(refKey);

      const node = pdfDoc.context.lookup(nodeRef);
      if (!node || !(node instanceof PDFLib.PDFDict)) return;

      // Decode title
      let title = "";
      const rawTitle = node.get(PDFLib.PDFName.of('Title'));
      if (rawTitle) {
        const titleObj = pdfDoc.context.lookup(rawTitle);
        if (titleObj instanceof PDFLib.PDFString || titleObj instanceof PDFLib.PDFHexString) {
          try { title = titleObj.decodeText(); } catch (e) { title = titleObj.asString(); }
        }
      }
      title = (title || `Section ${bookmarks.length + 1}`).trim();

      // Resolve Destination
      let destObj = node.get(PDFLib.PDFName.of('Dest'));
      if (!destObj) {
        const aRef = node.get(PDFLib.PDFName.of('A'));
        if (aRef) {
          const aObj = pdfDoc.context.lookup(aRef);
          if (aObj instanceof PDFLib.PDFDict) {
            const sObj = aObj.get(PDFLib.PDFName.of('S'));
            const sVal = sObj?.value || (sObj?.asString ? sObj.asString().replace(/^\//, '') : null);
            if (sVal === 'GoTo') {
              destObj = aObj.get(PDFLib.PDFName.of('D'));
            }
          }
        }
      }

      const pageNum = resolveDestination(destObj);
      if (pageNum !== null && pageNum >= 1 && pageNum <= total) {
        bookmarks.push({ title, pageNum, depth });
      }

      // Children first
      const firstRef = node.get(PDFLib.PDFName.of('First'));
      if (firstRef) traverseNode(firstRef, depth + 1);

      // Sibling
      const nextRef = node.get(PDFLib.PDFName.of('Next'));
      if (nextRef) traverseNode(nextRef, depth);
    }

    const firstItemRef = outlines.get(PDFLib.PDFName.of('First'));
    if (firstItemRef) {
      traverseNode(firstItemRef, 0);
    }

  } catch (err) {
    console.warn("Soft error parsing bookmarks:", err);
  }

  return bookmarks;
}

// --- Queue Generation Strategies ---
function generateFromBookmarks(bookmarks, total, depthMode = 'all') {
  let source = [...bookmarks];
  if (source.length === 0) return [];
  if (depthMode === 'top') {
    const minDepth = Math.min(...source.map(b => b.depth));
    source = source.filter(b => b.depth === minDepth);
  }

  source.sort((a, b) => a.pageNum - b.pageNum);

  // Deduplicate bookmarks landing on the exact same page
  const unique = [];
  for (const bm of source) {
    if (unique.length > 0 && unique[unique.length - 1].pageNum === bm.pageNum) {
      continue;
    }
    unique.push(bm);
  }

  const items = [];
  for (let i = 0; i < unique.length; i++) {
    const curr = unique[i];
    const next = unique[i + 1];
    const start = curr.pageNum;
    let end = next ? next.pageNum - 1 : total;
    if (end < start) end = start;

    items.push({
      id: `Ch_${i + 1}`,
      title: cleanFileName(curr.title) || `Chapter ${i + 1}`,
      start: start,
      end: end,
      selected: true
    });
  }
  return items;
}

function generateFixedIntervals(total, interval) {
  if (!(interval >= 1)) interval = 1;
  const items = [];
  let current = 1;
  let count = 1;
  while (current <= total) {
    const end = Math.min(current + interval - 1, total);
    items.push({
      id: `Part_${count}`,
      title: `Part ${count} (Pages ${current}-${end})`,
      start: current,
      end: end,
      selected: true
    });
    current = end + 1;
    count++;
  }
  return items;
}

// --- Chapter rows ---
function renderTable() {
  if (!loadedPdfDoc || activeItems.length === 0) {
    const msg = !loadedPdfDoc ? 'Choose a PDF above to list its chapters.' : 'No chapters. Use Add chapter to make one.';
    chapterTableBody.innerHTML = `<tr><td colspan="7"><p class="empty-queue">${msg}</p></td></tr>`;
    queueBadge.textContent = '';
    updateSelectionCounts();
    return;
  }

  const lo = toShown(1), hi = toShown(totalPdfPages);
  chapterTableBody.innerHTML = activeItems.map((item, idx) => {
    const n = idx + 1;
    return `<tr class="chapter-row${item.selected ? '' : ' unselected'}" data-index="${idx}">
      <td class="cell-sel cell-c"><input type="checkbox" class="row-checkbox" ${item.selected ? 'checked' : ''} aria-label="Include chapter ${n}"></td>
      <td class="cell-no cell-c row-no">${String(n).padStart(2, '0')}</td>
      <td class="cell-title"><input type="text" class="row-title-input" value="${escapeHtml(item.title)}" aria-label="Chapter ${n} title and file name"></td>
      <td class="cell-start cell-c" data-label="First"><input type="number" inputmode="numeric" class="row-num-input row-start-input" min="${lo}" max="${hi}" value="${toShown(item.start)}" aria-label="Chapter ${n} first page"></td>
      <td class="cell-end cell-c" data-label="Last"><input type="number" inputmode="numeric" class="row-num-input row-end-input" min="${lo}" max="${hi}" value="${toShown(item.end)}" aria-label="Chapter ${n} last page"></td>
      <td class="cell-len cell-c row-len">${lenLabel(item)}</td>
      <td class="cell-act"><div class="row-actions">
        <button type="button" class="site-btn site-btn-sm row-single-btn" aria-label="Download chapter ${n} as PDF">PDF</button>
        <button type="button" class="site-btn site-btn-sm row-del-btn" aria-label="Remove chapter ${n}">&times;</button>
      </div></td>
    </tr>`;
  }).join('');

  const counts = { bookmarks: 'from bookmarks', fixed: 'equal parts', custom: 'your ranges' };
  queueBadge.textContent = `${activeItems.length} · ${counts[currentMode] || ''}`;
  updateSelectionCounts();
}

function lenLabel(item) {
  const span = Math.max(0, item.end - item.start + 1);
  return `${span} pg${span === 1 ? '' : 's'}`;
}

function rowIndex(el) {
  const tr = el.closest('tr.chapter-row');
  return tr ? parseInt(tr.dataset.index, 10) : -1;
}

// Clamp one row's pages and update only that row, so a tap into the next field is not lost.
function commitPages(tr, idx, which, raw) {
  const item = activeItems[idx];
  let val = parseInt(raw, 10);
  if (Number.isNaN(val)) val = toShown(which === 'start' ? item.start : item.end);
  const pdf = Math.max(1, Math.min(fromShown(val), totalPdfPages));
  if (which === 'start') {
    item.start = pdf;
    if (item.end < item.start) item.end = item.start;
  } else {
    item.end = Math.max(item.start, pdf);
  }
  tr.querySelector('.row-start-input').value = toShown(item.start);
  tr.querySelector('.row-end-input').value = toShown(item.end);
  tr.querySelector('.row-len').textContent = lenLabel(item);
  rowsEdited = true;
}

// Delegated listeners: rows are rebuilt, the tbody is not.
chapterTableBody.addEventListener('change', (e) => {
  const idx = rowIndex(e.target);
  if (idx < 0) return;
  const tr = e.target.closest('tr');
  if (e.target.classList.contains('row-checkbox')) {
    activeItems[idx].selected = e.target.checked;
    tr.classList.toggle('unselected', !e.target.checked);
    updateSelectionCounts();
  } else if (e.target.classList.contains('row-start-input')) {
    commitPages(tr, idx, 'start', e.target.value);
  } else if (e.target.classList.contains('row-end-input')) {
    commitPages(tr, idx, 'end', e.target.value);
  }
});

chapterTableBody.addEventListener('input', (e) => {
  if (!e.target.classList.contains('row-title-input')) return;
  const idx = rowIndex(e.target);
  if (idx < 0) return;
  activeItems[idx].title = e.target.value;
  rowsEdited = true;
});

chapterTableBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const idx = rowIndex(btn);
  if (idx < 0) return;
  if (btn.classList.contains('row-single-btn')) {
    await exportSingleChapter(idx, btn);
  } else if (btn.classList.contains('row-del-btn')) {
    const [gone] = activeItems.splice(idx, 1);
    rowsEdited = true;
    renderTable();
    setStatus(`Removed "${gone.title}".`);
  }
});

function updateSelectionCounts() {
  const selectedCount = activeItems.filter(i => i.selected).length;
  selectedCountDisplay.textContent = selectedCount;
  selectAllCheckbox.checked = selectedCount === activeItems.length && activeItems.length > 0;
  selectAllCheckbox.indeterminate = selectedCount > 0 && selectedCount < activeItems.length;
  selectAllCheckbox.disabled = activeItems.length === 0;
  extractZipBtn.disabled = selectedCount === 0 || isExtracting;
}

// --- Split mode ---
function selectedMode() {
  return document.querySelector('input[name="splitMode"]:checked').value;
}

function setModeUi(mode) {
  document.querySelector(`input[name="splitMode"][value="${mode}"]`).checked = true;
  document.querySelectorAll('.mode-item').forEach(el => el.classList.remove('active'));
  document.querySelector(`input[name="splitMode"][value="${mode}"]`).closest('.mode-item').classList.add('active');
  bookmarkDepthControls.hidden = !(mode === 'bookmarks' && rawBookmarks.length > 0);
  intervalControls.hidden = mode !== 'fixed';
}

// Ask before a user action would replace rows the user has edited.
function okToReplaceRows() {
  return !rowsEdited || window.confirm('Replace your edited chapters? Your titles and page ranges will be lost.');
}

// Build rows for the selected mode. `fromUser` is false on file load.
function applyStrategy(fromUser = false) {
  if (!loadedPdfDoc) { setModeUi(selectedMode()); return true; }
  let mode = selectedMode();
  if (mode === 'custom') {
    // Custom keeps whatever rows exist; it only stops regenerating them.
    currentMode = 'custom';
    setModeUi('custom');
    if (activeItems.length === 0) {
      activeItems = [{ id: 'Custom_1', title: 'Part 1', start: 1, end: totalPdfPages, selected: true }];
    }
    renderTable();
    setStatus('Edit the rows, or add one per chapter.');
    return true;
  }
  if (fromUser && !okToReplaceRows()) return false;

  if (mode === 'bookmarks' && rawBookmarks.length === 0) { mode = 'fixed'; fromUser = false; }
  setModeUi(mode);
  if (mode === 'bookmarks') {
    activeItems = generateFromBookmarks(rawBookmarks, totalPdfPages, outlineDepthSelect.value);
    setStatus(`${activeItems.length} chapters from the PDF's bookmarks.`);
  } else {
    const interval = Math.max(1, parseInt(intervalInput.value, 10) || 10);
    intervalInput.value = interval;
    activeItems = generateFixedIntervals(totalPdfPages, interval);
    const parts = `${activeItems.length} part${activeItems.length === 1 ? '' : 's'} of up to ${interval} pages`;
    setStatus(rawBookmarks.length === 0 && !fromUser
      ? `This PDF has no bookmarks, so it is split into ${parts}. Change the size, or use Your own ranges.`
      : `${parts}.`);
  }
  currentMode = mode;
  rowsEdited = false;
  renderTable();
  return true;
}

let lastInterval = intervalInput.value;
let lastDepth = outlineDepthSelect.value;

document.querySelectorAll('input[name="splitMode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    if (!applyStrategy(true)) setModeUi(currentMode);
  });
});

intervalInput.addEventListener('change', () => {
  if (selectedMode() !== 'fixed' || !loadedPdfDoc) { lastInterval = intervalInput.value; return; }
  if (applyStrategy(true)) lastInterval = intervalInput.value;
  else intervalInput.value = lastInterval;
});

outlineDepthSelect.addEventListener('change', () => {
  if (selectedMode() !== 'bookmarks' || !loadedPdfDoc) { lastDepth = outlineDepthSelect.value; return; }
  if (applyStrategy(true)) lastDepth = outlineDepthSelect.value;
  else outlineDepthSelect.value = lastDepth;
});

// Printed-page offset: display and typing only; rows keep PDF pages.
pageOffsetInput.addEventListener('change', () => {
  const max = Math.max(1, totalPdfPages || 9999);
  const v = Math.max(1, Math.min(parseInt(pageOffsetInput.value, 10) || 1, max));
  pageOffsetInput.value = v;
  pageShift = v - 1;
  $('startHead').textContent = pageShift ? 'First (printed)' : 'First page';
  $('endHead').textContent = pageShift ? 'Last (printed)' : 'Last page';
  renderTable();
  if (loadedPdfDoc) setStatus(pageShift ? `Page numbers are printed numbers: printed page 1 is PDF page ${v}.` : 'Page numbers are PDF page numbers.');
});

// --- File ---
dropZone.addEventListener('click', () => pdfFileInput.click());
dropZone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    pdfFileInput.click();
  }
});
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) handleUploadedFile(e.dataTransfer.files[0]);
});
pdfFileInput.addEventListener('change', (e) => {
  if (e.target.files && e.target.files.length > 0) handleUploadedFile(e.target.files[0]);
  pdfFileInput.value = ''; // so the same file can be chosen again
});

async function handleUploadedFile(file) {
  if (!file || (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf')) {
    setStatus('That is not a PDF. Choose a .pdf file.', 'error');
    return;
  }
  if (isExtracting) return;
  const mb = file.size / (1024 * 1024);
  if (mb > LARGE_FILE_MB && !window.confirm(`This PDF is ${Math.round(mb)} MB. Files this large can crash a phone's browser. Open it anyway?`)) {
    return;
  }
  if (loadedPdfDoc && rowsEdited && !okToReplaceRows()) return;

  setStatus(`Reading ${file.name}...`);
  dropSubtitle.textContent = 'Reading pages and bookmarks...';

  // Parse into locals; commit only once the file has loaded.
  let doc, bookmarks;
  try {
    const buffer = await file.arrayBuffer();
    doc = await PDFLib.PDFDocument.load(buffer, { ignoreEncryption: true });
    bookmarks = await extractBookmarks(doc);
  } catch (err) {
    console.error(err);
    dropSubtitle.textContent = loadedPdfDoc ? 'Still using the PDF below.' : 'A textbook, manual or paper.';
    setStatus(`${file.name} could not be read. It may be damaged or password-protected; try another copy.`, 'error');
    return;
  }

  loadedPdfDoc = doc;
  sourceFileName = file.name;
  totalPdfPages = doc.getPageCount();
  rawBookmarks = bookmarks;
  rowsEdited = false;

  dropTitle.textContent = 'Choose a different PDF';
  dropSubtitle.textContent = 'Or drop one here.';
  fileNameLabel.textContent = file.name;
  fileSizeLabel.textContent = mb < 1 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${mb.toFixed(1)} MB`;
  filePagesCountLabel.textContent = `${totalPdfPages} pgs`;
  fileMetaStrip.hidden = false;
  pageOffsetInput.max = totalPdfPages;
  if (pageShift) { pageOffsetInput.value = 1; pageOffsetInput.dispatchEvent(new Event('change')); } // offsets belong to one book

  setModeUi(rawBookmarks.length > 0 ? 'bookmarks' : 'fixed');
  applyStrategy(false);
  if (doc.isEncrypted) {
    setStatus('This PDF is password-protected. Split files may come out blank; an unlocked copy works best.', 'error');
  }
}

resetAppBtn.addEventListener('click', () => {
  if (isExtracting) return;
  if (rowsEdited && !window.confirm('Remove this PDF and your edited chapters?')) return;
  loadedPdfDoc = null;
  sourceFileName = "Document.pdf";
  totalPdfPages = 0;
  rawBookmarks = [];
  activeItems = [];
  rowsEdited = false;
  pdfFileInput.value = '';

  dropTitle.textContent = 'Choose a PDF, or drop it here';
  dropSubtitle.textContent = 'A textbook, manual or paper.';
  fileMetaStrip.hidden = true;
  setModeUi(selectedMode());
  renderTable();
  setStatus('Choose a PDF to start.');
  dropZone.focus();
});

addRowBtn.addEventListener('click', () => {
  if (!loadedPdfDoc) {
    setStatus('Choose a PDF first.', 'error');
    return;
  }
  // Adding a row switches to Your own ranges and keeps the existing rows.
  currentMode = 'custom';
  setModeUi('custom');
  const last = activeItems[activeItems.length - 1];
  const start = last ? Math.min(last.end + 1, totalPdfPages) : 1;
  const end = Math.min(start + 5, totalPdfPages);
  activeItems.push({ id: `Custom_${activeItems.length + 1}`, title: `Chapter ${activeItems.length + 1}`, start, end, selected: true });
  rowsEdited = true;
  renderTable();
  const inputs = chapterTableBody.querySelectorAll('.row-title-input');
  if (inputs.length) inputs[inputs.length - 1].focus();
});

selectAllCheckbox.addEventListener('change', (e) => {
  activeItems.forEach(i => i.selected = e.target.checked);
  renderTable();
});

// --- Splitting ---
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function buildChapterPdf(item) {
  const end = Math.min(item.end, totalPdfPages);
  if (item.start < 1 || item.start > totalPdfPages || end < item.start) return null;
  const newDoc = await PDFLib.PDFDocument.create();
  const pageIndices = [];
  for (let p = item.start - 1; p < end; p++) pageIndices.push(p);
  const copied = await newDoc.copyPages(loadedPdfDoc, pageIndices);
  copied.forEach(p => newDoc.addPage(p));
  return newDoc.save();
}

async function exportSingleChapter(index, btn) {
  if (!loadedPdfDoc || isExtracting) return;
  const item = activeItems[index];
  const name = (cleanFileName(item.title) || `Chapter ${index + 1}`) + '.pdf';
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  setStatus(`Making ${name}...`);
  try {
    const bytes = await buildChapterPdf(item);
    if (!bytes) {
      setStatus(`"${item.title}" has no valid page range.`, 'error');
      return;
    }
    downloadBlob(new Blob([bytes], { type: 'application/pdf' }), name);
    setStatus(`Downloaded ${name} (${lenLabel(item)}). Check your Downloads.`, 'done');
  } catch (err) {
    console.error(err);
    setStatus(`${name} could not be made. Try a smaller range, or reload the page.`, 'error');
  } finally {
    if (btn && btn.isConnected) { btn.disabled = false; btn.textContent = 'PDF'; }
  }
}

function setProgress(pct, text) {
  progressBarFill.style.width = `${pct}%`;
  progressPercent.textContent = `${pct}%`;
  progressBar.setAttribute('aria-valuenow', String(pct));
  if (text) progressStatus.textContent = text;
}

function openProgress() {
  isExtractionCancelled = false;
  isExtracting = true;
  cancelExtractionBtn.disabled = false;
  cancelExtractionBtn.textContent = 'Cancel';
  setProgress(0, 'Starting');
  progressModal.hidden = false;
  cancelExtractionBtn.focus();
  updateSelectionCounts();
}

function closeProgress() {
  isExtracting = false;
  progressModal.hidden = true;
  updateSelectionCounts();
  extractZipBtn.focus();
}

extractZipBtn.addEventListener('click', async () => {
  if (!loadedPdfDoc || isExtracting) return;
  const selected = activeItems.filter(i => i.selected);
  if (selected.length === 0) {
    setStatus('Select at least one chapter.', 'error');
    return;
  }

  openProgress();
  const zipName = sourceFileName.replace(/\.pdf$/i, '') + '_Chapters.zip';
  let made = 0;
  try {
    const zip = new JSZip();
    const totalCount = selected.length;
    const pad = String(totalCount).length;

    for (let i = 0; i < totalCount; i++) {
      if (isExtractionCancelled) break;
      const item = selected[i];
      setProgress(Math.round((i / totalCount) * 90), `${i + 1} of ${totalCount}: ${item.title}`);
      const bytes = await buildChapterPdf(item);
      if (isExtractionCancelled) break;
      if (bytes) {
        const clean = cleanFileName(item.title) || `Part ${i + 1}`;
        zip.file(`${String(i + 1).padStart(pad, '0')} - ${clean}.pdf`, bytes);
        made++;
      }
      await new Promise(r => setTimeout(r, 15)); // let the page repaint
    }

    if (!isExtractionCancelled) {
      setProgress(95, 'Packing the ZIP');
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      if (!isExtractionCancelled) {
        setProgress(100, 'Done');
        downloadBlob(zipBlob, zipName);
        setStatus(`Downloaded ${zipName}: ${made} PDF${made === 1 ? '' : 's'}. Check your Downloads.`, 'done');
      }
    }
    if (isExtractionCancelled) setStatus('Cancelled. Nothing was downloaded.');
  } catch (err) {
    console.error(err);
    setStatus('The ZIP could not be made. Try fewer chapters at once, or reload the page.', 'error');
  } finally {
    closeProgress();
  }
});

function requestCancel() {
  if (!isExtracting) return;
  isExtractionCancelled = true;
  cancelExtractionBtn.disabled = true;
  cancelExtractionBtn.textContent = 'Cancelling...';
  progressStatus.textContent = 'Stopping after this chapter';
}

cancelExtractionBtn.addEventListener('click', requestCancel);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isExtracting) requestCancel();
});

// Initial render
setModeUi('bookmarks');
renderTable();

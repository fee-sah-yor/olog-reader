import type { LibraryItem } from '@/screens/home/types';

type ReaderHtmlOptions = {
  accent: string;
  background: string;
  book: LibraryItem;
  epubBody?: string;
  ink: string;
  secondary: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function buildPdfHtml({ accent, background, book, ink, secondary }: ReaderHtmlOptions) {
  const dataUri = book.base64 ? `data:application/pdf;base64,${book.base64}` : '';

  return `
<!doctype html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { margin: 0; background: ${background}; color: ${ink}; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    #toolbar { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: ${background}; border-bottom: 1px solid rgba(120,105,90,.22); color: ${secondary}; font-size: 13px; }
    button { border: 0; border-radius: 8px; padding: 8px 10px; background: ${accent}; color: #fff; font-weight: 700; }
    #viewer { padding: 18px 14px 40px; }
    canvas { display: block; width: 100%; height: auto; margin: 0 auto 18px; background: white; border-radius: 8px; box-shadow: 0 14px 40px rgba(0,0,0,.18); }
    object { width: 100%; height: 82vh; border: 0; border-radius: 8px; background: white; }
    .message { padding: 28px; line-height: 1.55; }
  </style>
</head>
<body>
  <div id="toolbar"><button onclick="renderPdf()">Render PDF</button><span id="status">${escapeHtml(book.fileName ?? book.title)}</span></div>
  <div id="viewer">${dataUri ? `<object data="${dataUri}" type="application/pdf"></object>` : '<div class="message">This sample book has no attached PDF yet. Upload a PDF to read it here.</div>'}</div>
  <script src="https://unpkg.com/pdfjs-dist@6.1.200/build/pdf.min.mjs" type="module"></script>
  <script type="module">
    const dataUri = ${JSON.stringify(dataUri)};
    const status = document.getElementById('status');
    const viewer = document.getElementById('viewer');
    window.renderPdf = async function renderPdf() {
      if (!dataUri) return;
      try {
        const pdfjsLib = await import('https://unpkg.com/pdfjs-dist@6.1.200/build/pdf.mjs');
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@6.1.200/build/pdf.worker.mjs';
        const bytes = Uint8Array.from(atob(dataUri.split(',')[1]), c => c.charCodeAt(0));
        const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
        viewer.innerHTML = '';
        status.textContent = pdf.numPages + ' pages';
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const viewport = page.getViewport({ scale: 1.35 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          viewer.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
          window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'progress', page: pageNumber, progress: Math.round((pageNumber / pdf.numPages) * 100) }));
        }
      } catch (error) {
        status.textContent = 'PDF fallback view';
      }
    };
  </script>
</body>
</html>`;
}

function buildEpubHtml({ accent, background, book, epubBody, ink, secondary }: ReaderHtmlOptions) {
  return `
<!doctype html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { margin: 0; background: ${background}; color: ${ink}; font-family: Georgia, "Times New Roman", serif; }
    header { position: sticky; top: 0; background: ${background}; border-bottom: 1px solid rgba(120,105,90,.22); padding: 12px 18px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: ${secondary}; }
    main { max-width: 720px; margin: 0 auto; padding: 24px 22px 64px; font-size: 19px; line-height: 1.72; }
    h1, h2, h3 { color: ${ink}; line-height: 1.18; }
    a { color: ${accent}; }
    img { max-width: 100%; height: auto; }
    hr { border: 0; border-top: 1px solid rgba(120,105,90,.22); margin: 32px 0; }
    .message { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; line-height: 1.55; color: ${secondary}; }
  </style>
</head>
<body>
  <header>${escapeHtml(book.fileName ?? book.title)}</header>
  <main>${epubBody ?? '<p class="message">This sample book has no attached EPUB yet. Upload an EPUB to read it here.</p>'}</main>
  <script>
    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.round((window.scrollY / max) * 100);
      window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'progress', progress, page: progress }));
    });
  </script>
</body>
</html>`;
}

export function buildReaderHtml(options: ReaderHtmlOptions) {
  if (options.book.readerType === 'epub') {
    return buildEpubHtml(options);
  }

  return buildPdfHtml(options);
}

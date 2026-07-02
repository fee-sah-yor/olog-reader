import JSZip from 'jszip';

function dirname(path: string) {
  const parts = path.split('/');
  parts.pop();
  return parts.join('/');
}

function joinPath(base: string, child: string) {
  if (!base) {
    return child;
  }

  return `${base}/${child}`.replace(/\/+/g, '/');
}

function getAttribute(source: string, attribute: string) {
  const match = source.match(new RegExp(`${attribute}=["']([^"']+)["']`, 'i'));
  return match?.[1];
}

function getMimeFromPath(path: string) {
  const extension = path.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'gif':
      return 'image/gif';
    case 'svg':
      return 'image/svg+xml';
    default:
      return 'image/jpeg';
  }
}

export async function extractBookCover(base64: string | undefined, readerType: 'pdf' | 'epub' | 'unsupported' | undefined) {
  if (!base64 || readerType !== 'epub') {
    return undefined;
  }

  try {
    const zip = await JSZip.loadAsync(base64, { base64: true });
    const container = await zip.file('META-INF/container.xml')?.async('string');
    const opfPath = container?.match(/full-path=["']([^"']+)["']/i)?.[1];

    if (!opfPath) {
      return undefined;
    }

    const opf = await zip.file(opfPath)?.async('string');
    const opfDir = dirname(opfPath);

    if (!opf) {
      return undefined;
    }

    const coverMetaId = opf.match(/<meta[^>]+name=["']cover["'][^>]+content=["']([^"']+)["'][^>]*>/i)?.[1];
    const itemMatches = [...opf.matchAll(/<item\b[^>]*>/gi)].map((match) => match[0]);
    const coverItem =
      itemMatches.find((item) => getAttribute(item, 'id') === coverMetaId) ??
      itemMatches.find((item) => getAttribute(item, 'properties')?.includes('cover-image')) ??
      itemMatches.find((item) => /cover/i.test(getAttribute(item, 'href') ?? ''));

    const coverHref = coverItem ? getAttribute(coverItem, 'href') : undefined;

    if (!coverHref) {
      return undefined;
    }

    const coverPath = joinPath(opfDir, coverHref);
    const coverFile = zip.file(coverPath);
    const coverBase64 = await coverFile?.async('base64');

    if (!coverBase64) {
      return undefined;
    }

    return `data:${getMimeFromPath(coverPath)};base64,${coverBase64}`;
  } catch {
    return undefined;
  }
}

export async function extractEpubHtml(base64: string | undefined) {
  if (!base64) {
    return undefined;
  }

  try {
    const zip = await JSZip.loadAsync(base64, { base64: true });
    const container = await zip.file('META-INF/container.xml')?.async('string');
    const opfPath = container?.match(/full-path=["']([^"']+)["']/i)?.[1];

    if (!opfPath) {
      return undefined;
    }

    const opf = await zip.file(opfPath)?.async('string');
    const opfDir = dirname(opfPath);

    if (!opf) {
      return undefined;
    }

    const manifest = new Map<string, string>();
    [...opf.matchAll(/<item\b[^>]*>/gi)].forEach((match) => {
      const item = match[0];
      const id = getAttribute(item, 'id');
      const href = getAttribute(item, 'href');

      if (id && href) {
        manifest.set(id, joinPath(opfDir, href));
      }
    });

    const spineIds = [...opf.matchAll(/<itemref\b[^>]*>/gi)]
      .map((match) => getAttribute(match[0], 'idref'))
      .filter(Boolean) as string[];
    const chapterPaths = spineIds.map((id) => manifest.get(id)).filter(Boolean) as string[];
    const chapters = await Promise.all(
      chapterPaths.slice(0, 30).map(async (chapterPath) => zip.file(chapterPath)?.async('string'))
    );

    const body = chapters
      .filter(Boolean)
      .map((chapter) =>
        String(chapter)
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<link\b[^>]*>/gi, '')
      )
      .join('<hr />');

    return body || undefined;
  } catch {
    return undefined;
  }
}

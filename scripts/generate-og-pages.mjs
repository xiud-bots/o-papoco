import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const siteUrl = (process.env.SITE_URL || 'https://opapoco.vercel.app').replace(/\/+$/, '');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMimeType(imagePath) {
  const ext = path.extname(imagePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'image/jpeg';
}

function getPngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function getJpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9) continue;
    const length = buf.readUInt16BE(offset);
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      return {
        height: buf.readUInt16BE(offset + 3),
        width: buf.readUInt16BE(offset + 5),
      };
    }
    offset += length;
  }
  return null;
}

async function getImageDimensions(relativeImagePath) {
  try {
    const cleanRel = relativeImagePath.replace(/^\/+/, '');
    const filePath = path.join(publicDir, cleanRel);
    const buf = await fs.readFile(filePath);
    const ext = path.extname(cleanRel).toLowerCase();
    if (ext === '.png') return getPngSize(buf);
    if (ext === '.jpg' || ext === '.jpeg') return getJpegSize(buf);
    return null;
  } catch {
    return null;
  }
}

function buildMetaTags({ title, description, url, imageUrl, imageType, dimensions }) {
  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta property="og:site_name" content="O Papoco" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:type" content="${escapeHtml(imageType)}" />`,
    ...(dimensions
      ? [
          `<meta property="og:image:width" content="${dimensions.width}" />`,
          `<meta property="og:image:height" content="${dimensions.height}" />`,
        ]
      : []),
    `<meta property="og:image:alt" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  ];
  return tags.map((tag) => `    ${tag}`).join('\n');
}

function injectHeadMetadata(template, pageTitle, metaTags) {
  const withTitle = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(pageTitle)}</title>`,
  );
  return withTitle.replace('</head>', `${metaTags}\n  </head>`);
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const mod = await vite.ssrLoadModule('/src/data/articles.ts');
    const articles = mod.ARTICLES ?? [];
    if (!Array.isArray(articles) || articles.length === 0) {
      throw new Error('No articles found in src/data/articles.ts');
    }

    const hero = articles.find((a) => a.featured === 'hero') ?? articles[0];
    const heroImageUrl = hero.image.startsWith('http')
      ? hero.image
      : `${siteUrl}${hero.image.startsWith('/') ? '' : '/'}${hero.image}`;
    const heroDims = hero.image.startsWith('http') ? null : await getImageDimensions(hero.image);
    const homeMeta = buildMetaTags({
      title: hero.title,
      description: hero.subtitle,
      url: `${siteUrl}/`,
      imageUrl: heroImageUrl,
      imageType: getMimeType(hero.image),
      dimensions: heroDims,
    });
    await fs.writeFile(
      templatePath,
      injectHeadMetadata(
        template,
        'O Papoco — Notícias sem nenhuma credibilidade | Monteiro - PB',
        homeMeta,
      ),
      'utf8',
    );

    const outDir = path.join(distDir, 'noticia');
    await fs.mkdir(outDir, { recursive: true });

    const dimCache = new Map();
    for (const article of articles) {
      const encodedSlug = encodeURIComponent(article.slug);
      const imagePath = article.image.startsWith('/') ? article.image : `/${article.image}`;
      const imageUrl = article.image.startsWith('http') ? article.image : `${siteUrl}${imagePath}`;

      let dimensions = null;
      if (!article.image.startsWith('http')) {
        if (!dimCache.has(imagePath)) {
          dimCache.set(imagePath, await getImageDimensions(imagePath));
        }
        dimensions = dimCache.get(imagePath);
      }

      const meta = buildMetaTags({
        title: article.title,
        description: article.subtitle,
        url: `${siteUrl}/noticia/${encodedSlug}`,
        imageUrl,
        imageType: getMimeType(article.image),
        dimensions,
      });

      const html = injectHeadMetadata(template, `${article.title} | O Papoco`, meta);
      await fs.writeFile(path.join(outDir, `${article.slug}.html`), html, 'utf8');
    }

    console.log(`[og] Generated Open Graph pages for ${articles.length} articles + index.html`);
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error('[og] Failed to generate Open Graph pages:', err);
  process.exit(1);
});

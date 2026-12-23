// Runs after the build on Netlify, which provides the site's address as URL.
// LinkedIn and WhatsApp need the full address of the preview picture.
import { readFile, writeFile } from 'node:fs/promises';

const file = 'dist/vaishali-portfolio/browser/index.html';
const site = process.env.URL?.replace(/\/$/, '');

if (site?.startsWith('http')) {
  const html = await readFile(file, 'utf8');
  await writeFile(
    file,
    html
      .replace('content="images/share.jpg"', `content="${site}/images/share.jpg"`)
      .replace(
        '<meta property="og:type"',
        `<link rel="canonical" href="${site}/">\n  <meta property="og:url" content="${site}/">\n  <meta property="og:type"`,
      ),
  );
  console.log(`Link preview set for ${site}`);
}

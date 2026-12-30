// GitHub Pages cannot send HTTP redirects, so publish a forwarding page there instead of the site.
// The old resume URL keeps working by serving the current file, and the Search Console
// verification file stays so the old property can still be managed.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://www.prabhath.org.in/';
const root = join(import.meta.dirname, '..');
const out = join(root, 'dist/pages-redirect');
mkdirSync(out, { recursive: true });

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Prabhath Kumar has moved to prabhath.org.in</title>
<link rel="canonical" href="${site}">
<meta http-equiv="refresh" content="0; url=${site}">
<script>location.replace('${site}' + location.pathname.replace(/^\\/portfolio\\/?/, '') + location.search + location.hash)</script>
</head>
<body><p>This site has moved to <a href="${site}">www.prabhath.org.in</a>.</p></body>
</html>
`;

// 404.html catches every deeper old link and forwards it with its path.
for (const name of ['index.html', '404.html']) writeFileSync(join(out, name), html);
for (const name of ['resume.pdf', 'googleb34bd24cf3bf68c1.html']) copyFileSync(join(root, 'public', name), join(out, name));
console.log(`Redirect pages written to ${out}`);

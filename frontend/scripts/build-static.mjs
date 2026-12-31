// Builds the site as plain files for cPanel (or any Apache/LiteSpeed host) and packs them into site-static.zip.
// Usage: NEXT_PUBLIC_SITE_URL=https://example.com npm run build:static
import { execFileSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';

rmSync('out', { recursive: true, force: true });
rmSync('site-static.zip', { force: true });
execFileSync('npx', ['next', 'build'], { stdio: 'inherit', env: { ...process.env, STATIC_EXPORT: '1' } });

// English pages have no prefix, so out/en/ becomes the top level.
cpSync('out/en', 'out', { recursive: true });
rmSync('out/en', { recursive: true });

// Same redirects as next.config.ts. The live .htaccess also has the host's PHP lines and the https redirect: merge, don't overwrite.
const old = {
  'who-we-are': '/about/who-we-are/',
  'what-we-do': '/services/',
  'what-we-offer': '/services/',
  'family-meeting-trip': '/services/reunion-support/',
  gallery: '/',
  'contact-us': '/contact/',
  'terms-and-conditions': '/our-standards/privacy-and-confidentiality/',
  'privacy-policy': '/our-standards/privacy-and-confidentiality/',
};
writeFileSync('out/.htaccess', `Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset UTF-8

${Object.entries(old).map(([from, to]) => `RedirectMatch 301 ^/${from}/?$ ${to}`).join('\n')}
RedirectMatch 301 ^/en/?$ /
RedirectMatch 301 ^/en/(.+)$ /$1

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Content-Security-Policy "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
  # Next.js keeps page data in .txt files; they should not show up as search results.
  <FilesMatch "^(index|__next.*)\\.txt$">
    Header set X-Robots-Tag "noindex"
  </FilesMatch>
  <FilesMatch "\\.(html|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\\.(jpg|jpeg|png|webp|svg|woff2)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`);
// Names in these folders change whenever the file changes, so browsers may keep them for a year. Separate files, so the
// live .htaccess in the top folder doesn't need to change.
for (const dir of ['out/_next/static', 'out/fonts']) {
  writeFileSync(`${dir}/.htaccess`, `<IfModule mod_headers.c>
  <FilesMatch ".">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`);
}
execFileSync('zip', ['-qr', '../site-static.zip', '.'], { cwd: 'out' });
console.log('Ready: site-static.zip');

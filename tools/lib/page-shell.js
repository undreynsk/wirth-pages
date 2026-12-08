/* The shell every generated sub-page is built from.

   Header, footer and CSS are lifted verbatim out of the matching index.html,
   so a sub-page can never drift away from the landing page: after editing the
   header, re-run the builders. Only the <main> part is written per page.

   Anchors need rewriting, because a link like #about leads nowhere from a
   separate document. The language switcher is the exception: it uses href="#"
   as a no-op and has to keep it. */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');

const HERO_MARKER = '  <!-- ─────────────────────── HERO';
const FOOTER_MARKER = '  <!-- ─────────────────────── FOOTER';

/* Builds the head and tail for one variant.
     variant  'vs2' or 'vs3'
     titleKey i18n key that sets <title> once the dictionary loads
     title    the German <title> shown before that
     forms    true to keep forms.js - only pages that carry a form need it */
function shell(variant, { titleKey, title, forms = false }) {
  const src = fs.readFileSync(path.join(ROOT, variant, 'index.html'), 'utf8');

  const heroAt = src.indexOf(HERO_MARKER);
  const footerAt = src.indexOf(FOOTER_MARKER);
  if (heroAt < 0 || footerAt < 0) throw new Error('markers not found in ' + variant + '/index.html');

  const relink = (s) => s
    .replace(/href="#"/g, 'href="index.html"')
    .replace(/href="#(features|screenshot|training|news|about|download)"/g, 'href="index.html#$1"');

  const head = relink(src.slice(0, heroAt))
    .replace('<html lang="de">', '<html lang="de" data-i18n-title="' + titleKey + '">')
    .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(data-lang-option="[a-z]{2}"[^>]*)href="index\.html"/g, '$1href="#"')
    .replace(/href="index\.html"(\s+data-lang-option)/g, 'href="#"$1');

  let tail = relink(src.slice(footerAt));
  if (!forms) tail = tail.replace(/\s*<script src="\.\.\/forms\.js"><\/script>/, '');

  return { head, tail };
}

/* Writes one generated page and reports it. */
function write(variant, file, head, main, tail) {
  fs.writeFileSync(path.join(ROOT, variant, file), head + main + tail);
  console.log('written', variant + '/' + file);
}

module.exports = { shell, write, ROOT };

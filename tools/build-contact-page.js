/* Generates vs2/kontakt.html and vs3/kontakt.html.

   Header, footer and CSS come from the shared shell, which lifts them out of
   the matching index.html; only the <main> content below belongs to the
   contact page. After editing the header on the landing page, re-run:

       node tools/build-contact-page.js

   The form carries the fields of the old wirthsim.com contact form and is sent
   by forms.js, the same way the download gate is. */

const { shell, write } = require('./lib/page-shell');

const LINKEDIN = 'https://www.linkedin.com/in/wirthsim/';

const ICON_LINKEDIN = '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>';

const THEMES = {
  vs2: {
    badge: 'inline-block glass rounded-full px-4 py-1.5 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4',
    title: 'text-3xl lg:text-5xl font-black mb-6',
    text: 'text-slate-400 leading-relaxed',
    card: 'glass rounded-2xl p-6 lg:p-10',
    formTitle: 'text-xl font-bold mb-6',
    label: 'block text-sm font-medium text-slate-300 mb-1.5',
    star: 'text-blue-400',
    hint: 'text-slate-500 text-xs',
    small: 'text-xs text-slate-500',
    linkedin: 'mb-6 flex items-center gap-2 text-sm text-slate-400',
    successIcon: 'w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0',
    back: 'inline-flex items-center gap-3 px-5 py-3 rounded-xl glass hover:bg-white/5 transition-colors text-slate-200 font-medium mt-12',
    backIcon: 'w-5 h-5 text-blue-400 flex-shrink-0'
  },
  vs3: {
    badge: 'inline-block bg-cyan-50 border border-cyan-100 rounded-full px-4 py-1.5 text-xs font-semibold text-cyan-700 tracking-wider uppercase mb-4',
    title: 'text-3xl lg:text-5xl font-black mb-6 text-slate-900',
    text: 'text-slate-600 leading-relaxed',
    card: 'bg-white border border-slate-200 rounded-2xl p-6 lg:p-10 shadow-sm',
    formTitle: 'text-xl font-bold text-slate-900 mb-6',
    label: 'block text-sm font-medium text-slate-700 mb-1.5',
    star: 'text-blue-600',
    hint: 'text-slate-400 text-xs',
    small: 'text-xs text-slate-400',
    linkedin: 'mb-6 flex items-center gap-2 text-sm text-slate-500',
    successIcon: 'w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0',
    back: 'inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors text-slate-700 font-medium shadow-sm mt-12',
    backIcon: 'w-5 h-5 text-blue-600 flex-shrink-0'
  }
};

function main(t) {
  return `
  <!-- ─────────────────────── KONTAKT ─────────────────────── -->
  <section id="contact" class="pt-32 pb-24 lg:pt-40 lg:pb-32">
    <div class="max-w-2xl mx-auto px-6 lg:px-8">

      <div class="${t.badge}" data-i18n="contact.badge">Kontakt</div>
      <h1 class="${t.title}" data-i18n="contact.title">Nehmen Sie <span class="gradient-text">Kontakt</span> auf</h1>

      <p class="${t.text} mb-10" data-i18n="contact.desc">
        Bei Fragen oder Anregungen zu WirthSim stehen wir Ihnen gerne zur Verfügung.
        Wir melden uns so rasch als möglich bei Ihnen.
      </p>

      <div data-form-root class="${t.card}">
        <!-- STATE: FORM -->
        <div data-state-form>
          <h2 class="${t.formTitle}" data-i18n="contact.formTitle">Mitteilung senden</h2>

          <p class="${t.linkedin}">
            <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">${ICON_LINKEDIN}</svg>
            <span data-i18n="contact.linkedinIntro">Sie können Hermann Wirth auch über LinkedIn kontaktieren:</span>
            <a href="${LINKEDIN}" target="_blank" rel="noopener" class="link-inline" data-i18n="contact.linkedin">Kontakt Linkedin</a>
          </p>

          <form data-mailform="contact" novalidate class="space-y-4">
            <!-- honeypot (hidden from humans) -->
            <input type="text" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;" aria-hidden="true">

            <div>
              <label class="${t.label}">
                <span data-i18n="form.name">Name und Vorname</span> <span class="${t.star}">*</span>
              </label>
              <input type="text" name="name" required class="w-full px-4 py-3 rounded-xl text-sm">
            </div>

            <div>
              <label class="${t.label}">
                <span data-i18n="form.email">E-Mail</span> <span class="${t.star}">*</span>
              </label>
              <input type="email" name="email" required class="w-full px-4 py-3 rounded-xl text-sm">
            </div>

            <div>
              <label class="${t.label}">
                <span data-i18n="form.company">Firma</span>
                <span class="${t.hint}">(<span data-i18n="form.companyOpt">optional</span>)</span>
              </label>
              <input type="text" name="company" class="w-full px-4 py-3 rounded-xl text-sm">
            </div>

            <div>
              <label class="${t.label}">
                <span data-i18n="form.message">Mitteilung</span> <span class="${t.star}">*</span>
              </label>
              <textarea name="message" rows="6" required class="w-full px-4 py-3 rounded-xl text-sm resize-none"></textarea>
            </div>

            <p class="${t.small}" data-i18n="form.required">* Pflichtfeld</p>

            <button type="submit" data-submit-btn class="btn-primary w-full flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white text-base disabled:opacity-60">
              <span data-label-idle data-i18n="contact.submit">Mitteilung senden</span>
              <span data-label-sending class="hidden" data-i18n="form.sending">Wird gesendet…</span>
            </button>

            <p class="${t.small} text-center leading-relaxed" data-i18n="form.privacy">Ihre Daten werden ausschließlich zur Kontaktaufnahme verwendet und nicht an Dritte weitergegeben. Mehr dazu in der <a href="datenschutz.html" class="link-inline">Datenschutzerklärung</a>.</p>
          </form>
        </div>

        <!-- STATE: SUCCESS -->
        <div data-state-success class="hidden">
          <div class="flex items-center gap-3">
            <div class="${t.successIcon}">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
            </div>
            <div>
              <h2 class="text-lg font-bold" data-i18n="contact.successTitle">Vielen Dank!</h2>
              <p class="${t.text} text-sm" data-i18n="contact.successDesc">Ihre Mitteilung wurde gesendet. Wir melden uns bei Ihnen.</p>
            </div>
          </div>
        </div>
      </div>

      <a href="index.html" class="${t.back}">
        <svg class="${t.backIcon}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
        </svg>
        <span data-i18n="contact.back">Zurück zur Startseite</span>
      </a>

    </div>
  </section>
`;
}

for (const variant of ['vs2', 'vs3']) {
  const { head, tail } = shell(variant, {
    titleKey: 'contact.metaTitle',
    title: 'WirthSim - Kontakt',
    forms: true
  });
  write(variant, 'kontakt.html', head, main(THEMES[variant]), tail);
}

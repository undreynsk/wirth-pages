/* Generates the two legal pages in both variants:
     datenschutz.html - privacy policy under the Swiss nDSG
     impressum.html   - legal notice

   Header, footer and CSS come from the shared shell, like the docs and the
   contact page. The text is German only, as agreed: only the German version
   is legally binding, so the other languages show a one-line note instead
   of a translation. After editing the header on the landing page, re-run:

       node tools/build-legal-pages.js

   The privacy policy is Hermann's text of 09/Dec/26, aligned with what the
   site actually does: no cookies and no tracking today, Hermann's consent rules
   kept for the future, forms sent through Web3Forms. */

const { shell, write } = require('./lib/page-shell');

const THEMES = {
  vs2: {
    badge: 'inline-block glass rounded-full px-4 py-1.5 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4',
    title: 'text-3xl lg:text-5xl font-black mb-4',
    note: 'text-sm text-amber-300 mb-6 empty:hidden',
    meta: 'text-sm text-slate-500 mb-10',
    h2: 'text-xl font-bold mt-10 mb-3',
    text: 'text-slate-400 leading-relaxed mb-3',
    back: 'inline-flex items-center gap-3 px-5 py-3 rounded-xl glass hover:bg-white/5 transition-colors text-slate-200 font-medium mt-12',
    backIcon: 'w-5 h-5 text-blue-400 flex-shrink-0'
  },
  vs3: {
    badge: 'inline-block bg-cyan-50 border border-cyan-100 rounded-full px-4 py-1.5 text-xs font-semibold text-cyan-700 tracking-wider uppercase mb-4',
    title: 'text-3xl lg:text-5xl font-black mb-4 text-slate-900',
    note: 'text-sm text-amber-700 mb-6 empty:hidden',
    meta: 'text-sm text-slate-400 mb-10',
    h2: 'text-xl font-bold mt-10 mb-3 text-slate-900',
    text: 'text-slate-600 leading-relaxed mb-3',
    back: 'inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors text-slate-700 font-medium shadow-sm mt-12',
    backIcon: 'w-5 h-5 text-blue-600 flex-shrink-0'
  }
};

const ADDRESS = `A.Lern.Plan GmbH<br>
          Hermann Wirth<br>
          Dählenweg 12<br>
          3054 Schüpfen, Schweiz<br>
          E-Mail: <a href="mailto:hermann.wirth@wirthsim.com" class="link-inline">hermann.wirth@wirthsim.com</a>`;

/* [heading, [paragraphs]] - paragraphs may carry inline HTML */
const PRIVACY = [
  ['1. Verantwortliche Stelle', [
    'Verantwortlich für die Bearbeitung von Personendaten auf dieser Website ist:',
    ADDRESS
  ]],
  ['2. Welche Personendaten wir bearbeiten', [
    'Wir bearbeiten Personendaten, die Sie uns aktiv übermitteln, etwa wenn Sie uns kontaktieren, sowie technische Daten, die beim Besuch der Website automatisch anfallen (siehe Abschnitt Hosting). Aktiv übermittelte Daten können Name, E-Mail-Adresse, Telefonnummer, Firmenname und der Inhalt Ihrer Nachricht sein.'
  ]],
  ['3. Zweck der Bearbeitung', [
    'Wir bearbeiten Ihre Daten, um Ihre Anfrage zu beantworten, unsere Leistungen zu erbringen und, sofern gewünscht, ein Angebot zu erstellen. Die Bearbeitung stützt sich je nach Fall auf Ihre Einwilligung, auf die Anbahnung oder Erfüllung eines Vertrags sowie auf unser berechtigtes Interesse an einem sicheren Websitebetrieb. Wir bearbeiten Ihre Daten nach Treu und Glauben, verhältnismässig und nur zu dem Ihnen mitgeteilten Zweck.'
  ]],
  ['4. Hosting und Server-Logs', [
    'Diese Website wird bei der Metanet AG in der Schweiz gehostet. Beim Aufruf der Website verarbeitet der Hosting-Anbieter automatisch technische Zugriffsdaten (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs, abgerufene Seite, Browsertyp), um den sicheren und stabilen Betrieb sicherzustellen.'
  ]],
  ['5. Aufbewahrungsdauer', [
    'Wir bewahren Personendaten nur so lange auf, wie es für die genannten Zwecke oder aufgrund gesetzlicher Pflichten erforderlich ist. Handelsrechtliche Aufbewahrungspflichten können längere Fristen vorsehen (Art. 958f OR, in der Regel 10 Jahre). Anfragen, die nicht zu einem Auftrag führen, löschen wir spätestens [ANZAHL] Monate nach dem letzten Kontakt.'
  ]],
  ['6. Ihre Rechte', [
    'Nach dem Schweizer Datenschutzgesetz (nDSG) haben Sie das Recht auf Auskunft über die zu Ihrer Person bearbeiteten Daten, auf Berichtigung unrichtiger Daten sowie auf Herausgabe oder Übertragung Ihrer Daten. Sie können zudem verlangen, dass wir Ihre Daten löschen oder, sofern eine Löschung nicht möglich ist, die Bearbeitung sperren, soweit keine gesetzliche Aufbewahrungspflicht entgegensteht. Sie haben ausserdem das Recht, eine Erläuterung zu einer allfälligen automatisierten Einzelentscheidung zu verlangen (Art. 30 nDSG).',
    'Wenden Sie sich dazu an uns über die in Abschnitt 1 genannten Kontaktangaben. Sie haben ausserdem das Recht, beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB, <a href="https://www.edoeb.admin.ch" target="_blank" rel="noopener" class="link-inline">www.edoeb.admin.ch</a>) Beschwerde zu erheben.'
  ]],
  ['7. Datensicherheit', [
    'Ihre Daten werden über eine verschlüsselte HTTPS-Verbindung (TLS) übertragen. Wir treffen angemessene technische und organisatorische Massnahmen, um Ihre Daten vor Verlust, Missbrauch und unbefugtem Zugriff zu schützen.'
  ]],
  ['8. Kontakt- und Download-Formular', [
    'Wenn Sie uns über das Kontaktformular schreiben oder vor dem Download das Formular ausfüllen, bearbeiten wir die von Ihnen angegebenen Daten (Name, E-Mail-Adresse, Firma, Nachricht), um Ihre Anfrage zu beantworten. Ohne diese Angaben können wir Ihre Anfrage nicht bearbeiten.',
    'Die Formulare werden über den Dienst Web3Forms (web3forms.com) übermittelt, der Ihre Angaben per E-Mail an uns weiterleitet. Dabei werden Ihre Angaben über die Server dieses Dienstes übertragen.'
  ]],
  ['9. Cookies', [
    'Derzeit setzt diese Website keine Cookies ein. Schriftarten werden von unserem eigenen Server geladen, und Ihre Sprachwahl wird nur lokal in Ihrem Browser gespeichert und nicht an uns übermittelt.',
    'Technisch notwendige Cookies sind für den Betrieb erforderlich und werden ohne Einwilligung gesetzt. Cookies, die nicht notwendig sind (z. B. für Statistik oder Marketing), setzen wir nur mit Ihrer Einwilligung, die Sie jederzeit mit Wirkung für die Zukunft widerrufen können.'
  ]],
  ['10. Tracking und Analyse', [
    'Derzeit setzt diese Website keine Analyse-, Tracking- oder Werbedienste ein. Sollten wir künftig solche Dienste nutzen (z. B. Google Analytics, Google Ads oder Meta-Pixel), werden diese erst nach Ihrer Einwilligung aktiviert, und wir passen diese Datenschutzerklärung vorher an.'
  ]],
  ['11. Links zu LinkedIn', [
    'Diese Website enthält Links zu LinkedIn. Erst wenn Sie einen solchen Link anklicken, werden Daten an LinkedIn übermittelt; dafür gilt die Datenschutzerklärung von LinkedIn.'
  ]],
  ['12. Änderungen dieser Datenschutzerklärung', [
    'Wir können diese Datenschutzerklärung jederzeit anpassen. Massgebend ist die jeweils auf dieser Website veröffentlichte Fassung.'
  ]]
];

const IMPRINT = [
  ['Kontaktadresse', [ADDRESS]]
];

/* Renders one legal page: badge, title, the "German only" note, sections, back link. */
function page(t, { badge, title, meta, sections }) {
  const body = sections.map(([h, ps]) => `
        <h2 class="${t.h2}">${h}</h2>
${ps.map((p) => `        <p class="${t.text}">${p}</p>`).join('\n')}`).join('\n');

  return `
  <!-- ─────────────────────── LEGAL ─────────────────────── -->
  <section class="pt-32 pb-24 lg:pt-40 lg:pb-32">
    <div class="max-w-3xl mx-auto px-6 lg:px-8">

      <div class="${t.badge}">${badge}</div>
      <h1 class="${t.title}">${title}</h1>
      <p class="${t.note}" data-i18n="legal.germanOnly"></p>
${meta ? `      <p class="${t.meta}">${meta}</p>\n` : ''}
      <div lang="de">${body}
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

const PAGES = [
  ['datenschutz.html', 'privacy.metaTitle', 'WirthSim - Datenschutzerklärung', {
    badge: 'Datenschutz',
    title: 'Datenschutzerklärung',
    meta: 'Stand: 9.12.2026 - nach neuem Schweizer Datenschutzgesetz (nDSG)',
    sections: PRIVACY
  }],
  ['impressum.html', 'imprint.metaTitle', 'WirthSim - Impressum', {
    badge: 'Impressum',
    title: 'Impressum',
    sections: IMPRINT
  }]
];

for (const variant of ['vs2', 'vs3']) {
  for (const [file, titleKey, title, content] of PAGES) {
    const { head, tail } = shell(variant, { titleKey, title });
    write(variant, file, head, page(THEMES[variant], content), tail);
  }
}

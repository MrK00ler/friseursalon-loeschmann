{
/* ---------- Daten: hier Preise, Texte und Zeiten ändern ---------- */
// pics: je Gruppe zwei Fotos, die Behandlungen daraus zeigen (Datei in img/, Bildbeschreibung)
const CATS = [
  { id: 'schnitt', name: 'Schnitt', pics: [['kurz', 'Kurzhaarschnitt: Das Oberhaar wird mit der Schere gekürzt'], ['langhaar', 'Schnitt langes Haar: Eine Strähne wird mit dem Kamm hochgezogen und geschnitten']] },
  { id: 'farbe', name: 'Farbe', pics: [['faerben', 'Blondierung mit Pinsel, Folien und Handschuhen von oben gesehen'], ['balayage', 'Fertige Balayage: langes Haar mit hellen Strähnen von hinten']] },
  { id: 'styling', name: 'Styling und Hochstecken', pics: [['hochsteck', 'Hände stecken eine geflochtene Hochsteckfrisur fest'], ['foehn', 'Föhnfrisur: Haare werden mit Föhn und Rundbürste geformt']] },
  { id: 'bart', name: 'Bart', pics: [['bartschere', 'Ein Vollbart wird mit der Schere in Form geschnitten'], ['rasierschaum', 'Nassrasur: Rasierschaum wird mit dem Pinsel am Hals aufgetragen']] },
  { id: 'kopf', name: 'Beratung, Kopf und Gesicht', pics: [['waschen', 'Haare werden am Waschbecken ausgespült'], ['gesicht', 'Gesichtsbehandlung: Eine Maske wird mit dem Pinsel aufgetragen']] },
  { id: 'extras', name: 'Extras', lead: 'Zu jeder Behandlung dazubuchbar, ohne Zeitaufschlag.', pics: [['snacks', 'Snackteller mit Käse, Wurst, Oliven und Brot'], ['pizza', 'Salamipizza im Karton']] },
];
// id, Gruppe, Name, Beschreibung, Minuten, Preis in Euro
const SERV = [
  ['kurz', 'schnitt', 'Kurzhaarschnitt', 'Waschen, schneiden, föhnen, noch einmal nachschneiden', 240, 4870],
  ['mittel', 'schnitt', 'Schnitt mittellang', 'Bis zur Schulter. Jede Strähne wird vorher besprochen', 300, 8930],
  ['lang', 'schnitt', 'Schnitt langes Haar', 'Ab der Schulter, mit zwei Pausen', 360, 14650],
  ['spitzen', 'schnitt', 'Nur die Spitzen', 'Auf Wunsch wird mit dem Zollstock nachgemessen', 150, 3280],
  ['pony', 'schnitt', 'Pony nachschneiden', 'Vier Schnitte mit Bedenkzeit dazwischen', 90, 2390],
  ['kind', 'schnitt', 'Kinderschnitt', 'Bis 12 Jahre, mit einem ausgeschlafenen Elternteil', 240, 3940],
  ['ansatz', 'farbe', 'Ansatzfarbe', 'Nachwuchs bis 3 cm', 360, 11900],
  ['gloss', 'farbe', 'Glossing', 'Glanz und Tönung ohne Ammoniak', 240, 7820],
  ['folie', 'farbe', 'Foliensträhnen', 'Jede Folie wird von Hand gefaltet', 720, 22700],
  ['balayage', 'farbe', 'Balayage', 'Freihand gemalt, trocknet zwischen den Nächten', 1080, 34600],
  ['blond', 'farbe', 'Komplettblondierung', 'Nehmen Sie sich die Woche frei', 1800, 51200],
  ['foehn', 'styling', 'Föhnfrisur', 'Erst warm, dann kalt, dann noch einmal warm', 180, 4230],
  ['hoch', 'styling', 'Hochsteckfrisur', 'Für Anlässe mit Fotografen', 360, 16300],
  ['braut', 'styling', 'Brautfrisur', 'Probetermin inklusive. Am besten vor dem Antrag buchen', 3600, 189400],
  ['kontur', 'bart', 'Bartkontur', 'Mit dem Messer gezogen', 120, 1870],
  ['form', 'bart', 'Bart formen', 'Schneiden, ölen, bürsten, setzen lassen', 240, 3640],
  ['rasur', 'bart', 'Nassrasur', 'Mit heißen Tüchern', 240, 3910],
  ['rat', 'kopf', 'Beratung', 'Kompetent und nett laut Google. Wird nicht auf die Behandlung angerechnet', 60, 970],
  ['wasch', 'kopf', 'Waschen mit Kopfmassage', 'Zwei Stunden davon sind Massage', 150, 2860],
  ['haut', 'kopf', 'Kopfhautritual', 'Peeling, Dampf, Massage, Nachgespräch', 360, 9350],
  ['unten', 'kopf', 'Gesichtsbehandlung', 'Augenbrauen, Haut und Gesichtsausdruck, auf Wunsch einer großen Schwester', 300, 12700],
  ['espresso', 'extras', 'Espresso', 'Laut Google sehr lecker', 0, 87],
  ['snacks', 'extras', 'Snackteller', 'Wird während des Schnitts gereicht', 0, 343],
  ['pizza', 'extras', 'Salamipizza', 'Tiefgekühlt gekauft, im Salon aufgebacken', 0, 264],
  ['fleck', 'extras', 'Fleckenschutz für den Stuhl', 'Frischer Überwurf, nach Salamipizza dringend empfohlen', 0, 689],
  ['talk', 'extras', 'Gutes Gespräch', 'Bringen Sie ein Thema mit, sonst wählt Luca eins aus', 0, 478],
  ['allein', 'extras', 'Selektive Kundschaft', 'Solange Sie da sind, kommt sonst niemand herein', 0, 2830],
].map(([id, cat, name, desc, min, eur]) => ({ id, cat, name, desc, min, eur }));
const ONE_CUT = ['kurz', 'mittel', 'lang', 'kind']; // davon nur eins pro Termin
const KOMP = ['Man sieht sofort, dass hier ein Meister arbeitet.', 'Ihr Salon ist makellos gepflegt.', 'Allein für den Espresso hat sich die Anfahrt gelohnt.', 'So ruhige Hände hat sonst nur ein Uhrmacher.', 'Mein Bruder kam von Ihnen unfassbar zufrieden nach Hause.'];
// Was aus einer Rezension im Angebot geworden ist, zugeordnet über den Namen
const OFFER = {
  'Philipp Ransbach': { img: 'espresso', alt: 'Espresso in weißer Tasse von oben', got: 'Beratung und Espresso stehen jetzt auf der Preisliste.', add: 'rat,espresso', cta: 'Beides buchen' },
  'Konstantin Haid': { img: 'snacks', alt: 'Platte mit Käse, Wurst, Oliven und Brot', got: 'Gespräch und Snackteller gibt es als Extras zu jedem Schnitt.', add: 'kurz,talk,snacks', cta: 'Mit Haarschnitt buchen' },
  'Lara Miller': { img: 'brauen', alt: 'Gesichtsbehandlung: Zwei Hände arbeiten an den Augenbrauen einer liegenden Frau', got: 'Auf Wunsch großer Schwestern machen wir jetzt auch das Gesicht ansehnlicher. Und für Komplimente gibt es bis zu 15 % Rabatt.', add: 'unten', cta: 'Gesichtsbehandlung buchen' },
  'Vivian Miller': { img: 'pizza', alt: 'Salamipizza im Karton', got: 'Pizza, Fleckenschutz und selektive Kundschaft sind ab sofort buchbar.', add: 'pizza,fleck,allein', cta: 'Alle drei buchen' },
};
// Eins zu eins von Google Maps übernommen (Screenshots vom 25. Dezember 2026, 23:37 Uhr). Schreibweise nicht korrigieren
let G = { stand: '2026-12-25T23:37:00+01:00', schnitt: 5, anzahl: 4, liste: [
  { who: 'Philipp Ransbach', col: '#7e57c2', n: '2 Rezensionen', sterne: 5, wann: 'vor einem Monat', text: 'Sehr kompetente und nette Beratung. Der Espresso war sehr lecker und der Haarschnitt war sehr fesch', react: ['❤️', 2, 'Herz'] },
  { who: 'Konstantin Haid', col: '#00579c', n: '1 Rezension', sterne: 5, wann: 'vor einem Monat', text: 'Gute Gespräche und super Snacks beim Haarschnitt\nSowas hab ich noch nie erlebt einfach wow\nFrisur sieht jetzt auch mega aus', react: ['🙏', 2, 'Gefaltete Hände'] },
  { who: 'Lara Miller', col: '#004c3f', n: '1 Rezension', sterne: 5, wann: 'vor 8 Stunden', text: 'Super Frisur, vielen lieben Dank an den Meister Luca Löschmann!!! Ich als große Schwester würde das unterhalb der Haare noch etwas ansehnlicher machen. Ansonsten kam mein Bruder äußerst glücklich und unfassbar zufrieden wieder nach Hause!\nTipp an alle: Preis senkt sich durch ein paar nette Komplimente!', extra: [['Besucherzahl', 'Mäßig besucht'], ['Arbeitszeit', 'Mindestens 4 h'], ['Ambiente', 'Entspannungsfördernd, Energiegeladen, Modern und Gemütlich'], ['Wartung/Pflege', 'Makellos gepflegt']], react: ['🤯', 1, 'Explodierender Kopf'] },
  { who: 'Vivian Miller', col: '#bf1204', n: '2 Rezensionen', sterne: 5, wann: 'vor 7 Stunden', text: 'Der Friseursalon Besuch meines Bruders verlief für ihn größtenteils unproblematisch. Die Kundschaft sollte jedoch selektiver ausgewählt werden, da auf dem Stuhl einige Fettflecken der Salami TK Pizza meines Bruders vorzufinden waren' },
] };
const FAQ = [
  ['Termin und Öffnungszeiten', [
    ['Warum haben Sie nur nachts geöffnet?', 'Tagsüber klingelt ständig das Telefon. Bei einem Haarschnitt von vier Stunden stört das.'],
    ['Dienstag, 0 Uhr: Welche Nacht ist das?', 'Die Nacht von Montag auf Dienstag. Sie gehen am Montagabend los und sitzen kurz nach Mitternacht auf dem Stuhl.'],
    ['Sehen andere, wann ich gebucht habe?', 'Nein. Ihre Buchung bleibt auf Ihrem Gerät, andere Besucher sehen sie nicht.'],
    ['Bis wann kann ich absagen oder verschieben?', 'Bis 24 Stunden vorher kostenlos, online unter <a href="#meine-termine">Meine Termine</a>. Später geht es nur noch am Telefon, und zwar nachts.'],
    ['Wo genau ist der Salon?', 'Im Raum Mannheim. Die Adresse gibt es nur auf Anfrage, per E-Mail an termin@luca-loeschmann.meister oder nachts am Telefon.'],
    ['Ich komme zu spät. Was nun?', 'Bis 15 Minuten passiert nichts. Danach kürzen wir die Behandlung, falls jemand nach Ihnen gebucht hat, oder suchen mit Ihnen einen neuen Termin.'],
    ['Geht es auch ohne Termin?', 'Ja, wenn der Stuhl gerade frei ist und Sie die Adresse schon kennen. Ob er frei ist, sehen Sie im Kalender.'],
  ]],
  ['Preise', [
    ['Warum kostet ein Kurzhaarschnitt 4.870 €?', 'Er dauert vier Stunden, und Luca macht jeden Handgriff selbst. Das sind 1.217,50 € pro Stunde, ohne Espresso.'],
    ['Wie funktioniert der Komplimentrabatt?', 'Sie wählen beim Buchen bis zu drei Komplimente aus. Jedes senkt den Gesamtpreis um 5 %, zusammen also 15 %. Ob Sie es ernst meinen, prüfen wir nicht.'],
    ['Gibt es Rabatt für eine Google-Bewertung?', 'Fürs Vorlesen ja, fürs Schreiben nicht, denn das verbietet Google. Wählen Sie beim Buchen eine Rezension aus und lesen Sie sie Luca im Salon laut vor. Das bringt weitere 10\u00a0%, zusammen mit drei Komplimenten also 25\u00a0%.'],
    ['Muss ich online bezahlen?', 'Nein. Sie bezahlen nach dem Termin im Salon, bar oder mit Karte. Eine Anzahlung verlangen wir auch bei der Brautfrisur nicht.'],
    ['Kommen am Ende noch Kosten dazu?', 'Nein. Der Betrag über dem Buchungsknopf ist der Endpreis. Extras zahlen Sie nur, wenn Sie sie ausgewählt haben.'],
  ]],
  ['Behandlung', [
    ['Wie läuft eine Behandlung über mehrere Nächte ab?', 'Sie kommen um Mitternacht, gehen um 6 Uhr und kommen in der nächsten geöffneten Nacht wieder. Eine Balayage braucht drei Nächte, eine Brautfrisur zehn. Sie buchen alle Nächte auf einmal.'],
    ['Was muss ich vor einer Färbung beachten?', 'Kommen Sie mindestens 48 Stunden vorher für einen Verträglichkeitstest vorbei, ebenfalls zwischen 0 und 6 Uhr. Er dauert fünf Minuten und kostet nichts.'],
    ['Kann jemand anderes als Luca schneiden?', 'Nein, es gibt niemand anderen. Wenn Luca krank ist, meldet er sich persönlich und bietet Ihnen einen neuen Termin an.'],
    ['Was umfasst die Gesichtsbehandlung?', 'Augenbrauen, Gesichtshaut und eine ehrliche Einschätzung Ihres Gesichtsausdrucks. Eine Verwandlung können wir nicht zusagen, auch Geschwistern nicht.'],
    ['Der Schnitt gefällt mir nicht. Und jetzt?', 'Sagen Sie es am besten noch auf dem Stuhl. Fällt es Ihnen erst zu Hause auf, bessern wir 14 Tage lang kostenlos nach. Rechnen Sie dafür noch einmal mit vier Stunden.'],
  ]],
  ['Im Salon', [
    ['Darf ich im Salon essen?', 'Ja. Salamipizza und Snackteller bekommen Sie bei uns. Wer Pizza bestellt, sollte den Fleckenschutz dazunehmen. Warum, steht in den Google-Rezensionen.'],
    ['Muss ich mich unterhalten?', 'Nein. Ein gutes Gespräch ist ein Extra für 478 €. Ohne Buchung sprechen wir nur über Ihre Haare.'],
    ['Wie voll ist es bei Ihnen?', 'Mäßig besucht, schreibt Lara Miller auf Google. Luca behandelt immer nur eine Person. Wer auch keine Zuschauer möchte, bucht „Selektive Kundschaft“ dazu.'],
    ['Darf meine Schwester mitkommen?', 'Ja. Rezensionen bitte erst schreiben, wenn der Schnitt fertig ist.'],
    ['Darf ich meinen Hund mitbringen?', 'Ja, wenn er sechs Stunden neben dem Stuhl liegen bleibt. Wasser gibt es kostenlos, Pizza nicht.'],
  ]],
];
const OPEN = [2, 3, 4, 5, 6], END = 360, MAX_MIN = 3600, DAYS_AHEAD = 180, STEP = 30, LEAD_H = 12; // Dienstag bis Samstag, 0 bis 6 Uhr
const OLD = { wellen: 'Wellen', kur: 'Intensivkur', still: 'Stiller Termin', park: 'Parkservice' }; // Namen aus der ersten Fassung

/* ---------- Helfer ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const eur = n => n.toLocaleString('de-DE') + ' €';
const p2 = n => String(n).padStart(2, '0');
const hm = m => p2(m / 60 | 0) + ':' + p2(m % 60);
const key = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const day = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fmt = (k, o) => day(k).toLocaleDateString('de-DE', o);
const longDay = k => fmt(k, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const eve = k => `Nacht von ${plus(day(k), -1).toLocaleDateString('de-DE', { weekday: 'long' })} auf ${fmt(k, { weekday: 'long' })}`;
const nights = m => Math.ceil(m / END);
const dur = m => (m < 60 ? m + '\u00a0Min.' : (m / 60 | 0) + '\u00a0Std.' + (m % 60 ? ' ' + m % 60 + '\u00a0Min.' : '')) + (m > END ? ` in ${nights(m)}\u00a0Nächten` : '');
const berlin = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Berlin' }));
const serv = id => SERV.find(s => s.id === id);
const nameOf = id => serv(id)?.name || OLD[id] || 'Behandlung';
const wait = ms => new Promise(r => setTimeout(r, ms));
const code = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
};
let mine = store.get('ll_termine', []);
mine = (Array.isArray(mine) ? mine : []).map(b => b.n ? b : { ...b, n: [{ d: b.date, a: b.time, b: b.time + b.min }], komp: 0 }); // Buchungen aus der ersten Fassung
const keep = () => store.set('ll_termine', mine);

/* ---------- Geöffnete Nächte ---------- */
const easter = y => {
  const a = y % 19, b = y / 100 | 0, c = y % 100, d = b >> 2, e = b % 4, f = (b + 8) / 25 | 0, g = (b - f + 1) / 3 | 0;
  const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 22 * l) / 451 | 0;
  const n = h + l - 7 * m + 114;
  return new Date(y, (n / 31 | 0) - 1, n % 31 + 1);
};
const holiday = d => { // Baden-Württemberg, dazu Heiligabend und Silvester
  const fix = { '1-1': 'Neujahr', '1-6': 'Heilige Drei Könige', '5-1': 'Tag der Arbeit', '10-3': 'Tag der Deutschen Einheit', '11-1': 'Allerheiligen', '12-24': 'Heiligabend', '12-25': '1. Weihnachtstag', '12-26': '2. Weihnachtstag', '12-31': 'Silvester' };
  const e = easter(d.getFullYear()), mv = { '-2': 'Karfreitag', 1: 'Ostermontag', 39: 'Christi Himmelfahrt', 50: 'Pfingstmontag', 60: 'Fronleichnam' };
  return fix[(d.getMonth() + 1) + '-' + d.getDate()] || Object.entries(mv).filter(([n]) => key(plus(e, +n)) === key(d)).map(x => x[1])[0];
};
const isOpen = d => OPEN.includes(d.getDay()) && !holiday(d);

/* ---------- Gemeinsamer Kalender ----------
   In der Datenbank der Seite liegt je Buchung nur, welche Nacht und Uhrzeit belegt ist.
   art: laedt | geteilt | lokal */
const DB = { art: 'laedt', db: null, write: true, list: [], alt: false };
const okSeg = s => s && /^\d{4}-\d\d-\d\d$/.test(s.d) && Number.isInteger(s.a) && Number.isInteger(s.b) && s.a >= 0 && s.a < s.b && s.b <= END;
const read = snap => snap.docs.map(x => ({ ref: x.id, n: (Array.isArray(x.data()?.n) ? x.data().n : []).filter(okSeg) }));
const blocked = (k, skip, list = DB.list) => [
  ...list.filter(x => x.ref !== skip).flatMap(x => x.n),
  ...mine.filter(b => b.ok && b.ref !== skip && b.nr !== skip && !list.some(x => x.ref === b.ref)).flatMap(b => b.n),
].filter(s => s.d === k).sort((x, y) => x.a - y.a);
const plan = (k, t, min) => { // zerlegt eine Behandlung in Nächte
  if (min <= END) return t + min <= END ? [{ d: k, a: t, b: t + min }] : null;
  if (t) return null;
  const out = [];
  for (let d = day(k), rest = min; rest > 0; d = plus(d, 1)) if (isOpen(d)) { out.push({ d: key(d), a: 0, b: Math.min(END, rest) }); rest -= END; }
  return out;
};
const clash = (n, skip, list) => n.some(s => blocked(s.d, skip, list).some(x => s.a < x.b && s.b > x.a));
const soon = (k, t) => { const d = day(k); d.setMinutes(t); return d - berlin() < LEAD_H * 36e5; };
const starts = (k, min, skip) => {
  if (!isOpen(day(k)) || !min) return [];
  const out = [];
  for (let t = 0; t < END; t += STEP) { const n = plan(k, t, min); if (n && !soon(k, t) && !clash(n, skip)) out.push(t); }
  return out;
};
const today = () => plus(berlin(), 0), last = () => plus(berlin(), DAYS_AHEAD);

const claim = async (n, ref) => { // erst sperren, dann prüfen, dann eintragen: so bucht niemand doppelt
  const lock = DB.db.doc('sperre/kalender'), holder = code(12);
  let got = false;
  for (let i = 0; i < 6 && !got; i++) { got = (await lock.acquire({ holder, ttlMs: 5000 })).acquired; if (!got) await wait(700 + Math.random() * 500); }
  if (!got) throw { code: 'unavailable' };
  try {
    if (clash(n, ref, read(await DB.db.collection('termine').get()))) return false;
    await DB.db.doc('termine/' + ref).set({ n });
    return true;
  } finally { lock.acquire({ holder, ttlMs: 1000 }).catch(() => {}); }
};
const release = async () => { // abgesagte Zeiten freigeben, notfalls beim nächsten Besuch
  if (!DB.db) return;
  for (const b of mine.filter(x => x.pend)) try { await DB.db.doc('termine/' + b.ref).delete(); b.pend = false; DB.list = DB.list.filter(x => x.ref !== b.ref); keep(); } catch (e) {}
};
const drop = b => { b.ok = false; if (b.shared) b.pend = true; keep(); const p = release(); fresher(); return p; };
const fresher = () => {
  nextSlots();
  if (view() !== 'termin' || S.step !== 3 || S.done || sending) return;
  const id = document.activeElement?.id, gone = S.time != null && !starts(S.date, minutes(), skipRef()).includes(S.time);
  if (gone) S.time = null;
  wiz();
  if (gone) $('#e1').textContent = 'Diese Zeit hat gerade jemand anderes gebucht. Bitte wählen Sie eine andere.';
  if (id) document.getElementById(id)?.focus({ preventScroll: true });
};
const connect = async () => {
  if (!window.claude?.use) { DB.art = 'lokal'; return; }
  const slow = setTimeout(() => { DB.alt = true; fresher(); }, 10000);
  const [db, user] = await Promise.all(['db', 'user'].map(n => window.claude.use(n).catch(() => null)));
  if (!db) { clearTimeout(slow); DB.art = 'lokal'; return fresher(); }
  DB.db = db;
  DB.write = (await user?.can?.('data.write').catch(() => null)) !== false;
  db.collection('termine').onSnapshot(s => {
    DB.list = read(s);
    if (!s.metadata.fromCache) { clearTimeout(slow); DB.art = 'geteilt'; DB.alt = false; }
    fresher();
  }, () => { clearTimeout(slow); DB.art = 'lokal'; DB.db = null; fresher(); });
  db.doc('google/stand').onSnapshot(s => s.exists && google(s.data()), () => {});
  release();
};
const status = () => DB.art === 'laedt' ? (DB.alt ? 'Der gemeinsame Kalender antwortet gerade nicht. Belegte Zeiten fehlen hier vielleicht.' : 'Belegte Zeiten werden geladen …')
  : DB.art === 'geteilt' ? (DB.write ? 'Belegte Zeiten stammen aus echten Buchungen auf dieser Seite. Ihre Buchung sperrt die Zeit für alle anderen.' : 'Belegte Zeiten stammen aus echten Buchungen auf dieser Seite. Mit Ihrem Zugang können Sie nur zur Probe buchen, für andere bleibt die Zeit frei.')
    : 'Ihre Buchung wird nur auf diesem Gerät gespeichert.';

/* ---------- Zustand der Buchung ---------- */
const fresh = () => ({ step: 1, items: [], komp: [], lies: '', date: '', time: null, month: '', name: '', email: '', tel: '', note: '', early: false, move: '', done: '' });
let S = fresh(), sending = false;
const items = () => S.items.map(serv).filter(Boolean);
const minutes = () => items().reduce((a, s) => a + s.min, 0);
const gross = () => items().reduce((a, s) => a + s.eur, 0);
const off = (sum, k, lies) => ({ k: Math.round(sum * .05 * k), l: lies ? Math.round(sum * .1) : 0 }); // Komplimente und Vorlesen in Euro
const total = () => { const o = off(gross(), S.komp.length, S.lies); return gross() - o.k - o.l; };
const offRows = (sum, k, lies) => { const o = off(sum, k, lies); return (o.k ? `<div class="row"><dt>Komplimentrabatt ${k * 5}\u00a0%</dt><dd>−${eur(o.k)}</dd></div>` : '') + (o.l ? `<div class="row"><dt>Vorleserabatt 10\u00a0%</dt><dd>−${eur(o.l)}</dd></div>` : ''); };
const skipRef = () => { const o = S.move && mine.find(x => x.nr === S.move); return o ? o.ref || o.nr : undefined; };
const within14 = () => S.date && day(S.date) <= plus(berlin(), 14);
const ready = n => n === 1 ? minutes() > 0 : n === 3 ? !!S.date && S.time != null : true;
const when = n => n.length === 1 ? `${longDay(n[0].d)}, ${hm(n[0].a)} bis ${hm(n[0].b)} Uhr` : `${n.length} Nächte vom ${fmt(n[0].d, { day: 'numeric', month: 'long' })} bis ${fmt(n.at(-1).d, { day: 'numeric', month: 'long', year: 'numeric' })}, Beginn jeweils 0 Uhr`;
const whenShort = () => S.date && S.time != null ? fmt(S.date, { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + hm(S.time) + ' Uhr' : '';
const list = n => n.length > 1 ? `<ul class="seq">${n.map(s => `<li>${fmt(s.d, { weekday: 'long', day: 'numeric', month: 'long' })}, ${hm(s.a)} bis ${hm(s.b)} Uhr</li>`).join('')}</ul>` : `<p class="small" style="margin:.4em 0 0">${eve(n[0].d)}</p>`;

const STEPS = ['Behandlung', 'Extras', 'Nacht', 'Buchen'];
const summary = () => `<dl>${items().map(s => `<div class="row"><dt>${s.name}</dt><dd>${eur(s.eur)}</dd></div>`).join('')}
${offRows(gross(), S.komp.length, S.lies)}
${whenShort() ? `<div class="row"><dt>Beginn</dt><dd>${whenShort()}</dd></div>` : ''}
${minutes() ? `<div class="row"><dt>Dauer</dt><dd>${dur(minutes())}</dd></div>` : ''}
<div class="row tot"><dt>Gesamt</dt><dd>${eur(total())}</dd></div></dl><p class="small" style="margin:0">Mit Mehrwertsteuer, zahlbar im Salon</p>`;
const opt = s => `<label class="opt"><input type="checkbox" id="s-${s.id}" value="${s.id}" ${S.items.includes(s.id) ? 'checked' : ''}><span><b>${s.name}</b><span>${s.desc}</span>${s.min ? `<span class="zeit">Dauer: ${dur(s.min)}</span>` : ''}</span><span class="sum">${eur(s.eur)}</span></label>`;

const step1 = () => `<h2 tabindex="-1">Was dürfen wir tun?</h2><p class="lead">Sie können mehreres kombinieren. Was länger als sechs Stunden dauert, verteilen wir auf mehrere Nächte.</p><p class="msg" id="e1" role="alert"></p>
${CATS.filter(c => c.id !== 'extras').map(c => `<fieldset><legend>${c.name}</legend>${SERV.filter(s => s.cat === c.id).map(opt).join('')}</fieldset>`).join('')}`;

const step2 = () => `<h2 tabindex="-1">Darf es etwas dazu sein?</h2><p class="lead">Alles hier ist freiwillig. Komplimente und Vorlesen senken den Preis.</p><p class="msg" id="e1" role="alert"></p>
<fieldset><legend>Extras</legend>${SERV.filter(s => s.cat === 'extras').map(opt).join('')}</fieldset><p class="hint" id="fettHint" ${S.items.includes('pizza') && !S.items.includes('fleck') ? '' : 'hidden'}>Sie haben Pizza ohne Fleckenschutz gewählt. Der Stuhl hat das schon einmal erlebt.</p>
<fieldset><legend>Komplimente an den Meister</legend><p class="small" id="kHint">Jedes senkt den Preis um 5 %. Drei zählen.</p>${KOMP.map((k, i) => `<label class="opt"><input type="checkbox" id="k-${i}" value="${i}" ${S.komp.includes(i) ? 'checked' : ''} ${S.komp.length > 2 && !S.komp.includes(i) ? 'disabled' : ''}><span><b>„${k}“</b></span><span class="sum">−5 %</span></label>`).join('')}</fieldset>
<fieldset><legend>Google-Rezension vorlesen</legend><p class="small">Lesen Sie Luca im Salon eine Rezension laut vor, und der Preis sinkt um weitere 10 %. Wie viele Sterne sie hat, ist egal.</p><label class="opt"><input type="radio" name="lies" id="l-no" value="" ${S.lies ? '' : 'checked'}><span><b>Ich lese nichts vor</b></span><span class="sum">0 %</span></label>${G.liste.filter(x => x.text).map((x, i) => `<label class="opt"><input type="radio" name="lies" id="l-${i}" value="${esc(x.who)}" ${S.lies === x.who ? 'checked' : ''}><span><b>${esc(x.who)}, ${x.sterne} ${x.sterne === 1 ? 'Stern' : 'Sterne'}</b><span>„${esc(x.text)}“</span></span><span class="sum">−10 %</span></label>`).join('')}</fieldset>`;

const why = (k, sl) => {
  const d = day(k), h = holiday(d), b = blocked(k, skipRef());
  return d < today() || d > last() || soon(k, END) ? 'nicht buchbar' : h ? h + ', geschlossen' : !isOpen(d) ? 'Ruhetag' : sl.length ? '' : b.length ? 'belegt, Rest reicht nicht' : minutes() > END ? 'nicht genug freie Nächte am Stück' : 'nicht buchbar';
};
const step3 = () => {
  const min = minutes(), skip = skipRef(), a = today(), z = last();
  if (S.date && !starts(S.date, min, skip).length) { S.date = ''; S.time = null; }
  if (S.time != null && !starts(S.date, min, skip).includes(S.time)) S.time = null;
  if (!S.date) for (let d = a; d <= z; d = plus(d, 1)) if (starts(key(d), min, skip).length) { S.date = key(d); S.month = S.date.slice(0, 7); break; }
  if (!S.month) S.month = (S.date || key(a)).slice(0, 7);
  if (min > END && S.date) S.time = 0;
  const m0 = day(S.month + '-01'), lead = (m0.getDay() + 6) % 7, n = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: n }, (_, i) => {
    const k = key(plus(m0, i)), sl = starts(k, min, skip), w = why(k, sl), part = !w && blocked(k, skip).length;
    return `<button type="button" id="d-${k}" data-day="${k}" class="${part ? 'teil' : ''}" aria-pressed="${k === S.date}" aria-label="${longDay(k)}${w ? ', ' + w : part ? ', teilweise belegt' : ''}" ${w ? `disabled title="${w}"` : ''}>${i + 1}</button>`;
  }).join('');
  let right = '<h3>Keine Nacht frei</h3><p>Bitte kürzen Sie Ihre Auswahl oder rufen Sie uns an.</p>';
  if (S.date) {
    const sl = starts(S.date, min, skip), pl = S.time != null ? plan(S.date, S.time, min) : null, me = pl?.[0];
    const seg = (s, c, t) => `<span class="${c}" style="left:${s.a / END * 100}%;width:${(s.b - s.a) / END * 100}%">${t}</span>`;
    right = `<h3>${fmt(S.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h3><p class="small" style="margin:0">${eve(S.date)}. Dauer: ${dur(min)}</p>
<div class="night" role="img" aria-label="${blocked(S.date, skip).map(s => `Belegt von ${hm(s.a)} bis ${hm(s.b)} Uhr`).join(', ') || 'Bisher ist nichts belegt'}">${blocked(S.date, skip).map(s => seg(s, 'weg', '<b>belegt</b>')).join('')}${me ? seg(me, 'ich', 'Ihr Termin') : ''}</div>
<div class="hourz" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(h => `<span>${h}</span>`).join('')}</div>
${min > END ? `<h4>Ihre Nächte</h4>${list(pl)}` : `<h4>Beginn</h4><div>${Array.from({ length: (END - min) / STEP + 1 }, (_, i) => i * STEP).map(t => { const ok = sl.includes(t); return `<button type="button" id="t-${t}" data-time="${t}" aria-pressed="${t === S.time}" ${ok ? '' : `disabled aria-label="${hm(t)} Uhr, nicht frei"`}>${hm(t)}</button>`; }).join('')}</div>`}`;
  }
  return `<h2 tabindex="-1">Welche Nacht passt Ihnen?</h2><p class="lead">Durchgestrichene Tage sind geschlossen oder belegt. Ein Punkt heißt: teilweise belegt.</p><p class="msg" id="e1" role="alert"></p>
<div class="pick"><div class="cal"><header><button class="icon" type="button" id="prev" aria-label="Voriger Monat" ${S.month <= key(a).slice(0, 7) ? 'disabled style="opacity:.35"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b aria-live="polite">${m0.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</b><button class="icon" type="button" id="nextm" aria-label="Nächster Monat" ${S.month >= key(z).slice(0, 7) ? 'disabled style="opacity:.35"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></header>
<div class="grid">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(x => `<i aria-hidden="true">${x}</i>`).join('')}${'<span></span>'.repeat(lead)}${cells}</div></div>
<div class="times">${right}</div></div><p class="small live">${status()}</p>`;
};

const step4 = () => `<h2 tabindex="-1">${S.move ? 'Neuen Termin bestätigen' : 'Ihre Angaben'}</h2>
<form id="form" novalidate>
<div class="f wide"><label for="name">Name</label><input id="name" autocomplete="name" value="${esc(S.name)}" aria-describedby="x-name"><p class="msg" id="x-name"></p></div>
<div class="two"><div class="f"><label for="email">E-Mail</label><input id="email" type="email" autocomplete="email" inputmode="email" value="${esc(S.email)}" aria-describedby="x-email"><p class="msg" id="x-email"></p></div>
<div class="f"><label for="tel">Telefon <em>(freiwillig)</em></label><input id="tel" type="tel" autocomplete="tel" value="${esc(S.tel)}"></div></div>
<div class="f"><label for="note">Wunsch an Luca <em>(freiwillig)</em></label><textarea id="note" maxlength="400" aria-describedby="h-note">${esc(S.note)}</textarea><p class="small" id="h-note" style="margin:6px 0 0">Bitte keine Gesundheitsangaben. Allergien besprechen wir im Salon.</p></div>
${items().some(s => s.cat === 'farbe') ? '<p class="hint">Zur Farbe gehört ein Verträglichkeitstest, mindestens 48 Stunden vorher. Kommen Sie dafür kurz ohne Termin vorbei, zwischen 0 und 6 Uhr.</p>' : ''}
<div class="rev"><h3>${when(plan(S.date, S.time, minutes()))}</h3>${list(plan(S.date, S.time, minutes()))}<div style="margin-top:12px">${summary()}</div></div>
${within14() ? `<label class="chk"><input type="checkbox" id="early" ${S.early ? 'checked' : ''} aria-describedby="x-early"><span>Der Termin liegt innerhalb der 14-tägigen Widerrufsfrist. Ich verlange ausdrücklich, dass Sie schon vorher mit der Leistung beginnen. Mir ist bekannt, dass mein Widerrufsrecht erlischt, sobald sie vollständig erbracht ist.</span></label><p class="msg" id="x-early"></p>` : ''}
<p class="small">Es gelten die <a href="#agb">Terminbedingungen</a>. Lesen Sie auch die <a href="#widerruf">Widerrufsbelehrung</a> und die Hinweise zum <a href="#datenschutz">Datenschutz</a>. ${status()}</p>
<button class="btn" type="submit" id="pay" style="width:100%">${S.move ? 'Zahlungspflichtig umbuchen' : 'Zahlungspflichtig buchen'}</button><p class="msg" id="x-form" role="alert"></p></form>`;

const doneView = b => `<div class="legal" style="margin-top:24px"><h2 tabindex="-1">Ihr Termin steht, ${esc(b.name.split(' ')[0])}.</h2>
<p>${b.shared ? 'Der Zeitraum ist ab jetzt für alle anderen gesperrt.' : 'Der Termin ist nur auf diesem Gerät gespeichert. Ein echter Termin ist es nicht.'}</p>
<div class="rev"><h3>${when(b.n)}</h3>${list(b.n)}
<dl style="margin:14px 0 0">${b.items.map(i => `<div class="row"><dt>${nameOf(i)}</dt><dd>${serv(i) ? eur(serv(i).eur) : ''}</dd></div>`).join('')}${offRows(b.items.reduce((a, i) => a + serv(i).eur, 0), b.komp, b.lies)}<div class="row tot"><dt>Gesamt</dt><dd>${eur(b.eur)}</dd></div></dl>
<p style="margin:.6em 0 0">Bei Luca Löschmann in Mannheim, Adresse nur auf Anfrage<br>Buchungsnummer <b>${b.nr}</b></p></div>
<h3 style="margin-bottom:8px">Vor dem Termin</h3><ul><li>Schlafen Sie vor. Ihre Behandlung dauert ${dur(b.min)}.</li><li>Bringen Sie ${eur(b.eur)} mit, bar oder als Karte mit ausreichendem Limit.</li>${b.lies ? `<li>Üben Sie die Rezension von ${esc(b.lies)}. Luca hört beim Vorlesen genau zu.</li>` : ''}<li>Fragen Sie rechtzeitig nach der Adresse: termin@luca-loeschmann.meister.</li><li>Absagen geht bis 24 Stunden vorher unter „Meine Termine“.</li></ul>
<p class="small">Eine Bestätigung per E-Mail verschickt diese Website nicht. Notieren Sie sich die Buchungsnummer oder übernehmen Sie den Termin in Ihren Kalender.</p>
<div class="foot"><button class="btn" type="button" data-ics="${b.nr}">In den Kalender</button><a class="btn line" href="#meine-termine">Meine Termine</a><button class="btn line" type="button" id="again">Weiteren Termin buchen</button></div><p role="status" class="small" id="icsMsg"></p></div>`;

const wiz = focus => {
  const done = S.done && mine.find(x => x.nr === S.done);
  document.body.classList.toggle('booking', view() === 'termin' && !done);
  if (done) $('#wiz').innerHTML = doneView(done);
  else {
    if (S.step > 1 && !ready(1)) S.step = 1;
    if (S.step > 3 && !ready(3)) S.step = 3;
    const body = [step1, step2, step3, step4][S.step - 1]();
    const cta = S.step < 4 ? `<button class="btn" type="button" data-go="${S.step + 1}">Weiter</button>` : '';
    $('#wiz').innerHTML = `<ol class="steps" aria-label="Schritte">${STEPS.map((n, i) => i + 1 < S.step ? `<li class="done"><button type="button" data-go="${i + 1}">${n}</button></li>` : `<li ${i + 1 === S.step ? 'aria-current="step"' : ''}><span>${n}</span></li>`).join('')}</ol>
<div class="book${S.step === 4 ? ' one' : ''}"><div>${body}${S.step > 1 ? `<div class="foot"><button class="link" type="button" data-go="${S.step - 1}">Zurück</button></div>` : ''}</div>
<aside class="side" aria-label="Ihre Auswahl" ${S.step === 4 ? 'hidden' : ''}><h3>Ihre Auswahl</h3><div id="sum"></div>${cta}</aside></div>
${cta ? `<div class="bar"><div><b id="barSum"></b><small id="barTxt"></small></div>${cta}</div>` : ''}`;
    sums();
  }
  if (focus) { scrollTo({ top: 0, behavior: 'instant' }); $('#wiz h2')?.focus({ preventScroll: true }); }
  save();
};
const sums = () => {
  if ($('#sum')) $('#sum').innerHTML = S.items.length ? summary() : '<p>Noch nichts gewählt.</p>';
  if (!$('#barSum')) return;
  $('#barSum').textContent = eur(total());
  $('#barTxt').textContent = whenShort() || (S.items.length ? S.items.length + (S.items.length === 1 ? ' Leistung' : ' Leistungen') + (minutes() ? ', ' + dur(minutes()) : '') : 'Noch nichts gewählt');
};
const complain = t => { const e = $('#e1'); e.textContent = t; e.scrollIntoView({ block: 'center' }); };
const go = n => {
  if (n > S.step && !ready(S.step)) return complain(S.step === 1 ? (S.items.length ? 'Ein Extra allein reicht nicht. Bitte wählen Sie eine Behandlung dazu.' : 'Bitte wählen Sie mindestens eine Behandlung.') : 'Bitte wählen Sie eine Uhrzeit.');
  S.step = n; wiz(true);
};
const add = ids => { // mehrere Leistungen auf einmal übernehmen
  for (const id of ids) {
    if (S.items.includes(id)) continue;
    const next = (ONE_CUT.includes(id) ? S.items.filter(i => !ONE_CUT.includes(i)) : S.items).concat(id);
    if (next.reduce((a, i) => a + serv(i).min, 0) > MAX_MIN) return false;
    S.items = next;
  }
  S.time = null;
  return true;
};

/* ---------- Bedienung der Buchung ---------- */
const clear = f => { const m = $('#x-' + f.id); if (m) { m.textContent = ''; f.removeAttribute('aria-invalid'); } };
$('#wiz').addEventListener('change', e => {
  const t = e.target;
  if (t.id.startsWith('s-')) {
    $('#e1').textContent = '';
    if (!t.checked) { S.items = S.items.filter(i => i !== t.value); S.time = null; }
    else if (!add([t.value])) complain(`Zusammen wären das mehr als ${nights(MAX_MIN)} Nächte. Bitte buchen Sie dafür einen zweiten Termin.`);
    $$('#wiz [id^="s-"]').forEach(i => i.checked = S.items.includes(i.value));
    if ($('#fettHint')) $('#fettHint').hidden = !(S.items.includes('pizza') && !S.items.includes('fleck'));
    sums(); save();
  }
  if (t.id.startsWith('k-')) {
    const i = +t.value; S.komp = t.checked ? [...S.komp, i].slice(0, 3) : S.komp.filter(x => x !== i);
    $$('#wiz [id^="k-"]').forEach(x => x.disabled = S.komp.length > 2 && !x.checked);
    $('#kHint').textContent = ['Jedes senkt den Preis um 5 %. Drei zählen.', 'Danke. 5 % weniger.', 'Zu freundlich. 10 % weniger.', 'Luca wird rot. 15 % weniger, mehr Komplimente verträgt er nicht.'][S.komp.length];
    sums(); save();
  }
  if (t.name === 'lies') { S.lies = t.value; sums(); save(); }
  if (t.id === 'early') { S.early = t.checked; clear(t); save(); }
});
$('#wiz').addEventListener('input', e => { if (['name', 'email', 'tel', 'note'].includes(e.target.id)) { S[e.target.id] = e.target.value; clear(e.target); save(); } });
$('#wiz').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || sending) return;
  if (b.dataset.go) return go(+b.dataset.go);
  if (b.dataset.ics) return ics(b.dataset.ics);
  if (b.id === 'again') { S = { ...fresh() }; return wiz(true); }
  if (b.id === 'prev' || b.id === 'nextm') { const m = day(S.month + '-01'); S.month = key(new Date(m.getFullYear(), m.getMonth() + (b.id === 'prev' ? -1 : 1), 1)).slice(0, 7); wiz(); const x = $('#' + b.id); (x.disabled ? $('.grid button:not(:disabled)') : x)?.focus(); return; }
  if (b.dataset.day) { S.date = b.dataset.day; S.time = null; wiz(); $('#d-' + S.date).focus({ preventScroll: true }); if (innerWidth < 640) $('.times').scrollIntoView({ block: 'nearest' }); return; }
  if (b.dataset.time) { S.time = +b.dataset.time; const id = b.id; wiz(); $('#' + id).focus({ preventScroll: true }); }
});
$('#wiz').addEventListener('submit', async e => {
  e.preventDefault(); if (sending) return;
  const bad = { name: S.name.trim() ? '' : 'Bitte geben Sie Ihren Namen an.', email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email.trim()) ? '' : 'Bitte geben Sie eine gültige E-Mail-Adresse an, zum Beispiel name@mail.de.' };
  if (within14()) bad.early = S.early ? '' : 'Ohne diese Zustimmung können wir erst einen Termin in mehr als 14 Tagen anbieten.';
  for (const k in bad) { $('#x-' + k).textContent = bad[k]; $('#' + k).setAttribute('aria-invalid', !!bad[k]); }
  const f = Object.keys(bad).find(k => bad[k]); if (f) return $('#' + f).focus();
  const old = S.move && mine.find(x => x.nr === S.move), n = plan(S.date, S.time, minutes());
  const taken = () => { S.time = null; S.step = 3; wiz(true); $('#e1').textContent = 'Diese Zeit ist inzwischen vergeben. Bitte wählen Sie eine andere.'; };
  const btn = $('#pay'), label = btn.textContent, ref = old?.ref || code(16).toLowerCase();
  sending = true; btn.disabled = true; btn.textContent = 'Luca trägt Sie ein …'; $('#x-form').textContent = '';
  let shared = false, err = '';
  try {
    for (let i = 0; DB.art === 'laedt' && i < 40; i++) await wait(200);
    if (DB.art === 'laedt') throw { code: 'unavailable' };
    if (soon(S.date, S.time) || clash(n, skipRef())) { sending = false; return taken(); }
    if (DB.art === 'geteilt' && DB.write) {
      try { if (!await claim(n, ref)) { sending = false; return taken(); } shared = true; }
      catch (x) { if (x?.code === 'invalid_argument') DB.write = false; else throw x; }
    }
  } catch (x) { err = x?.code === 'quota_exceeded' ? 'Der Kalender ist voll. Bitte rufen Sie an.' : 'Der Kalender antwortet gerade nicht. Ihr Termin ist noch nicht gebucht. Bitte versuchen Sie es in einer Minute noch einmal.'; }
  sending = false;
  if (err) { btn.disabled = false; btn.textContent = label; $('#x-form').textContent = err; return; }
  const b = { nr: old?.nr || 'LL-' + code(6), ref, shared, items: S.items, komp: S.komp.length, lies: S.lies, n, min: minutes(), eur: total(), name: S.name.trim(), email: S.email.trim(), tel: S.tel.trim(), note: S.note.trim(), made: old?.made || Date.now(), ok: true };
  mine = mine.filter(x => x !== old).concat(b); keep();
  S = { ...fresh(), done: b.nr };
  if (view() === 'termin') wiz(true);
  nextSlots();
});

/* ---------- Meine Termine ---------- */
const at = b => { const d = day(b.n[0].d); d.setMinutes(b.n[0].a); return d; };
let ask = '';
const mineView = () => {
  const l = [...mine].sort((a, b) => b.ok - a.ok || at(a) - at(b));
  $('#mine').innerHTML = l.length ? l.map(b => {
    const h = (at(b) - berlin()) / 36e5, future = h > 0, k = b.n[0].d;
    return `<article class="card ${b.ok ? '' : 'off'}"><div class="day">${fmt(k, { day: 'numeric', month: 'numeric' })}<small>${fmt(k, { weekday: 'long' })}, ${hm(b.n[0].a)} Uhr</small></div><div><h3>${b.items.map(nameOf).join(', ')}</h3><p>${dur(b.min)}, <b>${eur(b.eur)}</b></p><p class="small">Buchungsnummer ${esc(b.nr)}${b.ok ? (b.shared ? ', Zeit für andere gesperrt' : ', auf diesem Gerät gespeichert') : `, ${b.why || 'abgesagt'}${b.pend ? ', Zeit wird noch freigegeben' : ''}`}</p>
${!b.ok || !future ? `<div class="foot"><button class="link" type="button" data-act="del" data-nr="${b.nr}">Aus der Liste entfernen</button></div>` : ask === b.nr ? `<div class="hint"><p>Termin wirklich absagen? Das kostet nichts, lässt sich aber nicht rückgängig machen.</p><div class="foot"><button class="btn" type="button" data-act="yes" data-nr="${b.nr}">Ja, absagen</button><button class="btn line" type="button" data-act="no" data-nr="${b.nr}">Termin behalten</button></div></div>`
: `<div class="foot"><button class="link" type="button" data-act="ics" data-nr="${b.nr}">In den Kalender</button>${h >= 24 ? `<button class="link" type="button" data-act="move" data-nr="${b.nr}">Verschieben</button><button class="link" type="button" data-act="ask" data-nr="${b.nr}">Absagen</button>` : ''}<button class="link" type="button" data-act="wid" data-nr="${b.nr}">Vertrag widerrufen</button></div>${h < 24 ? '<p class="small">In weniger als 24 Stunden geht es los. Zum Absagen oder Verschieben rufen Sie bitte an: 0621 0815470.</p>' : ''}`}</div></article>`;
  }).join('') : '<div class="hint" style="padding:28px"><h2 style="font-size:1.5rem;margin-bottom:10px">Noch kein Termin gebucht</h2><p>Nach der Buchung können Sie Ihren Termin hier verschieben, absagen oder in den Kalender übernehmen.</p><a class="btn" href="#termin">Termin buchen</a></div>';
};
$('#mine').addEventListener('click', e => {
  const x = e.target.closest('[data-act]'); if (!x) return;
  const b = mine.find(m => m.nr === x.dataset.nr), a = x.dataset.act, say = t => $('#mineMsg').textContent = t;
  say('');
  if (a === 'ics') return ics(b.nr);
  if (a === 'move') { S = { ...fresh(), step: 3, items: b.items.filter(serv), komp: [0, 1, 2].slice(0, b.komp || 0), lies: b.lies || '', month: b.n[0].d.slice(0, 7), name: b.name, email: b.email, tel: b.tel, note: b.note, move: b.nr }; location.hash = 'termin'; return; }
  if (a === 'wid') { W = { nr: b.nr, name: b.name, email: b.email, step: 1 }; location.hash = 'widerruf'; return; }
  if (a === 'ask') ask = b.nr;
  if (a === 'no') ask = '';
  if (a === 'yes') { ask = ''; b.why = 'abgesagt'; say('Der Termin ist abgesagt.'); drop(b).then(() => view() === 'meine-termine' && !ask && mineView()); }
  if (a === 'del') { if (b.pend) return say('Die Zeit wird noch freigegeben. Bitte versuchen Sie es gleich noch einmal.'); mine = mine.filter(m => m !== b); keep(); say('Eintrag entfernt.'); }
  mineView();
  (a === 'ask' ? $('[data-act=yes]') : a === 'no' ? $(`[data-act=ask][data-nr="${b.nr}"]`) : $('[data-view=meine-termine] h1')).focus();
});

/* ---------- Kalenderdatei ---------- */
let dl = null;
window.claude?.use?.('downloads').then(d => dl = d).catch(() => {});
const ics = async nr => {
  const b = mine.find(x => x.nr === nr), out = view() === 'termin' ? $('#icsMsg') : $('#mineMsg');
  const z = (d, m) => d.replace(/-/g, '') + 'T' + hm(m).replace(':', '') + '00', stamp = new Date(b.made).toISOString().replace(/[-:]|\.\d+/g, '');
  const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Salon Loeschmann//DE', 'BEGIN:VTIMEZONE', 'TZID:Europe/Berlin', 'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT', 'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD', 'END:VTIMEZONE',
    ...b.n.flatMap((s, i) => ['BEGIN:VEVENT', `UID:${b.nr}-${i + 1}@luca-loeschmann.meister`, 'DTSTAMP:' + stamp, 'DTSTART;TZID=Europe/Berlin:' + z(s.d, s.a), 'DTEND;TZID=Europe/Berlin:' + z(s.d, s.b), 'SUMMARY:Friseur: ' + b.items.map(nameOf).join('\\, ') + (b.n.length > 1 ? ` (Nacht ${i + 1} von ${b.n.length})` : ''), 'LOCATION:Mannheim (Adresse auf Anfrage)', `DESCRIPTION:Bei Luca Löschmann. Buchungsnummer ${b.nr}`, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n');
  const filename = `Friseurtermin-${b.n[0].d}.ics`;
  try {
    if (dl) await dl.save({ filename, data: t });
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = filename; a.click(); }
    out.textContent = 'Öffnen Sie die Datei, um den Termin zu übernehmen.';
  } catch (e) { out.textContent = 'Die Kalenderdatei wurde nicht gespeichert.'; }
};

/* ---------- Widerruf in zwei Schritten (§ 356a BGB) ---------- */
let W = { nr: '', name: '', email: '', step: 1 };
const widView = () => {
  $('#wid').innerHTML = W.step === 3 ? `<div class="hint" role="status"><h2 style="margin:0 0 .5em">Eingangsbestätigung</h2><p>Ihr Widerruf zur Buchung <b>${esc(W.nr)}</b> ist am ${esc(W.when)} Uhr eingegangen. Erklärt von ${esc(W.name)}, ${esc(W.email)}.</p><p style="margin:0">${W.hit ? 'Der Termin ist gestrichen.' : 'Auf diesem Gerät ist keine Buchung mit dieser Nummer gespeichert.'} Ein echter Salon müsste Ihnen das auch per E-Mail bestätigen.</p></div>`
    : W.step === 2 ? `<div class="hint"><h2 style="margin:0 0 .5em">Bitte bestätigen</h2><p>Hiermit widerrufe ich, ${esc(W.name)} (${esc(W.email)}), den Vertrag mit der Buchungsnummer <b>${esc(W.nr)}</b>.</p><div class="foot"><button class="btn" type="button" id="wYes">Widerruf bestätigen</button><button class="btn line" type="button" id="wNo">Zurück</button></div></div>`
      : `<p>Sie haben online gebucht und möchten den Vertrag widerrufen? Füllen Sie die drei Felder aus. Einen Grund brauchen Sie nicht zu nennen.</p><form id="wForm" novalidate><div class="f"><label for="wName">Name</label><input id="wName" autocomplete="name" value="${esc(W.name)}"></div><div class="f"><label for="wNr">Buchungsnummer</label><input id="wNr" value="${esc(W.nr)}" placeholder="LL-ABC234" autocapitalize="characters"></div><div class="f"><label for="wMail">E-Mail für die Bestätigung</label><input id="wMail" type="email" autocomplete="email" value="${esc(W.email)}"></div><p class="msg" id="wErr" role="alert"></p><button class="btn" type="submit">Vertrag widerrufen</button></form>`;
};
$('#wid').addEventListener('input', () => { W.name = $('#wName').value; W.nr = $('#wNr').value; W.email = $('#wMail').value; $('#wErr').textContent = ''; save(); });
$('#wid').addEventListener('submit', e => {
  e.preventDefault();
  const f = !W.name.trim() ? '#wName' : !W.nr.trim() ? '#wNr' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(W.email.trim()) ? '#wMail' : '';
  if (f) { $('#wErr').textContent = f === '#wName' ? 'Bitte geben Sie Ihren Namen an.' : f === '#wNr' ? 'Bitte geben Sie die Buchungsnummer an.' : 'Bitte geben Sie eine gültige E-Mail-Adresse an.'; return $(f).focus(); }
  W.step = 2; widView(); $('#wYes').focus();
});
$('#wid').addEventListener('click', e => {
  if (e.target.id === 'wNo') { W.step = 1; widView(); $('#wName').focus(); }
  if (e.target.id === 'wYes') {
    const b = mine.find(x => x.ok && x.nr === W.nr.trim().toUpperCase());
    if (b) { b.why = 'widerrufen'; drop(b); }
    W = { ...W, step: 3, hit: !!b, when: new Date().toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short' }) };
    widView(); $('[data-view=widerruf] h1').focus();
  }
});

/* ---------- Startseite ---------- */
$('#chips').innerHTML = CATS.map(c => `<a href="#p-${c.id}">${c.name}</a>`).join('');
$('#list').innerHTML = CATS.map(c => `<section class="cat" id="p-${c.id}"><div class="pics${SERV.filter(s => s.cat === c.id).length < 4 ? ' neben' : ''}">${c.pics.map(([f, alt]) => `<img src="img/${f}.webp" loading="lazy" width="1100" height="733" alt="${alt}">`).join('')}</div><div><h3>${c.name}</h3>${c.lead ? `<p class="lead">${c.lead}</p>` : ''}<ul>${SERV.filter(s => s.cat === c.id).map(s => `<li><div><b>${s.name}</b><span>${s.desc}</span>${s.min ? `<span class="zeit">Dauer: ${dur(s.min)}</span>` : ''}</div><div class="sum">${eur(s.eur)}</div><button class="add" type="button" data-serv="${s.id}" aria-label="${s.name} buchen">Buchen</button></li>`).join('')}</ul></div></section>`).join('');
const stars = n => `<span class="stars" style="--n:${n}" role="img" aria-label="${n} von 5 Sternen"></span>`;
const reviews = () => {
  $('#gNote').textContent = G.schnitt.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  $('#gStars').innerHTML = `<span class="stars" style="--n:${G.schnitt}" aria-hidden="true"></span>`;
  $('#gZahl').textContent = G.anzahl + (G.anzahl === 1 ? ' Rezension' : ' Rezensionen');
  $('#gStand').textContent = 'Stand: ' + new Date(G.stand).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'long', timeStyle: 'short' }) + ' Uhr';
  $('#reviews').innerHTML = G.liste.map(x => {
    const o = OFFER[x.who];
    return `<article><div class="who"><i style="background:${esc(x.col || '#70344a')}" aria-hidden="true">${esc(x.who[0])}</i><div><b>${esc(x.who)}</b><small>${esc(x.n)}</small></div></div><div class="say"><p class="wann">${stars(x.sterne)}<small>${esc(x.wann)}</small></p><p class="txt">${esc(x.text) || 'Ohne Text bewertet.'}</p>${x.extra ? `<ul class="extra">${x.extra.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('')}</ul>` : ''}${x.react ? `<p class="react"><span role="img" aria-label="Reaktion: ${esc(x.react[2])}">${esc(x.react[0])}</span> ${esc(x.react[1])}</p>` : ''}</div>${o ? `<div class="got"><img src="img/${o.img}.webp" loading="lazy" width="900" height="600" alt="${o.alt}"><div><p>${o.got}</p><button class="link" type="button" data-serv="${o.add}">${o.cta}</button></div></div>` : '<div class="got leer"><div><p style="margin-bottom:8px">Noch nicht im Angebot umgesetzt. Luca denkt darüber nach.</p></div></div>'}</article>`;
  }).join('');
};
const google = d => { // Daten aus der Datenbank prüfen, bevor sie auf die Seite kommen
  if (!d || !Array.isArray(d.liste) || !(d.schnitt >= 1 && d.schnitt <= 5) || isNaN(new Date(d.stand))) return;
  const str = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
  const l = d.liste.slice(0, 40).map(x => ({ who: str(x?.who, 60), n: str(x?.n, 40), wann: str(x?.wann, 40), text: str(x?.text, 3000), sterne: Math.min(5, Math.max(1, Math.round(+x?.sterne || 1))) })).filter(x => x.who);
  if (!l.length) return;
  const neu = { stand: d.stand, schnitt: +d.schnitt, anzahl: Math.max(l.length, Math.round(+d.anzahl || 0)), liste: l };
  if (JSON.stringify(neu) === JSON.stringify(G)) return;
  G = neu; reviews();
};
reviews();
$('#faq').innerHTML = FAQ.map(([h, l]) => `<h3>${h}</h3>${l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('');
$('#faq details').open = true;
{
  const box = $('#reviews'), step = d => box.scrollBy({ left: d * (box.firstElementChild.offsetWidth + 16) });
  const ends = () => { $('#rPrev').disabled = box.scrollLeft < 8; $('#rNext').disabled = box.scrollLeft + box.clientWidth > box.scrollWidth - 8; $$('.arrows button').forEach(b => b.style.opacity = b.disabled ? .35 : 1); $('.arrows').hidden = box.scrollWidth <= box.clientWidth + 8; };
  $('#rPrev').addEventListener('click', () => step(-1)); $('#rNext').addEventListener('click', () => step(1));
  box.addEventListener('keydown', e => { if (e.target === box && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); } });
  box.addEventListener('scroll', ends, { passive: true });
  const ro = new ResizeObserver(() => { ends(); }); ro.observe(box);
}
const nextSlots = () => {
  const out = [];
  for (let d = today(); d <= last() && out.length < 3; d = plus(d, 1)) { const t = starts(key(d), serv('kurz').min)[0]; if (t != null) out.push([key(d), t]); }
  $('#next').innerHTML = out.map(([k, t]) => `<button type="button" data-slot="${k}|${t}">${fmt(k, { weekday: 'short', day: 'numeric', month: 'short' })}, ${hm(t)}<small>4 Std., ${eur(serv('kurz').eur)}</small></button>`).join('');
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-serv],[data-slot]'); if (!b || sending) return;
  const { serv: ids, slot } = b.dataset, who = { name: S.name, email: S.email, tel: S.tel };
  if (S.done || S.move) S = { ...fresh(), ...who };
  let full = false;
  if (ids) { full = !add(ids.split(',')); S.step = minutes() ? 2 : 1; }
  if (slot) { const [k, t] = slot.split('|'); S = { ...fresh(), ...who, items: ['kurz'], date: k, time: +t, month: k.slice(0, 7), step: 4 }; }
  const note = () => { if (full) complain(`Zusammen wären das mehr als ${nights(MAX_MIN)} Nächte. Bitte buchen Sie dafür einen zweiten Termin.`); else if (ids && !minutes()) complain('Vorgemerkt. Bitte wählen Sie noch eine Behandlung dazu.'); };
  location.hash = 'termin'; setTimeout(note, 60);
});
/* ---------- Zähler: öffnet in / noch geöffnet ---------- */
const epoch = (k, min) => { // Berliner Uhrzeit in echte Zeit umrechnen, auch über die Zeitumstellung
  const [y, m, d] = k.split('-').map(Number), g = Date.UTC(y, m - 1, d, 0, min);
  const shift = t => { const o = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(t).map(x => [x.type, +x.value])); return Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second) - t; };
  return g - shift(g - shift(g));
};
let goal = 0, isNow = false;
const plan0 = () => { // nächsten Wechsel bestimmen
  const n = berlin(), min = n.getHours() * 60 + n.getMinutes(), h = holiday(n);
  $$('#hours tr').forEach(t => t.classList.toggle('now', +t.dataset.d === n.getDay()));
  isNow = isOpen(n) && min < END;
  let d = n, txt;
  if (isNow) { goal = epoch(key(n), END); txt = 'Jetzt geöffnet bis 6 Uhr'; }
  else {
    do d = plus(d, 1); while (!isOpen(d));
    goal = epoch(key(d), 0);
    const why = h && OPEN.includes(n.getDay()) && min < END ? `Wegen Feiertag geschlossen (${h})` : 'Jetzt geschlossen';
    txt = `${why}. Öffnet ${key(d) === key(plus(n, 1)) ? 'heute um Mitternacht' : 'am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) + ', um 0 Uhr'}.`;
  }
  $('#open').textContent = txt;
  $('#cState').textContent = isNow ? 'Geöffnet, noch' : 'Geschlossen, öffnet in';
  $('.count').classList.toggle('auf', isNow);
  $('.count').title = txt;
};
const tick = () => {
  let s = Math.ceil((goal - Date.now()) / 1000);
  if (s <= 0) { plan0(); nextSlots(); s = Math.ceil((goal - Date.now()) / 1000); }
  const v = [s / 86400 | 0, (s % 86400) / 3600 | 0, (s % 3600) / 60 | 0, s % 60];
  $('#cDay').hidden = !v[0];
  ['#cD', '#cH', '#cM', '#cS'].forEach((q, i) => $(q).textContent = i ? p2(v[i]) : v[0]);
  $('#cDn').textContent = v[0] === 1 ? 'Tag' : 'Tagen';
};
plan0(); tick(); setInterval(tick, 1000);
nextSlots();

/* ---------- Design und Menü ---------- */
const isDark = () => { const c = getComputedStyle(document.documentElement).colorScheme; return c === 'dark' || (c !== 'light' && matchMedia('(prefers-color-scheme:dark)').matches); };
const themeBtn = () => {
  const d = isDark();
  $('#theme').setAttribute('aria-label', d ? 'Helles Design einschalten' : 'Dunkles Design einschalten');
  $('#theme').title = d ? 'Helles Design' : 'Dunkles Design';
  $('#theme').innerHTML = d ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
};
$('#theme').addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('ll_theme', t); } catch (e) {} });
new MutationObserver(themeBtn).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', themeBtn);
themeBtn();
const menu = o => { $('#nav').classList.toggle('open', o); $('#menu').setAttribute('aria-expanded', o); $('#menu').setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); };
$('#menu').addEventListener('click', () => menu(!$('#nav').classList.contains('open')));
$('#nav').addEventListener('click', e => e.target.closest('a') && menu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#nav').classList.contains('open')) { menu(false); $('#menu').focus(); } });
document.addEventListener('click', e => { if (e.target.isConnected && !e.target.closest('.top')) menu(false); });
$('#wipe').addEventListener('click', async () => {
  const b = $('#wipe'), m = $('#wipeMsg');
  if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Wirklich absagen und löschen'; m.textContent = 'Das lässt sich nicht rückgängig machen. Zum Bestätigen noch einmal drücken.'; return; }
  b.disabled = true;
  mine.forEach(x => { if (x.ok && x.shared && at(x) > berlin()) x.pend = true; x.ok = false; });
  await release();
  const left = mine.filter(x => x.pend).length;
  mine = mine.filter(x => x.pend);
  S = fresh(); W = { nr: '', name: '', email: '', step: 1 };
  try { localStorage.removeItem('ll_theme'); left ? keep() : localStorage.removeItem('ll_termine'); } catch (e) {}
  nextSlots(); save(); b.disabled = false; b.dataset.sure = ''; b.textContent = 'Termine absagen und Daten löschen';
  m.textContent = left ? 'Der Kalender antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal, dann werden auch die gesperrten Zeiten frei.' : 'Termine abgesagt, alle Daten auf diesem Gerät gelöscht.';
});

/* ---------- Seitenwechsel ---------- */
const view = () => { const h = location.hash.slice(1); return h && $(`[data-view="${h.replace(/[^a-z-]/g, '')}"]`) ? h : 'home'; };
const route = boot => {
  const h = location.hash.slice(1), v = view();
  if (h === 'inhalt') return;
  if (v === 'widerruf' && W.step === 3) W = { nr: '', name: '', email: '', step: 1 };
  $$('[data-view]').forEach(x => x.hidden = x.dataset.view !== v);
  $$('.nav a').forEach(a => a.getAttribute('href') === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.body.classList.remove('booking');
  if (v === 'termin') wiz();
  if (v === 'meine-termine') { ask = ''; $('#mineMsg').textContent = ''; mineView(); }
  if (v === 'widerruf') widView();
  const el = v === 'home' && h && document.getElementById(h);
  if (el && h !== 'start') el.scrollIntoView();
  else if (boot !== true) { scrollTo({ top: 0, behavior: v === 'home' ? 'auto' : 'instant' }); $(`[data-view="${v}"] h1`).focus({ preventScroll: true }); }
};
addEventListener('hashchange', route);
// Ein Klick auf den Link zur Seite, auf der man schon ist, soll trotzdem etwas tun
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { if (location.hash === '#termin' && S.done) S = fresh(); route(); } });

/* Eingaben behalten, wenn eine neue Fassung der Seite geladen wird */
const hot = window.claude?.hot;
const save = () => hot?.snapshot?.(() => ({ S, W }));
const start = d => { if (d?.S) S = { ...fresh(), ...d.S, items: (d.S.items || []).filter(serv) }; if (d?.W) W = { ...W, ...d.W }; route(true); };
hot?.ready ? hot.ready(start) : start(hot?.data);
connect();
}

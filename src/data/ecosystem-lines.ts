/**
 * The docs site's own card line for each sibling product.
 *
 * The ecosystem standard gives every host its own angle on a product, so no two of our sites describe one the same
 * way (`projects-finalization-record/ecosystem/angles.json`, key `growthify-docs`). The Growthify app uses the
 * roster's lines; these docs say who reaches for each product and when. Every fact here is one the roster's `facts`
 * or a sibling host already states.
 */
export const DOCS_LINES: Readonly<Record<string, string>> = {
  achat:
    'For anyone who would rather share a username or QR code than a phone number, with anonymous rooms when no account fits.',
  callvault:
    'For Android users who need to find a call again: recordings stay on the phone, searchable, with notes and export.',
  'capacitor-auth-manager':
    'For Capacitor developers who want Google sign-in on web, Android and iOS from one call, without adding Firebase.',
  clearhire:
    'For job seekers whose resume has to hold up: real PDF and DOCX exports, and work history a past employer can confirm.',
  eatthis: 'For people who know the nutrient they need but not the food; search by nutrient, feeling or time of day.',
  empora: 'For WooCommerce store owners who want several modules in one WordPress plugin, switched on as they need them.',
  habitforge: 'For people a streak counter does not move: each check-in thickens a rope, on the web and Android.',
  labflow: 'For diagnostic labs moving off paper: patients, orders, samples, results and billing in one system.',
  lifewell: 'For anyone who wants to remember what family and friends told them, with a page per person and a family tree.',
  'linux-cleanup': 'For Linux users with a filling disk: it lists the cache paths and runs a dry run before anything is deleted.',
  macleanup: 'For Mac owners who want to see before they clean: 28 numbered sections, each one previewed first.',
  'native-update': "For Capacitor teams whose fixes can't wait for store review: new web bundles go out over the air.",
  netcage: 'For Android users who want one app offline while the rest of the phone stays connected, on a schedule if needed.',
  pregnancypal: 'For expecting parents keeping a weekly record: blood pressure, symptoms, kicks and visits in one place.',
  rentparty:
    'For game nights that stop halfway: a property-trading game that pauses with every deed kept, on one phone or online.',
  smsapp:
    'For anyone texting many Pakistani numbers at once from their own Android phone and SIM, sent only once released.',
  'strata-storage':
    'For app developers juggling localStorage, IndexedDB, cookies and native storage: one zero-dependency API.',
  tilawah:
    'For students of Quran recitation: recorded Tajweed and Tafseer lessons, plus live one-on-one sessions in your timezone.',
  trizlink: 'For anyone whose link has to change destination without changing itself, with a QR code and a bio page.',
  'video-controls-plus':
    'For people who study or rewatch web video: 0.1x to 16x speed, A-B loops and timestamped notes in the browser.',
  waylock:
    'For Android drivers with many stops a day: it orders them and opens the route in Google Maps. Internal testing only so far.',
  windowsweep: 'For Windows users short on disk space: every path is named and dry-run first, run with npx.',
  ztools: 'For quick formatting, converting and encoding, with each tool saying whether your data leaves the browser.',
};

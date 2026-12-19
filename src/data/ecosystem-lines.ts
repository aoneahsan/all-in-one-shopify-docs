/**
 * The docs site's own card line for each sibling product.
 *
 * The ecosystem standard gives every host its own angle on a product, so no two of our sites describe one the same
 * way (`projects-finalization-record/ecosystem/angles.json`, key `growthify-docs`). The Growthify app uses the
 * roster's lines; these docs say who reaches for each product and when. Every fact here is one the roster's `facts`
 * or a sibling host already states.
 */
export const DOCS_LINES: Readonly<Record<string, string>> = {
  'aoneahsan-portfolio': 'For a store owner with an idea and no developer: one full-stack engineer in Lahore who works with clients worldwide.',
  slackvault: 'For teams that want their Slack messages outside Slack, as JSON, CSV, HTML or Markdown files they can open anywhere.',
  achat:
    'For anyone who would rather share a username or QR code than a phone number, with anonymous rooms when no account fits.',
  callvault:
    'For Android users who need to find a call again: recordings stay on the phone, searchable, with notes and export.',
  'capacitor-auth-manager':
    'For Capacitor developers on the 4.x line, where Google is the one provider switched on.',
  clearhire:
    'For job seekers whose resume has to hold up: real PDF and DOCX exports, and work history a past employer can confirm.',
  eatthis: 'For days when you know how you feel but not what to eat: it suggests food by mood or time of day.',
  empora: 'For WooCommerce store owners who want several modules in one WordPress plugin, switched on as they need them.',
  habitforge: 'For people a streak counter does not move: each check-in thickens a rope, on the web and Android.',
  labflow: 'For diagnostic labs moving off paper: patients, orders, samples, results and billing in one system.',
  lifewell: 'For anyone who wants to remember what family and friends told them, with a page per person and a family tree.',
  'linux-cleanup': 'For Linux users with a filling disk: it lists the cache paths and runs a dry run before anything is deleted.',
  macleanup: 'For Mac owners who want to see before they clean: 28 numbered sections, each one previewed first.',
  'native-update': "For teams that also ship Flutter or React Native: SDKs update images, config or the JavaScript bundle over the air.",
  netcage: 'For Android users who want one app offline while the rest of the phone stays connected, on a schedule if needed.',
  pregnancypal: 'For expecting parents keeping a weekly record: blood pressure, symptoms, kicks and visits in one place.',
  rentparty:
    'For game nights that stop halfway: a property-trading game that pauses with every deed kept, on one phone or online.',
  smsapp:
    'For anyone texting many Pakistani numbers at once from their own Android phone and SIM, sent only once released.',
  'strata-storage':
    'For app developers juggling localStorage, IndexedDB, cookies and native storage: one zero-dependency API.',
  tilawah:
    'For learners who study on their own schedule: lessons are self-paced and progress is tracked.',
  trizlink: 'For creators who need one link for a bio: link-in-bio pages, plus drafts of social posts.',
  'video-controls-plus':
    'For people who study or rewatch web video: 0.1x to 16x speed, A-B loops and timestamped notes in the browser.',
  waylock:
    'For drivers trying a new planner: Waylock is in internal testing, with no public install yet.',
  windowsweep: 'For Windows users short on disk space: every path is named and dry-run first, run with npx.',
  ztools: 'For quick formatting, converting and encoding, with each tool saying whether your data leaves the browser.',
};

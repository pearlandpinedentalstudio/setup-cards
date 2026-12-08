// Shared storage for Setup Cards (Vercel serverless function, no dependencies).
// Needs an Upstash Redis database connected to the Vercel project (Storage tab),
// which adds KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_*) automatically.
// Set EDIT_CODE in Vercel environment variables to require a code for saving.

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'setups';

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const d = await r.json();
  if (d.error) throw new Error(d.error);
  return d.result;
}

const SEED = [
  {
    id: 'composite', name: 'Basic restorative (composite)', cat: 'Restorative',
    photos: [
      { src: '/photos/composite-tray.jpg', title: 'Procedure tray', w: 1400, h: 1354, pins: [
        { x: 16.7, y: 28.7, t: 'Anesthetic syringe' },
        { x: 22, y: 21, t: 'Matrix band tweezers' },
        { x: 30.5, y: 27, t: 'Ring placement forceps' },
        { x: 37.8, y: 19.5, t: 'Sectional matrix rings' },
        { x: 28.3, y: 48, t: 'Anesthetic carpules' },
        { x: 35.3, y: 50, t: 'Matrix bands & wedges' },
        { x: 26.7, y: 85, t: 'Scissors' },
        { x: 31, y: 66.5, t: 'Hand instruments (cassette)' },
        { x: 47.8, y: 24, t: 'Floss', s: 'r' },
        { x: 52, y: 30, t: 'Hemostat' },
        { x: 74, y: 21, t: 'Composite dispenser gun' },
        { x: 69.4, y: 39, t: '2x2 gauze' },
        { x: 81, y: 40.5, t: 'Cotton rolls' },
        { x: 77.8, y: 47.7, t: 'Curing light' },
        { x: 54.2, y: 69, t: 'Etch' },
        { x: 56.7, y: 74, t: 'Admira Fusion composite' },
        { x: 61, y: 64.4, t: 'Microbrushes' },
        { x: 64.4, y: 67.8, t: 'Scotchbond Universal Plus (bond)' },
        { x: 73.9, y: 76.4, t: 'Light-safe dispensing well' },
      ] },
      { src: '/photos/composite-unit.jpg', title: 'Doctor\'s unit', w: 1400, h: 1195, pins: [
        { x: 35, y: 16.3, t: 'Mouth mirror' },
        { x: 38.7, y: 25, t: 'Cotton pliers' },
        { x: 44.4, y: 22, t: 'Explorer / probe' },
        { x: 55.2, y: 16.7, t: 'Cotton rolls' },
        { x: 68.9, y: 14.3, t: 'Bur block' },
        { x: 11.1, y: 75.5, t: 'Air-water syringe' },
        { x: 30.5, y: 63, t: 'High-speed handpiece (red ring)' },
        { x: 78.9, y: 63.8, t: 'Slow-speed handpiece' },
        { x: 55.3, y: 76.8, t: 'Screen: pick NLZ 1 or NLZ 2' },
      ] },
      { src: '/photos/composite-assistant.jpg', title: 'Assistant side', w: 792, h: 1400, pins: [
        { x: 66.8, y: 40, t: 'Isolation mouthpiece' },
        { x: 33.4, y: 45.6, t: 'Suction valve for isolation' },
        { x: 51.5, y: 50, t: 'Saliva ejector' },
        { x: 65.8, y: 62, t: 'Air-water syringe' },
        { x: 91.4, y: 33.3, t: 'HVE tip' },
      ] },
      { src: '/photos/composite-topical.jpg', title: 'Topical', w: 1352, h: 1134, pins: [
        { x: 34.4, y: 23.8, t: 'Topical on long cotton-tip applicators' },
        { x: 21, y: 43.7, t: '2x2 gauze underneath' },
      ] },
    ],
    instruments: ['Mouth mirror', 'Explorer / probe', 'Cotton pliers', 'Bur block', 'High-speed handpiece', 'Slow-speed handpiece', 'Air-water syringe tips (doctor & assistant)', 'Anesthetic syringe', 'Hand instrument cassette', 'Scissors', 'Hemostat', 'Ring placement forceps', 'Matrix band tweezers', 'Sectional matrix rings', 'Composite dispenser gun', 'Curing light (charged)', 'Isolation mouthpiece on suction', 'Saliva ejector', 'HVE tip'],
    materials: ['Topical on cotton-tip applicators', 'Anesthetic carpules', 'Matrix bands & wedges', 'Floss', 'Cotton rolls', '2x2 gauze', 'Etch', 'Scotchbond Universal Plus', 'Microbrushes', 'Admira Fusion composite', 'Light-safe dispensing well'],
    steps: [
      'Make sure the room is fully cleaned and disinfected.',
      'Grab the instruments you need from sterile supply.',
      'Open the sterile instruments and set up the tray and unit as shown in the photos.',
      'Add the extras: composite, etch, bond, microbrushes, matrix and anything else for today.',
      'Pull the patient chart and put the radiographs up on the TV on the wall.',
      'Write the patient name and today\'s procedure on a sticky note.',
      'Double-check everything against the photos so it looks the same.',
      'Anesthetic: upper arch (maxilla) = Septocaine + SHORT needle. Lower arch (mandible) = lidocaine + LONG needle.',
      'Seat the patient. Place the bib paper side up, plastic side down, and give them glasses.',
      'Take their blood pressure. This must be done before any anesthetic is injected.',
      'Review medical history and make sure they are not allergic to anything we will be using.',
      'If they are having nitrous: set it up and start with oxygen only. The doctor turns on the nitrous.',
      'Place topical.',
      'Offer a blanket and our amenities, like the TV.',
      'Message the doctor that you are ready for them.',
      'Doctor comes in and injects the anesthetic.',
    ],
    notes: 'ANESTHETIC — Upper arch (maxilla): Septocaine + short needle. Lower arch (mandible): lidocaine + long needle.\n\nBlood pressure is always taken before anesthetic. With nitrous, start oxygen only and wait for the doctor.',
  },
  {
    id: 'crownprep', name: 'Crown prep', cat: 'Crown & bridge',
    instruments: ['Mouth mirror', 'Explorer', 'Cotton pliers', 'Periodontal probe', 'Anesthetic syringe (aspirating)', 'High-speed handpiece', 'Slow-speed handpiece', 'Crown prep bur kit (diamonds)', 'Retraction cord packer', 'Scissors (for cord)', 'Hemostatic agent applicator', 'Impression trays or intraoral scanner', 'Bite registration gun', 'Temp crown shell or matrix', 'Crown remover / scaler', 'Articulating paper + forceps', 'Polishing wheels for temp', 'HVE tip + saliva ejector', 'Air-water syringe tip'],
    materials: ['Topical & anesthetic carpules + needle', 'Retraction cord (sizes per doctor)', 'Hemostatic agent', 'Impression material + tips (if not scanning)', 'Bite registration material', 'Temporary crown material + tips', 'Temporary cement', 'Shade guide', 'Lab script', 'Cotton rolls & 2x2 gauze'],
    steps: ['Disinfect the room and place barriers (include the scanner wand if scanning).', 'Pull the chart, radiographs and any pre-op impression or matrix for the temporary.', 'Take the shade before the tooth dries out; note it on the lab script.', 'Lay out the tray in order: exam, anesthetic, prep burs, cord, impression/scan, bite, temp, cement.', 'Start the scanner or set out impression material ready to mix.', 'Seat the patient, review medical history and confirm the tooth number.'],
    notes: 'Starter example — edit for your office\'s cord sizes, temp material and lab.',
  },
];

const clean = (s) => String(s ?? '').slice(0, 4000);
const photos = (a) => (Array.isArray(a) ? a.slice(0, 12).filter((p) => p && /^\/photos\/[\w.-]+$/.test(p.src || '')).map((p) => ({
  src: p.src, title: clean(p.title).slice(0, 60), w: +p.w || 1, h: +p.h || 1,
  pins: (Array.isArray(p.pins) ? p.pins : []).slice(0, 60).map((n) => ({ x: Math.max(0, Math.min(100, +n.x || 0)), y: Math.max(0, Math.min(100, +n.y || 0)), t: clean(n.t).slice(0, 80), ...(n.s === 'l' || n.s === 'r' ? { s: n.s } : {}) })).filter((n) => n.t.trim()),
})) : []);
const list = (a) => (Array.isArray(a) ? a.slice(0, 200).map(clean).filter(Boolean) : []);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) {
    return res.status(500).json({ error: 'Database not connected. Add Upstash Redis in the Vercel Storage tab, then redeploy.' });
  }
  try {
    if (req.method === 'GET') {
      let flat = await redis(['HGETALL', KEY]);
      if (!flat || flat.length === 0) {
        const at = Date.now();
        const args = ['HSET', KEY];
        for (const s of SEED) args.push(s.id, JSON.stringify({ ...s, at }));
        await redis(args);
        flat = await redis(['HGETALL', KEY]);
      }
      const setups = [];
      for (let i = 1; i < flat.length; i += 2) {
        try { setups.push(JSON.parse(flat[i])); } catch {}
      }
      return res.status(200).json({ setups });
    }

    const code = process.env.EDIT_CODE;
    if (code && req.headers['x-edit-code'] !== code) {
      return res.status(401).json({ error: 'Edit code required' });
    }
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (req.method === 'POST') {
      const s = body.setup || {};
      if (!clean(s.name).trim()) return res.status(400).json({ error: 'Name required' });
      const id = /^[a-z0-9_-]{1,40}$/i.test(s.id || '') ? s.id : 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const setup = {
        id, name: clean(s.name).trim(), cat: clean(s.cat).trim(),
        instruments: list(s.instruments), materials: list(s.materials), steps: list(s.steps),
        notes: clean(s.notes), photos: photos(s.photos), by: clean(s.by).slice(0, 60), at: Date.now(),
      };
      await redis(['HSET', KEY, id, JSON.stringify(setup)]);
      return res.status(200).json({ setup });
    }

    if (req.method === 'DELETE') {
      if (!body.id) return res.status(400).json({ error: 'id required' });
      await redis(['HDEL', KEY, String(body.id)]);
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
}

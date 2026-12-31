export const CONFIG={
 "name": "Cinematic Brand Board",
 "repo": "cinematic-brand-board",
 "tag": "Plan cinematic AI campaigns shot by shot",
 "live": "https://brandboard.productbyronee.me/",
 "fields": [
  {
   "k": "format",
   "l": "Format",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "reel",
   "u": "",
   "o": [
    "reel",
    "ad",
    "launch film",
    "product demo"
   ]
  },
  {
   "k": "shots",
   "l": "Number of shots",
   "t": "number",
   "mn": 3,
   "mx": 30,
   "st": 1,
   "d": 9,
   "u": "",
   "o": []
  },
  {
   "k": "duration",
   "l": "Duration seconds",
   "t": "number",
   "mn": 5,
   "mx": 180,
   "st": 5,
   "d": 30,
   "u": "s",
   "o": []
  },
  {
   "k": "brand",
   "l": "Brand clarity",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 65,
   "u": 50,
   "o": []
  },
  {
   "k": "assets",
   "l": "Assets ready",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 45,
   "u": 50,
   "o": []
  },
  {
   "k": "budget",
   "l": "Generation budget",
   "t": "number",
   "mn": 0,
   "mx": 1000,
   "st": 10,
   "d": 50,
   "u": " USD",
   "o": []
  }
 ],
 "defaults": {
  "format": "reel",
  "shots": 9,
  "duration": 30,
  "brand": 65,
  "assets": 45,
  "budget": 50
 },
 "chips": [
  "storyboard",
  "text-to-video",
  "keyframe",
  "synthetic media disclosure",
  "consent",
  "brand"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const per=Math.max(1,Math.round(v.duration/v.shots*10)/10);const score=Math.round(clamp(v.brand*.4+v.assets*.4+(v.budget>=50?20:10),5,98));
const beats=['Hook','Problem','Reveal','Proof','Detail','Emotion','Offer','CTA'];const rows=Array.from({length:Math.min(v.shots,12)},(_,i)=>['Shot '+(i+1),beats[i%beats.length],per+'s',i%3===0?'Hero frame':i%3===1?'Motion':'Close-up']);
const recs=['Lock palette, typography and logo rules before generating any frame.','Generate keyframes first, approve, then animate.','Disclose synthetic media where required, keep consent records for people.'];
return {score,verdict:score>=75?'Ready to generate':score>=55?'Storyboard first':'Brand basics first',kpis:[['Seconds per shot',per+'s'],['Shots',v.shots],['Approval gates','3']],series:beats.slice(0,6).map((b,i)=>[b,60+i*6]),rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}

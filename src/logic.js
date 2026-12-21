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
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const per=Math.max(1,Math.round(v.duration/v.shots*10)/10);const score=Math.round(clamp(v.brand*.4+v.assets*.4+(v.budget>=50?20:10),5,98));
const beats=['Hook','Problem','Reveal','Proof','Detail','Emotion','Offer','CTA'];const rows=Array.from({length:Math.min(v.shots,12)},(_,i)=>['Shot '+(i+1),beats[i%beats.length],per+'s',i%3===0?'Hero frame':i%3===1?'Motion':'Close-up']);
const recs=['Lock palette, typography and logo rules before generating any frame.','Generate keyframes first, approve, then animate.','Disclose synthetic media where required, keep consent records for people.'];
return {score,verdict:score>=75?'Ready to generate':score>=55?'Storyboard first':'Brand basics first',kpis:[['Seconds per shot',per+'s'],['Shots',v.shots],['Approval gates','3']],series:beats.slice(0,6).map((b,i)=>[b,60+i*6]),rows,recs}
}

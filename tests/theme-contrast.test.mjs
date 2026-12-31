import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#191512", "#f4f1ec"],
  ["#191512", "#fbf8f3"],
  ["#4f463c", "#f4f1ec"],
  ["#4f463c", "#fbf8f3"],
  ["#ffffff", "#b63a14"],
  ["#b63a14", "#f4f1ec"],
  ["#f5efe6", "#050505"],
  ["#f5efe6", "#100e0c"],
  ["#cbbfab", "#050505"],
  ["#cbbfab", "#100e0c"],
  ["#1c0702", "#ff8a66"],
  ["#ff8a66", "#050505"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("cinematic-brand-board theme contrast tests passed");

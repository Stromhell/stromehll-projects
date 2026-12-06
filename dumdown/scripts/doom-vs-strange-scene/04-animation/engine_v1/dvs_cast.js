// Doom vs Strange new-scene parody cast additions (DumDown, 6 Dec 2026). Original designs, no actor likeness, no film costumes or logos.
(function () { const C = window.CAST;
const base = o => Object.assign({ scale: 1, wraps: false, gloves: null, belt: null, defaultExpr: 'neutral' }, o);
const boot = (c = '#1a1a1a') => ({ color: c, sole: '#000', lace: '#333', type: 'boot' });
Object.assign(C, {
  librarian: base({ name: 'The Librarian', skin: '#d8a878', eyes: '#2a1a12', scale: 1.0, hair: { style: 'buzz', color: '#c99a6c', seed: 6101, volume: .02 }, acc: { glasses: '#8a6a2a' }, top: { type: 'jacket', color: '#b0642a', shirt: '#6a2a18', tie: null, accent: '#e8c060', cuff: '#7a3a1a', hem: 95, sleeves: 'long' }, belt: '#e8c060', bottom: { color: '#5a2a16' }, shoes: boot('#2a1a10'), defaultExpr: 'deadpan' }),
  teacher: base({ name: 'The Teacher', skin: '#f0d6c0', eyes: '#3a4a5a', scale: .98, hair: { style: 'buzz', color: '#ecd2bc', seed: 6105, volume: .02 }, top: { type: 'jacket', color: '#d8a43a', shirt: '#8a5a1a', tie: null, accent: '#f4e4b0', cuff: '#a8742a', hem: 95, sleeves: 'long' }, belt: '#f4e4b0', bottom: { color: '#8a5a1a' }, shoes: boot('#3a2a10'), defaultExpr: 'smug' }),
  strangeP: Object.assign({}, C.strange, { name: 'The Wizard (purple, worn out)', top: Object.assign({}, C.strange.top, { accent: '#9a5aff', cuff: '#7a3ad8' }), belt: '#9a5aff', defaultExpr: 'nervous' }),
  strangeP3: Object.assign({}, C.strange3, { name: 'The Wizard (third eye, purple)', top: Object.assign({}, C.strange3.top, { accent: '#9a5aff', cuff: '#7a3ad8' }), belt: '#9a5aff' }),
});
})();

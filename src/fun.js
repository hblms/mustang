import { V, clamp } from './core.js'; import { sound } from './sound.js';
/** One small order at a time in the free flight: how many, of what, the words, the radio line. Nothing is lost when it is not done. */
const plane = (f) => !f.car && !f.big, ORDERS = [
  { id: 'jeep', n: 3, name: 'ג׳יפים', t: 'לתפוס 3 ג׳יפים!', is: (f) => f.k === 'jeep' }, { id: 'truck', n: 3, name: 'משאיות', t: 'לפוצץ 3 משאיות!', is: (f) => f.k === 'truck' },
  { id: 'panz', n: 3, name: 'טנקים', t: 'להשמיד 3 טנקים!', is: (f) => f.k === 'panz' }, { id: 'rail', n: 3, name: 'קרונות', t: 'לפוצץ 3 קרונות של הרכבת!', is: (f) => f.car && !f.ground && !f.site },
  { id: 'fight', n: 2, name: 'מטוסי קרב', t: 'קרב אוויר! להפיל 2 מטוסי קרב!', is: plane, air: 1 }, { id: 'bomb', n: 2, name: 'מפציצים', t: 'להפיל 2 מפציצים!', is: (f) => f.big && !f.car, air: 2 }];
/** The same on the island. */
const has = (...k) => (f) => k.includes(f.k), ISLAND = [{ id: 'gun', n: 2, name: 'תותחים', t: 'להשתיק 2 תותחים!', is: has('nest', 'bunk') }, { id: 'park', n: 3, name: 'מטוסים חונים', t: 'לפוצץ 3 מטוסים על הקרקע!', is: has('pk_he', 'pk_ju', 'pk_fw') }, { id: 'fuel', n: 2, name: 'מכלי דלק', t: 'לפוצץ 2 מכלי דלק!', is: has('silo') }, { id: 'ship', n: 2, name: 'אוניות', t: 'להטביע 2 אוניות!', is: has('land', 'barge', 'des', 'trans') }, { id: 'panz', n: 3, name: 'טנקים', t: 'להשמיד 3 טנקים!', is: has('tank') }, { id: 'truck', n: 3, name: 'משאיות', t: 'לפוצץ 3 משאיות!', is: has('lorry') }, ORDERS.find((o) => o.id === 'fight')];
/** How long the heavy fire lasts, and how much each of its bullets counts. */
export const HEAVY = { time: 12, hit: 2 };
/** What rewards good flying: heavy fire that is earned by hitting and by dodging, and the orders. */
export function reward({ G, me, on, after, call }) {
  const a = V(); let last = '', wait = 0, idle = 0, seek = 0;
  const alive = (f) => f.state !== 'gone' && f.state !== 'fall', want = (f) => !!G.order && G.order.is(f);
  const heavy = () => { G.power = 1; G.heavy = HEAVY.time; G.heat = 0; G.jam = 0; on.shout('אש כבדה!', 1.6, '#ffe28a'); sound.power(true); sound.say('heavy', true); on.pulse(1, 220); };
  const charge = (n) => { if (G.heavy > 0 || G.mode !== 'fly') return; G.power = clamp((G.power || 0) + n); if (G.power >= .999) after(.9, () => { if (!(G.heavy > 0) && G.mode === 'fly' && !G.falling) heavy(); }); };
  const give = () => { const near = (o) => G.foes.filter((f) => alive(f) && o.is(f) && f.p.distanceTo(me.p) < 2600).length, L = (G.soft ? ISLAND : ORDERS).filter((o) => o.id !== last && (o.air || near(o) >= o.n)), o = L[Math.floor(Math.random() * L.length)]; if (!o) { wait = 3; return; } last = o.id; idle = 0; G.order = o; G.got = 0; seek = 6; if (o.air) call(o.air); on.shout(o.t, 2.6, '#7dffb0'); sound.say('o_' + o.id, true); };
  const done = () => { G.order = null; G.orders++; G.score += 2500; wait = 7; after(.8, () => { on.shout('הפקודה בוצעה!', 1.7, '#7dffb0'); sound.say(G.orders % 2 ? 'o_done1' : 'o_done2', true); }); G.power = 0; after(2.6, () => { if ((G.free || G.soft) && G.mode === 'fly' && !G.closing && !(G.heavy > 0)) heavy(); }); };
  return { want, charge,
    start() { Object.assign(G, { power: 0, heavy: 0, order: null, got: 0, orders: 0, top: 0, dodged: -9 }); wait = 9; idle = 0; last = ''; },
    /** Whoever has gone down since the last look. */
    count() { for (const f of G.foes) if (!f.told && !alive(f) && f.wound >= 1) { f.told = true; G.top = Math.max(G.top, G.run || 1); if (want(f)) { idle = 0; if (++G.got >= G.order.n) { done(); continue; } } charge(f.ground || f.extra ? .1 : f.big ? .17 : .25); } },
    /** A bullet that went by while we were rolling. */
    dodge() { if (G.t - G.dodged < 2) return; G.dodged = G.t; G.score += 200; charge(.15); on.shout('התחמקת!', 1, '#a9dcff'); },
    update(dt, play) { if (G.heavy > 0) { G.heavy -= dt; G.power = clamp(G.heavy / HEAVY.time); G.heat = 0; if (G.heavy <= 0) { G.heavy = G.power = 0; sound.power(false); } } if (!(G.free || G.soft) || !play || G.closing) return; if (G.order) { /* those that were ordered never get out of reach */ if (G.order.air && (seek -= dt) < 0) { seek = 3; if (!G.foes.some((f) => alive(f) && want(f) && f.p.distanceTo(me.p) < 2300)) call(G.order.air); } if ((idle += dt) > 75) { G.order = null; wait = 0; } } else if ((wait -= dt) < 0) give(); } };
}

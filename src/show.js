// Shared by the showcase sites: the honest label on top, live numbers, and the small print.
import {COINS,usd,down,pair} from './coins.js'
export function show(id,extra=''){
  const c=COINS[id],put=(mc,v,p)=>{for(const e of document.querySelectorAll('[data-mc]'))e.textContent=usd(mc);for(const e of document.querySelectorAll('[data-vol]'))e.textContent=usd(v);for(const e of document.querySelectorAll('[data-down]'))e.textContent=down(p,c.ath)}
  document.body.insertAdjacentHTML('afterbegin',`<div class="tag"><span>Community rebuild. Not the original team.</span><a href="../index.html">Rebuilt by $REBUILT</a></div>`)
  document.body.insertAdjacentHTML('beforeend',`<footer class="small"><p>${c.ca}</p><p><a href="https://dexscreener.com/solana/${c.ca}">See the chart</a></p><p>Community rebuild of $${c.t}. Not the original team. ${extra}A memecoin, not financial advice. Prices from DexScreener, 28 December 2026, updated when you load the page.</p></footer>`)
  put(c.mc,c.v,c.p);pair(c.ca).then(x=>x?.marketCap&&put(x.marketCap,x.volume?.h24,x.priceUsd)).catch(()=>{});return c}
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,still=location.hash=='#still',ready=()=>document.documentElement.dataset.ready=1

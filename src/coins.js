// Snapshot from DexScreener, 28 December 2026. Highest prices: CoinMarketCap, CoinGecko, DefiLlama.
export const COINS={
 usedcar:{n:'A Gently Used 2001 Honda Civic',t:'USEDCAR',ca:'9gwTegFJJErDpWJKjPfLr2g2zrE3nL1v5zpwbtsk3c6P',ath:.1191,p:.0002435,mc:81076,v:489},
 gummy:{n:'GUMMY',t:'GUMMY',ca:'H7bTHGb5Cvo5fGe5jBDNDPUv8KykQnzyZA3qZ8sH7yxw',ath:.2375,p:.0001402,mc:111187,v:28},
 lockin:{n:'LOCK IN',t:'LOCKIN',ca:'8Ki8DpuWNxu9VsS3kQbarsCWMcFGWkzzA8pUPto9zBd5',ath:.1158,p:.0006872,mc:683332,v:7614},
 manifest:{n:'Manifest',t:'MANIFEST',ca:'6cvrZWgEUkr82yKAmxp5cQu7wgYYBPULf16EUBp4pump',ath:.02619,p:.00008786,mc:87859,v:13},
 fred:{n:'First Convicted RACCON',t:'FRED',ca:'CNvitvFnSM5ed6K28RUNSaAjqqz5tX1rA5HgaBN9pump',ath:.3032,p:.0001602,mc:160177,v:888},
 shoggoth:{n:'Shoggoth',t:'SHOGGOTH',ca:'H2c31USxu35MDkBrGph8pUDUnmzo2e4Rf4hnvL2Upump',ath:.1727,p:.0005186,mc:518625,v:4591}}
export const usd=n=>n>=1e6?'$'+(n/1e6).toFixed(1)+'M':n>=1e4?'$'+Math.round(n/1e3)+'K':'$'+Math.round(n||0).toLocaleString('en-US')
export const down=(p,ath)=>Math.min(99.9,(1-p/ath)*100).toFixed(1)+'%'
export const pair=async ca=>{const r=await fetch('https://api.dexscreener.com/tokens/v1/solana/'+ca);if(!r.ok)throw 0;return (await r.json()).sort((a,b)=>(b.liquidity?.usd||0)-(a.liquidity?.usd||0))[0]}

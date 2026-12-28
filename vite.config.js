import { defineConfig } from 'vite'
const sites=['usedcar','gummy','lockin','manifest','fred','shoggoth']
export default defineConfig({ base:'./', build:{ target:'es2022', cssMinify:false, chunkSizeWarningLimit:900, rollupOptions:{ input:{ main:'index.html', ...Object.fromEntries(sites.map(s=>[s,s+'/index.html'])) } } } })

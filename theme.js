try{const t=localStorage.getItem('lh-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
function toggleTheme(){const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('lh-theme',r.dataset.theme)}catch(e){}}

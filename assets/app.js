const q=document.getElementById('q');const box=document.getElementById('results');
if(q&&box){fetch('data.json').then(r=>r.json()).then(d=>{
 const render=()=>{const term=q.value.trim().toLowerCase();
  const items=d.movies.filter(m=>!term||(m.title+' '+m.description).toLowerCase().includes(term));
  box.innerHTML=items.map(m=>'<a class="card" href="movie/'+m.slug+'/"><img src="'+m._img+'" alt=""><div class="body"><h3>'+m.title+'</h3><p>'+m.releaseYear+'</p></div></a>').join('')||'<p>Nta filime yaboneka.</p>';};
 q.addEventListener('input',render);render();
});}
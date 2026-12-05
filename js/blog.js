/* Blog: busca, filtro por categoria e "ver mais" */
(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var cards=$$('[data-posts] .post-card'), PAGE=6, shown=PAGE, cat='todos', q='';
  var input=$('#blog-q'), more=$('[data-more]'), status=$('[data-blog-status]');
  function norm(t){ return (t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }
  function apply(){
    var nq=norm(q), match=cards.filter(function(c){ return (cat==='todos'||c.getAttribute('data-cat')===cat) && (!nq||norm(c.getAttribute('data-text')).indexOf(nq)>-1); });
    cards.forEach(function(c){ c.hidden=true; });
    match.slice(0,shown).forEach(function(c){ c.hidden=false; });
    more.hidden = match.length<=shown;
    $$('.filters-b button').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-f')===cat?'true':'false'); });
    var label=cat==='todos'?'':' em '+$('.filters-b [data-f="'+cat+'"]').textContent;
    status.textContent = q ? (match.length? match.length+' artigo'+(match.length>1?'s':'')+' para “'+q+'”'+label+'.' : 'Nenhum artigo encontrado para “'+q+'”'+label+'. Tente outra palavra.') : (match.length? '' : 'Nenhum artigo nesta categoria ainda.');
  }
  $$('.filters-b button').forEach(function(b){ b.addEventListener('click',function(){ cat=b.getAttribute('data-f'); shown=PAGE; try{history.replaceState(null,'',cat==='todos'?location.pathname:'#cat-'+cat);}catch(e){} apply(); }); });
  more.addEventListener('click',function(){ shown+=PAGE; apply(); });
  $('[data-blog-search]').addEventListener('submit',function(e){ e.preventDefault(); q=input.value.trim(); shown=PAGE; apply(); });
  input.addEventListener('input',function(){ if(!input.value){ q=''; apply(); } });
  function fromHash(){ var h=(location.hash||'').replace('#',''); if(h.indexOf('cat-')===0){ var c=h.slice(4); if($('.filters-b [data-f="'+c+'"]')) cat=c; } }
  fromHash();
  try{ var saved=sessionStorage.getItem('nexusBlogQ'); if(saved){ q=saved; input.value=saved; sessionStorage.removeItem('nexusBlogQ'); } }catch(e){}
  window.addEventListener('hashchange',function(){ var h=location.hash; if(h.indexOf('#cat-')===0){ q=''; input.value=''; } else if(!h){ cat='todos'; } fromHash(); shown=PAGE; apply(); });
  apply();
})();

/* ===== Dados da Nexus — preencha aqui e o site inteiro atualiza ===== */
var NEXUS = {
  whatsapp: '',          // só números com DDI e DDD, ex.: '5564999999999'
  whatsappLabel: '',     // como aparece no site, ex.: '(64) 9 9999-9999'
  email: '',             // ex.: 'contato@nexuscontabilidade.com.br'
  endereco: '',          // ex.: 'Rua X, 123 — Centro, Caldas Novas/GO'
  horario: '',           // ex.: 'Segunda a sexta, das 8h às 18h'
  instagram: '',         // ex.: '@nexuscontabilidade'
  cnpj: ''               // ex.: '00.000.000/0001-00'
};
(function(){
  var doc=document.documentElement; doc.classList.add('js');
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* dados */
  $$('[data-c]').forEach(function(el){ var k=el.getAttribute('data-c'), v=NEXUS[k]; if(v){el.textContent=v;} else {el.textContent='[A PREENCHER]'; el.classList.add('ph');} });
  var waBase = NEXUS.whatsapp ? 'https://wa.me/'+NEXUS.whatsapp : null;
  $$('[data-wa]').forEach(function(a){ if(waBase) a.href=waBase+'?text='+encodeURIComponent('Olá! Vim pelo site da Nexus e gostaria de falar com um especialista.'); });
  $$('[data-ig]').forEach(function(a){ if(NEXUS.instagram) a.href='https://www.instagram.com/'+NEXUS.instagram.replace('@','')+'/'; });

  /* header */
  var header=$('.site-header');
  function onScroll(){ header.classList.toggle('solid', window.scrollY>20 || doc.classList.contains('menu-open')); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* menu mobile */
  var btn=$('.menu-btn'), menu=$('#menu-mobile');
  function setMenu(open){
    doc.classList.toggle('menu-open',open); btn.setAttribute('aria-expanded',open?'true':'false'); btn.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    if(open) menu.removeAttribute('inert'); else menu.setAttribute('inert','');
    document.body.style.overflow=open?'hidden':''; onScroll();
  }
  btn.addEventListener('click',function(){ setMenu(btn.getAttribute('aria-expanded')!=='true'); });
  $$('a',menu).forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&doc.classList.contains('menu-open')){ setMenu(false); btn.focus(); } });
  window.addEventListener('resize',function(){ if(window.innerWidth>960&&doc.classList.contains('menu-open')) setMenu(false); });

  /* menu Conteúdos */
  $$('.dd').forEach(function(dd){
    var b=$('.dd-btn',dd);
    function set(o){ dd.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); }
    b.addEventListener('click',function(e){ e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click',function(e){ if(!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown',function(e){ if(e.key==='Escape'){ set(false); b.focus(); } });
    dd.addEventListener('focusout',function(e){ if(!dd.contains(e.relatedTarget)) set(false); });
  });

  /* nav ativa */
  var links=$$('.nav a.nl').filter(function(l){ return l.getAttribute('href').charAt(0)==='#'; });
  if(links.length && 'IntersectionObserver' in window){
    var map={}; links.forEach(function(l){ map[l.getAttribute('href').slice(1)]=l; });
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(l){l.classList.remove('active');}); if(map[e.target.id]) map[e.target.id].classList.add('active'); } }); },{rootMargin:'-45% 0px -50% 0px'});
    ['servicos','planos','como-funciona','duvidas','contato','sobre','inicio'].forEach(function(id){ var s=document.getElementById(id); if(s) io.observe(s); });
  }

  /* reveal */
  var rev=$$('.reveal');
  if('IntersectionObserver' in window){
    var ro=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px',threshold:.06});
    rev.forEach(function(el){ ro.observe(el); });
  } else rev.forEach(function(el){ el.classList.add('in'); });

  /* abas de serviços */
  var tabs=$$('.tab');
  function selectTab(id,focus){
    tabs.forEach(function(t){ var on=t.getAttribute('data-tab')===id; t.setAttribute('aria-selected',on?'true':'false'); t.tabIndex=on?0:-1; if(on&&focus) t.focus(); if(on) t.scrollIntoView({block:'nearest',inline:'nearest'}); });
    $$('.tabpanel').forEach(function(p){ p.hidden = p.id!=='p-'+id; });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ selectTab(t.getAttribute('data-tab')); });
    t.addEventListener('keydown',function(e){
      var n=null; if(e.key==='ArrowRight') n=(i+1)%tabs.length; else if(e.key==='ArrowLeft') n=(i-1+tabs.length)%tabs.length; else if(e.key==='Home') n=0; else if(e.key==='End') n=tabs.length-1;
      if(n!==null){ e.preventDefault(); selectTab(tabs[n].getAttribute('data-tab'),true); }
    });
  });
  $$('[data-tabgo]').forEach(function(a){ a.addEventListener('click',function(){ selectTab(a.getAttribute('data-tabgo')); }); });

  /* pré-seleção do formulário */
  var form=$('[data-form]');
  if(form){
  var fServ=$('#f-servico'), fReg=$('#f-regime');
  $$('[data-service]').forEach(function(a){ a.addEventListener('click',function(){ fServ.value=a.getAttribute('data-service'); clearErr('servico'); }); });
  $$('[data-regime]').forEach(function(a){ a.addEventListener('click',function(){ fReg.value=a.getAttribute('data-regime'); if(!fServ.value) fServ.value='Contabilidade'; clearErr('servico'); }); });

  /* máscaras */
  var fFone=$('#f-fone'), fCnpj=$('#f-cnpj'), fNome=$('#f-nome'), fEmail=$('#f-email'), fMsg=$('#f-msg');
  function d(v){return v.replace(/\D/g,'');}
  fFone.addEventListener('input',function(){ var x=d(fFone.value).slice(0,11),o=x; if(x.length>2)o='('+x.slice(0,2)+') '+x.slice(2); if(x.length>3)o='('+x.slice(0,2)+') '+x.slice(2,3)+' '+x.slice(3); if(x.length>7)o='('+x.slice(0,2)+') '+x.slice(2,3)+' '+x.slice(3,7)+'-'+x.slice(7); fFone.value=o; if(foneOk()) clearErr('fone'); });
  fCnpj.addEventListener('input',function(){ var x=d(fCnpj.value).slice(0,14),o=x; if(x.length>2)o=x.slice(0,2)+'.'+x.slice(2); if(x.length>5)o=o.slice(0,6)+'.'+x.slice(5); if(x.length>8)o=o.slice(0,10)+'/'+x.slice(8); if(x.length>12)o=o.slice(0,15)+'-'+x.slice(12); fCnpj.value=o; });

  /* validação e envio */
  function nomeOk(){return fNome.value.trim().length>=3;}
  function foneOk(){var x=d(fFone.value);return x.length===11||x.length===10;}
  function emailOk(){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim());}
  function setErr(f,m){ var w=$('[data-f="'+f+'"]'), i=$('input,select',w); w.classList.add('invalid'); $('#e-'+f).textContent=m; i.setAttribute('aria-invalid','true'); i.setAttribute('aria-describedby','e-'+f); }
  function clearErr(f){ var w=$('[data-f="'+f+'"]'); if(!w) return; var i=$('input,select',w); w.classList.remove('invalid'); $('#e-'+f).textContent=''; i.removeAttribute('aria-invalid'); }
  [['nome',fNome,nomeOk],['email',fEmail,emailOk]].forEach(function(x){ x[1].addEventListener('input',function(){ if(x[2]()) clearErr(x[0]); }); });
  fServ.addEventListener('change',function(){ if(fServ.value) clearErr('servico'); });
  function validate(){
    var first=null;
    if(!nomeOk()){ setErr('nome','Informe seu nome.'); first=first||fNome; }
    if(!foneOk()){ setErr('fone','Informe um WhatsApp com DDD.'); first=first||fFone; }
    if(!emailOk()){ setErr('email','Informe um e-mail válido.'); first=first||fEmail; }
    if(!fServ.value){ setErr('servico','Escolha uma opção.'); first=first||fServ; }
    if(first) first.focus();
    return !first;
  }
  function message(){
    var t='Olá! Vim pelo site da Nexus.\nNome: '+fNome.value.trim()+'\nWhatsApp: '+fFone.value+'\nE-mail: '+fEmail.value.trim();
    if(fCnpj.value) t+='\nCNPJ: '+fCnpj.value; t+='\nPreciso de: '+fServ.value; if(fReg.value) t+='\nRegime: '+fReg.value; if(fMsg.value.trim()) t+='\nMensagem: '+fMsg.value.trim(); return t;
  }
  var ok=$('.form-ok'), okText=$('[data-ok-text]');
  form.addEventListener('submit',function(e){
    e.preventDefault(); if(!validate()) return;
    okText.textContent='Obrigado, '+fNome.value.trim().split(/\s+/)[0]+'! Recebemos sua solicitação e um especialista vai entrar em contato. (Protótipo: o envio será ligado ao e-mail ou CRM da Nexus.)';
    ok.classList.add('show'); ok.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
  $('[data-wa-form]').addEventListener('click',function(e){
    if(!validate()){ e.preventDefault(); return; }
    if(waBase){ this.href=waBase+'?text='+encodeURIComponent(message()); }
    else { e.preventDefault(); okText.textContent='O número de WhatsApp da Nexus ainda não foi configurado. Use "Enviar solicitação".'; ok.classList.add('show'); }
  });
  window.NexusForm={setService:function(v){ fServ.value=v; clearErr('servico'); }};
  }


  /* ---------- cookies (LGPD) ---------- */
  var CKEY='nexusConsent', banner=$('[data-cookie]'), modal=$('[data-cmodal]'), lastF=null;
  function getC(){ try{ return JSON.parse(localStorage.getItem(CKEY)); }catch(e){ return null; } }
  function setC(c){ c.data=new Date().toISOString(); try{ localStorage.setItem(CKEY,JSON.stringify(c)); }catch(e){} window.NexusConsent=c;
    try{ document.dispatchEvent(new CustomEvent('nexus:consent',{detail:c})); }catch(e){}
    if(banner){ banner.hidden=true; doc.classList.remove('cookie-open'); } }
  window.NexusConsent=getC();
  if(banner && !window.NexusConsent){ banner.hidden=false; doc.classList.add('cookie-open'); }
  $$('[data-cookie="accept"]').forEach(function(b){ b.addEventListener('click',function(){ setC({analytics:true,marketing:true}); }); });
  $$('[data-cookie="reject"]').forEach(function(b){ b.addEventListener('click',function(){ setC({analytics:false,marketing:false}); }); });
  function openM(){ if(!modal) return; lastF=document.activeElement; var c=window.NexusConsent||{};
    $$('[data-cm]',modal).forEach(function(i){ i.checked=!!c[i.getAttribute('data-cm')]; });
    modal.hidden=false; document.body.style.overflow='hidden'; $('[data-cm-save]',modal).focus(); }
  function closeM(){ if(!modal) return; modal.hidden=true; document.body.style.overflow=''; if(lastF) lastF.focus(); }
  $$('[data-cookie-prefs]').forEach(function(b){ b.addEventListener('click',openM); });
  if(modal){
    $('[data-cm-close]',modal).addEventListener('click',closeM);
    $('[data-cm-save]',modal).addEventListener('click',function(){ var c={}; $$('[data-cm]',modal).forEach(function(i){ c[i.getAttribute('data-cm')]=i.checked; }); setC(c); closeM(); });
    modal.addEventListener('click',function(e){ if(e.target===modal) closeM(); });
    modal.addEventListener('keydown',function(e){
      if(e.key==='Escape'){ closeM(); return; }
      if(e.key==='Tab'){ var f=$$('input:not([disabled]),button',modal), a=f[0], z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } }
    });
  }

  /* ---------- newsletter ---------- */
  $$('[data-news]').forEach(function(f){
    var inp=$('input[type=email]',f), msg=$('.news-msg',f);
    f.addEventListener('submit',function(e){ e.preventDefault();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())){ msg.textContent='Informe um e-mail válido.'; msg.className='news-msg err'; inp.focus(); return; }
      msg.textContent='Inscrição recebida! (Protótipo: o envio será ligado ao serviço de e-mail da Nexus.)'; msg.className='news-msg ok'; inp.value=''; });
  });

  /* ---------- compartilhar artigo ---------- */
  var post=$('[data-post-title]');
  if(post){
    var t=post.getAttribute('data-post-title'), smsg=$('.share-msg');
    $$('[data-share-wa]').forEach(function(a){ a.href='https://wa.me/?text='+encodeURIComponent(t+' — '+location.href); a.target='_blank'; a.rel='noopener'; });
    $$('[data-copy-link]').forEach(function(b){ b.addEventListener('click',function(){
      function done(ok){ smsg.textContent= ok?'Link copiado.':'Não foi possível copiar. Copie o endereço da barra do navegador.'; setTimeout(function(){ smsg.textContent=''; },3500); }
      try{ navigator.clipboard.writeText(location.href).then(function(){done(true);},function(){done(false);}); }catch(e){ done(false); }
    }); });
  }

  /* ---------- busca do blog fora da página do blog ---------- */
  if(!$('#blog-q')){
    $$('[data-blog-search]').forEach(function(f){ f.addEventListener('submit',function(e){ e.preventDefault(); var v=$('input',f).value.trim();
      try{ sessionStorage.setItem('nexusBlogQ',v); }catch(err){} location.href='blog.html'; }); });
  }

  var y=$('[data-year]'); if(y) y.textContent=new Date().getFullYear();
})();

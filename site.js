
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('cm-grid'))xfilter({chips:'[data-f]',items:'.cm',count:'#cm-count',one:'comic',many:'comics'});
 var C=[{"k": "cap", "n": "Captain Comet #12", "e": "\ud83e\uddb8", "g": "superhero", "p": 4.5, "d": "The sky guardian faces the Meteor Gang."}, {"k": "astro", "n": "Astro Cats #3", "e": "\ud83d\udc31", "g": "superhero", "p": 4.0, "d": "Space cats save a lost moon."}, {"k": "robo", "n": "Robo Rangers #7", "e": "\ud83e\udd16", "g": "superhero", "p": 4.5, "d": "Robot heroes defend the city."}, {"k": "luna", "n": "Luna & the Lantern", "e": "\ud83c\udfee", "g": "fantasy", "p": 12.0, "d": "A graphic novel about a girl and a magic lantern."}, {"k": "dragon", "n": "Dragon Post #1", "e": "\ud83d\udc09", "g": "fantasy", "p": 5.0, "d": "A dragon delivers letters across the kingdom."}, {"k": "moss", "n": "Moss & Marble", "e": "\ud83c\udf44", "g": "fantasy", "p": 11.0, "d": "Two forest friends on a tiny adventure."}, {"k": "laugh", "n": "Giggle Gang #5", "e": "\ud83d\ude02", "g": "funny", "p": 3.5, "d": "Silly stories for everyone."}, {"k": "duck", "n": "Detective Duck", "e": "\ud83e\udd86", "g": "funny", "p": 4.0, "d": "A duck solves very small mysteries."}, {"k": "pizza", "n": "Pizza Planet Panic", "e": "\ud83c\udf55", "g": "funny", "p": 4.0, "d": "Aliens who really love pizza."}, {"k": "manga1", "n": "Sky Blossom Vol. 2", "e": "\ud83c\udf38", "g": "manga", "p": 9.0, "d": "A school club learns to fly kites... and hearts."}, {"k": "manga2", "n": "Noodle Ninja Vol. 4", "e": "\ud83c\udf5c", "g": "manga", "p": 9.0, "d": "A ninja chef battles food critics."}, {"k": "manga3", "n": "Starlight Express", "e": "\ud83d\ude86", "g": "manga", "p": 9.5, "d": "A night train that travels between stars."}];
 var mf=document.getElementById('m-form');
 if(mf){var step=0,qs=mf.querySelectorAll('.qz');
  function show(){qs.forEach(function(q,i){q.hidden=i!==step});document.getElementById('m-step').textContent='Question '+(step+1)+' of '+qs.length;document.getElementById('m-bar').style.width=((step+1)/qs.length*100)+'%';
   document.getElementById('m-back').disabled=step===0;document.getElementById('m-next').textContent=step===qs.length-1?'See my match 💥':'Next →';document.getElementById('m-err').textContent=''}
  function ans(i){var c=mf.querySelector('[name=q'+i+']:checked');return c?c.value:null}
  function result(){var g=ans(0),len=ans(1),who=ans(2);var pool=C.filter(function(c){return c.g===g});
   var pick=pool[0];if(len==='long'){var l=pool.filter(function(c){return c.p>=9});if(l.length)pick=l[0]}else{var s=pool.filter(function(c){return c.p<9});if(s.length)pick=s[who==='kid'?0:s.length-1]}
   if(who==='kid'&&g==='superhero')pick=pool[1]||pick;if(who==='adult'&&len==='long'){var a=pool.filter(function(c){return c.p>=9});if(a.length)pick=a[a.length-1]}
   var alt=pool.filter(function(c){return c!==pick})[0];
   document.getElementById('m-out').innerHTML='<div class="match"><span class="big" aria-hidden="true">'+pick.e+'</span><div><h3>'+pick.n+'</h3><span class="pill">€'+pick.p.toFixed(2)+'</span></div></div><p>'+pick.d+'</p><p style="margin-top:10px">'+(who==='kid'?'A great pick for young readers.':'')+'</p>'+(alt?'<p style="margin-top:10px"><b>Also try:</b> '+alt.e+' '+alt.n+'</p>':'')+'<p style="margin-top:16px"><button type="button" class="btn alt" id="m-again">Try again</button></p>';
   document.getElementById('m-again').onclick=function(){mf.reset();step=0;show();document.getElementById('m-out').innerHTML='<p style="margin-top:10px">Answer the questions and your comic match will appear here. 💥</p>'}}
  document.getElementById('m-next').onclick=function(){if(!ans(step)){document.getElementById('m-err').textContent='Pick an answer to continue.';return}
   if(step<qs.length-1){step++;show();qs[step].querySelector('input').focus()}else{result();document.getElementById('m-step').textContent='All done!';document.getElementById('m-bar').style.width='100%'}};
  document.getElementById('m-back').onclick=function(){if(step>0){step--;show()}};show()}
 var pll=document.getElementById('pl-lines');
 if(pll){function pl(){var s=[].slice.call(document.querySelectorAll('[name=series]:checked'));
  if(!s.length){pll.innerHTML='<li>No series picked yet.</li>';document.getElementById('pl-total').textContent='€0';document.getElementById('pl-note').textContent='';return}
  var h='',t=0,iss=0;s.forEach(function(x){var p=+x.dataset.p*(+x.dataset.i);t+=p;iss+=+x.dataset.i;h+='<li><span>'+x.dataset.n+'</span><b>'+d2euro(p)+'</b></li>'});
  var post=document.querySelector('[name=hold]:checked').value==='post';if(post){t+=3;h+='<li><span>Postage</span><b>€3</b></li>'}
  var disc=0;if(s.length>=4){disc=t*0.1;t-=disc;h+='<li><span>4+ series discount (10%)</span><b>−'+d2euro(disc)+'</b></li>'}
  pll.innerHTML=h;document.getElementById('pl-total').textContent=d2euro(t);
  document.getElementById('pl-note').textContent='💥 '+iss+' issue'+(iss===1?'':'s')+' a month from '+s.length+' series'+(s.length<4?' · Add '+(4-s.length)+' more for 10% off':' · Discount applied!')}
  document.querySelectorAll('[name=series],[name=hold]').forEach(function(i){i.addEventListener('change',pl)});pl();
  window.pwCheck=function(){if(!document.querySelectorAll('[name=series]:checked').length){xtoast('Tick at least one series first 💥');return false}return true}}
 document.querySelectorAll('.addp').forEach(function(b){b.onclick=function(){b.textContent='Added ✓';b.disabled=true;xtoast('Added '+b.dataset.n+' to your pull list 💥')}});
})();
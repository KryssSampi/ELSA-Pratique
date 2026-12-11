(function(){
var D=window.DATA,app=document.getElementById('app'),barEl=document.getElementById('bar');
var LIMIT=7200000,WARN=6300000,L='ABCD',tick=null,st;
var MAX=400,PASS=300,WEIGHTS={1:1,2:1.5,3:2},DL={1:'Facile',2:'Moyenne',3:'Difficile'};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function scaled(p){return Math.round(p*MAX)}
function wt(q){return WEIGHTS[q.d]||1.5}
function pts(q,tw){return Math.round(wt(q)/tw*MAX*10)/10}
function two(x){return x<10?'0'+x:''+x}
function hms(ms){var s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60);return two(h)+':'+two(m)+':'+two(s%60)}
function dur(ms){var s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60);return(h?h+' h ':'')+m+' min '+two(s%60)+' s'}
function flat(c){var o=[];c.g.forEach(function(g){g.qs.forEach(function(q){o.push(q)})});return o}
function allQ(k){var o=[];st.parts[k].cats.forEach(function(c){o=o.concat(flat(c))});return o}
function isA(q){return st.ans[q.id]!==undefined}
function unans(k){return allQ(k).filter(function(q){return!isA(q)}).length}
function stimHtml(g){return'<div class="stim"><div class="t">'+esc(g.label)+'</div>'+g.s.text.split('\n').map(function(p){return'<p>'+esc(p)+'</p>'}).join('')+'</div>'}
function reset(){st={name:'',t0:0,tR:0,tW:0,tEnd:0,parts:{},ans:{},part:'reading',cat:0,warned:0}}
function tickTimer(){var el=document.getElementById('timer');if(!el||!st.t0)return;var e=(st.tEnd||Date.now())-st.t0;el.textContent=hms(e)+' / 2 h';el.className='tm'+(e>=LIMIT?' over':e>=WARN?' soon':'')}
function startTimer(){st.t0=Date.now();clearInterval(tick);tick=setInterval(tickTimer,1000)}
var LOGO='<span class="logo"><b>ELSA</b>-<i>Practical test</i></span>';
function setBar(label){barEl.innerHTML='<div class="in">'+LOGO+'<span>'+esc(st.name)+'</span><span class="r"><span>'+esc(label)+'</span><span id="timer" class="tm"></span></span></div>';tickTimer()}
function top(){window.scrollTo(0,0)}
function build(){
var R=D.reading,W=D.writing;
function by(S,id){return S.stimuli.filter(function(s){return s.id===id})[0]}
function grp(S,s,label){var qs=shuffle(S.questions.filter(function(q){return q.s===s.id})).map(function(q){
var idx=shuffle(q.o.map(function(_,i){return i}));
return{id:q.id,p:q.p,e:q.e,d:q.d,opts:idx.map(function(i){return{t:q.o[i],ok:i===q.a}})}});return{label:label,s:s,qs:qs}}
var free=shuffle(R.stimuli.filter(function(s){return!s.fixed})),h=Math.ceil(free.length/2);
var rc=[{t:'Texte littéraire',g:[grp(R,by(R,'r1'),'Texte littéraire')]},
{t:'Paire de textes',g:[grp(R,by(R,'r2'),'Paire de textes')]},
{t:'Textes courts, série 1',g:free.slice(0,h).map(function(s,i){return grp(R,s,'Texte '+(i+1))})},
{t:'Textes courts, série 2',g:free.slice(h).map(function(s,i){return grp(R,s,'Texte '+(i+1))})}];
var wc=shuffle(W.stimuli).map(function(s,i){return{t:'Texte '+(i+1)+' sur '+W.stimuli.length,g:[grp(W,s,'Texte')]}});
st.parts={reading:{title:R.title,cats:rc},writing:{title:W.title,cats:wc}};
['reading','writing'].forEach(function(k){var n=0;st.parts[k].cats.forEach(function(c){flat(c).forEach(function(q){q.n=++n})})})}
function disclaimer(next){
var o=document.createElement('div');o.className='ovl';
o.innerHTML='<div class="modal" role="dialog" aria-modal="true" aria-labelledby="av"><h2 id="av">Avis</h2><ul>'+
'<li>Ce questionnaire est un outil d\'entraînement indépendant, sans lien avec Algonquin College ni avec le College Board.</li>'+
'<li>Le vrai ELSA est adaptatif : la difficulté de chaque question dépend de vos réponses précédentes, et les questions plus difficiles comptent davantage. La pondération exacte n\'est pas publiée. Ce site ne la reproduit pas : il pondère chaque question selon une difficulté estimée par l\'auteur de cet outil (facile ×1, moyenne ×1,5, difficile ×2) et convertit le total en points sur 400.</li>'+
'<li>Reading et Writing sont chacun notés sur 400. La note de passage de ce questionnaire est de 300 sur 400 dans chacune des deux parties (75 %), sans addition des deux. Ce seuil est propre à cet outil d\'entraînement et n\'est pas officiel.</li>'+
'<li>Le chronomètre est indicatif. Le vrai test n\'a pas de limite de temps par question. Le temps n\'influence pas le score.</li>'+
'<li>Une fois le Writing commencé, vous ne pourrez plus revenir au Reading.</li>'+
'</ul><button id="ok">J\'ai lu et compris</button></div>';
document.body.appendChild(o);app.inert=true;document.body.style.overflow='hidden';
var ok=document.getElementById('ok');ok.focus({preventScroll:true});
ok.onclick=function(){o.remove();app.inert=false;document.body.style.overflow='';next()}}
function intro(){
reset();barEl.innerHTML='<div class="in">'+LOGO+'</div>';clearInterval(tick);
app.innerHTML='<header class="hd"><div class="kick">Algonquin College</div><h1>ELSA - Test de pratique</h1><p class="sub">Reading (20 questions) puis Writing (25 questions), inspiré du format ACCUPLACER Next-Generation.</p></header>'+
'<p>Chaque partie est divisée en catégories. À l\'intérieur d\'une partie, vous pouvez avancer et revenir entre les catégories. Une fois le Reading terminé, vous ne pouvez plus y revenir. Les textes, les questions et les choix sont mélangés à chaque fois. Le test peut être recommencé à volonté ; aucun historique n\'est conservé.</p>'+
'<p>Un chronomètre de 0 à 2 h démarre au début du Reading. Il est indicatif : aucune soumission automatique, aucun effet sur le score.</p>'+
'<p>La correction et le score sur 400 de chaque partie sont calculés à la soumission finale, les questions difficiles rapportant plus de points que les faciles. Il faut au moins 300 sur 400 dans chacune des deux parties pour réussir.</p>'+
'<p><label for="nm">Nom complet</label></p><p><input id="nm" type="text" autocomplete="name"></p><button id="go">Commencer</button>';
var nm=document.getElementById('nm');
function go(){var v=nm.value.trim();if(!v){nm.focus();return}st.name=v;disclaimer(function(){build();startTimer();st.part='reading';st.cat=0;page()})}
document.getElementById('go').onclick=go;nm.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();go()}};top()}
function chips(){var P=st.parts[st.part];app.querySelectorAll('.chip small').forEach(function(el,i){var f=flat(P.cats[i]);el.textContent=f.filter(isA).length+'/'+f.length})}
function page(){
st.warned=0;var P=st.parts[st.part],c=P.cats[st.cat],last=st.cat===P.cats.length-1;setBar(P.title);
var h='<header class="hd"><div class="kick">'+esc(P.title)+' - catégorie '+(st.cat+1)+' sur '+P.cats.length+'</div><h1>'+esc(c.t)+'</h1><p class="sub">'+esc(D[st.part].directions)+'</p></header>';
h+='<div class="chips">'+P.cats.map(function(x,i){var f=flat(x);return'<button class="chip'+(i===st.cat?' on':'')+'" data-c="'+i+'">'+(i+1)+'<small>'+f.filter(isA).length+'/'+f.length+'</small></button>'}).join('')+'</div>';
c.g.forEach(function(g){h+=stimHtml(g);g.qs.forEach(function(q){
h+='<div class="q"><div class="qn">Question '+q.n+'</div><p>'+esc(q.p)+'</p>';
q.opts.forEach(function(o,i){h+='<label class="opt"><input type="radio" name="'+q.id+'" value="'+i+'"'+(st.ans[q.id]===i?' checked':'')+'><span>'+L[i]+'. '+esc(o.t)+'</span></label>'});h+='</div>'})});
h+='<div id="msg"></div><div class="foot">'+(st.cat>0?'<button class="alt" id="pv">Catégorie précédente</button>':'<span></span>')+'<button id="nx">'+(!last?'Catégorie suivante':st.part==='reading'?'Terminer le Reading':'Terminer et soumettre')+'</button></div>';
app.innerHTML=h;top();
app.querySelectorAll('input[type=radio]').forEach(function(r){r.onchange=function(){st.ans[r.name]=+r.value;chips()}});
app.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){st.cat=+b.getAttribute('data-c');page()}});
var pv=document.getElementById('pv');if(pv)pv.onclick=function(){st.cat--;page()};
document.getElementById('nx').onclick=function(){
if(!last){st.cat++;page();return}
if(st.part==='reading'){between();return}
var u=unans('reading')+unans('writing');
if(u&&!st.warned){st.warned=1;document.getElementById('msg').innerHTML='<div class="stop" role="alert">Il reste '+u+' question(s) sans réponse. Elles compteront comme fausses. Appuyez de nouveau pour soumettre.</div>';return}
result()}}
function between(){
st.tR=Date.now();setBar('Entre les parties');var u=unans('reading');
app.innerHTML='<header class="hd"><div class="kick">Fin de la partie 1</div><h1>Avant de passer au Writing</h1></header>'+
'<div class="stop" role="alert">'+
(u?'<strong class="big">Attention : '+u+(u>1?' questions n\'ont pas été complétées':' question n\'a pas été complétée')+'</strong>':'<p>Toutes les questions du Reading ont une réponse.</p>')+
'<p><strong>Une fois que vous aurez avancé au Writing, vous ne pourrez plus revenir au Reading.</strong></p>'+
(u?'<p>Les questions sans réponse compteront comme fausses.</p>':'')+'</div>'+
'<div class="foot"><button class="alt" id="bk">Revenir au Reading</button><button id="wr">Commencer le Writing</button></div>';top();
document.getElementById('bk').onclick=function(){st.part='reading';st.cat=st.parts.reading.cats.length-1;page()};
document.getElementById('wr').onclick=function(){st.tW=Date.now();st.part='writing';st.cat=0;page()}}
function result(){
st.tEnd=Date.now();clearInterval(tick);setBar('Résultats');
var h='<header class="hd"><div class="kick">Résultats</div><h1>'+esc(st.name)+'</h1><p class="sub">'+new Date().toLocaleDateString('fr-CA')+'</p></header>',rows='',cr='',det='',passAll=true;
['reading','writing'].forEach(function(k){
var P=st.parts[k],ok=0,n=0,tw=0,ew=0;allQ(k).forEach(function(q){tw+=wt(q)});var html='<h2>Correction - '+esc(P.title)+'</h2>';
P.cats.forEach(function(c){var co=0,cn=0;html+='<h3>'+esc(c.t)+'</h3>';
c.g.forEach(function(g){html+=stimHtml(g);g.qs.forEach(function(q){
var pick=isA(q)?st.ans[q.id]:-1,right=q.opts.findIndex(function(o){return o.ok}),good=pick===right;n++;cn++;if(good){ok++;co++;ew+=wt(q)}
html+='<div class="q"><div class="qn">Question '+q.n+'</div><p>'+esc(q.p)+'</p>';
q.opts.forEach(function(o,i){html+='<p class="o">'+L[i]+'. '+esc(o.t)+(i===right?'  [bonne réponse]':'')+(i===pick?'  [votre réponse]':'')+'</p>'});
html+='<p class="res">'+(pick<0?'Sans réponse':good?'Correct':'Incorrect')+' - '+(good?pts(q,tw):0)+' / '+pts(q,tw)+' pts - difficulté : '+DL[q.d]+'</p><div class="exp">'+esc(q.e)+'</div></div>'})});
cr+='<tr><td>'+esc(P.title)+'</td><td>'+esc(c.t)+'</td><td>'+co+' / '+cn+'</td></tr>'});
var p=ew/tw,s=scaled(p);
rows+='<tr><td>'+esc(P.title)+'</td><td>'+ok+' / '+n+'</td><td>'+Math.round(ok/n*100)+' %</td><td><strong>'+s+' / '+MAX+'</strong></td><td>'+PASS+'</td><td class="res">'+(s>=PASS?'Réussi':'Non atteint')+'</td></tr>';if(s<PASS)passAll=false;det+=html});
var tot=st.tEnd-st.t0,over=tot-LIMIT;
h+='<table><tr><th>Partie</th><th>Bonnes réponses</th><th>Pourcentage</th><th>Score estimé</th><th>Seuil</th><th>Résultat</th></tr>'+rows+'</table>'+(passAll?'<p class="res">Note de passage atteinte dans les deux parties.</p>':'<p class="res">Note de passage non atteinte dans au moins une partie.</p>')+
'<table><tr><th>Partie</th><th>Catégorie</th><th>Bonnes réponses</th></tr>'+cr+'</table>'+
'<table><tr><th>Temps</th><th>Durée</th></tr><tr><td>Reading</td><td>'+dur(st.tR-st.t0)+'</td></tr><tr><td>Writing</td><td>'+dur(st.tEnd-st.tW)+'</td></tr><tr><td>Total</td><td><span class="tm'+(over>0?' over':'')+'" style="text-align:left">'+dur(tot)+' / 2 h</span></td></tr></table>'+
'<p class="note">'+(over>0?'La durée de 2 h a été dépassée de '+dur(over)+'. ':'')+'Le temps est une donnée indicative : il n\'a aucun effet sur le score. Le score est une estimation par pondération de difficulté, et non le calcul adaptatif du vrai test. Chaque partie est notée sur 400 avec un seuil de 300 ; ce seuil est propre à cet outil et n\'est pas officiel.</p>'+
'<button onclick="window.print()">Imprimer</button><button class="alt" id="again">Recommencer</button>'+det;
app.innerHTML=h;top();document.getElementById('again').onclick=intro}
intro()})();

// Aliments, valeurs moyennes pour 100 g crus : id|nom|rayon|kcal|protéines|glucides|lipides|couleur|exclusions|poids d'une pièce
// Exclusions : m viande, c porc, f poisson, l lait, o œuf, g gluten, n fruits à coque, s soja, a arachide
const FOOD=Object.fromEntries(`
avoine|Flocons d'avoine|e|370|13|59|7|#d8b98a|g
painc|Pain complet|b|247|9|43|3|#a8703a|g
riz|Riz|e|350|7|78|1|#f4eee0|
pates|Pâtes complètes|e|350|13|65|2.5|#e3b865|g
quinoa|Quinoa|e|365|14|60|6|#e0cfa0|
lentille|Lentilles vertes|e|340|24|50|1.5|#7d7a45|
pchiche|Pois chiches en conserve, égouttés|e|130|7|18|2.5|#dcb56e|
hrouge|Haricots rouges en conserve, égouttés|e|115|8|15|.6|#8c2f2c|
pdt|Pommes de terre|f|80|2|17|.1|#ecca72|
patate|Patates douces|f|86|1.6|19|.1|#e27a35|
semoule|Semoule|e|355|12|72|1.5|#efd390|g
tortilla|Tortillas de blé|e|310|8|52|7|#ecd5a5|g|60
poulet|Blanc de poulet|v|110|23|0|1.8|#eebf94|m
boeuf|Bœuf haché 5 %|v|130|21|0|5|#8a4030|m
dinde|Escalope de dinde|v|108|24|0|1.2|#ecc6a3|m
porc|Filet mignon de porc|v|120|22|0|3.5|#d99b86|mc
jambon|Jambon blanc|v|115|21|1|3|#f0a5a0|mc
saumon|Pavé de saumon|v|200|20|0|13|#f28c64|f
cabillaud|Dos de cabillaud|v|80|18|0|.7|#f2efe8|f
thon|Thon au naturel|e|110|25|0|1|#c99080|f
oeuf|Œufs|l|140|12.500|.7|10|#ffcc3d|o|55
tofu|Tofu ferme|l|140|14|2|9|#f3ead2|s
skyr|Skyr nature|l|60|10|4|.2|#fbfbf7|l
fblanc|Fromage blanc 3 %|l|75|7.500|4|3|#fbfbf7|l
ysoja|Yaourt de soja nature|l|50|4|2|2.300|#f7f2e2|s
feta|Feta|l|265|15|1|22|#fbfaf2|l
mozza|Mozzarella|l|250|18|2|19|#fbfaf2|l
lait|Lait demi-écrémé|l|46|3.300|4.800|1.500|#fbfbf7|l
bsoja|Boisson au soja|l|40|3.500|2|2|#f3ead2|s
banane|Bananes|f|90|1|20|.3|#f6d64a||120
pomme|Pommes|f|53|.3|12|.2|#cf3b32||150
frouge|Fruits rouges surgelés|s|45|1|8|.3|#a51d45|
tomate|Tomates|f|19|.8|3|.2|#de3b2a|
courgette|Courgettes|f|16|1.200|2|.3|#6f9b45|
brocoli|Brocoli|f|30|3|3|.4|#3f7f3a|
epinard|Épinards|f|23|3|1.500|.4|#2f6b35|
hvert|Haricots verts|f|30|2|4|.2|#5b9440|
carotte|Carottes|f|38|.8|7|.3|#ef8030|
poivron|Poivrons|f|28|1|5|.3|#d8402b|
concombre|Concombre|f|13|.6|2|.1|#a5cf83|
oignon|Oignons|f|40|1.200|7|.2|#e2cbd6|
avocat|Avocat|f|165|2|2|16|#9fbd52||150
huile|Huile d'olive|e|900|0|0|100|#cfc040|
amande|Amandes|e|600|21|9|50|#b27a48|n
pcaca|Beurre de cacahuète|e|610|25|15|50|#b8824a|a
graine|Graines de courge|e|570|30|10|48|#71854a|
coco|Lait de coco|e|180|1.800|3|18|#fbf9f2|
compote|Compote sans sucres ajoutés|e|52|.3|12|.1|#e3c566|
`.trim().split('\n').map(l=>{const[id,n,r,k,p,g,l2,c,x='',u]=l.split('|');return[id,{id,n,r,k:+k,p:+p,g:+g,l:+l2,c,x,u:+u||0}]}));
const RAY={f:'Fruits et légumes',v:'Boucherie et poisson',l:'Frais',b:'Boulangerie',e:'Épicerie',s:'Surgelés'};
// Repas : id|nom|type (b petit-déjeuner, m repas, s collation)|minutes|aliment:grammes|préparation
const MEAL=`
porridge|Porridge banane et amandes|b|8|avoine:60,lait:200,banane:120,amande:15|Fais cuire les flocons dans le lait 5 minutes.;Ajoute la banane en rondelles et les amandes.
tartines|Tartines, œufs et pomme|b|10|painc:90,oeuf:110,pomme:150|Fais griller le pain.;Cuis les œufs au plat ou brouillés.;Termine avec la pomme.
skyrbol|Bol de skyr, avoine et fruits rouges|b|5|skyr:220,avoine:55,frouge:100,amande:12|Décongèle les fruits rouges.;Mélange tout dans un bol.
pcacab|Tartines beurre de cacahuète et banane|b|5|painc:90,pcaca:25,banane:120|Fais griller le pain.;Étale le beurre de cacahuète, ajoute la banane.
porsoja|Porridge soja, pomme et graines|b|8|avoine:65,bsoja:220,pomme:150,graine:15|Fais cuire les flocons dans la boisson au soja.;Ajoute la pomme en dés et les graines.
quinoab|Quinoa du matin aux fruits rouges|b|15|quinoa:65,frouge:120,banane:120,graine:18|Cuis le quinoa 12 minutes, égoutte.;Ajoute les fruits et les graines.
avotoast|Tartines avocat et œuf|b|10|painc:80,avocat:75,oeuf:110|Fais griller le pain, écrase l'avocat dessus.;Ajoute les œufs mollets.
poulriz|Poulet, riz et brocoli|m|20|poulet:150,riz:80,brocoli:200,huile:10|Cuis le riz et le brocoli à l'eau.;Saisis le poulet 6 minutes par face.;Ajoute l'huile à la fin.
saumonpdt|Saumon, pommes de terre et haricots verts|m|25|saumon:130,pdt:300,hvert:200,huile:5|Cuis les pommes de terre et les haricots à la vapeur.;Cuis le saumon 4 minutes par face.
chili|Chili de bœuf et riz|m|30|boeuf:120,hrouge:120,tomate:200,oignon:50,riz:65,huile:6|Fais revenir l'oignon et le bœuf.;Ajoute tomates et haricots, laisse mijoter 15 minutes.;Sers avec le riz.
patesdinde|Pâtes, dinde et courgettes|m|20|pates:85,dinde:140,courgette:200,tomate:100,huile:10|Cuis les pâtes.;Saisis la dinde en lamelles puis les légumes.;Mélange le tout.
dahl|Dahl de lentilles au coco|m|30|lentille:80,riz:60,tomate:150,oignon:50,coco:60,epinard:100|Fais revenir l'oignon.;Ajoute lentilles, tomates et eau, cuis 25 minutes.;Ajoute coco et épinards, sers avec le riz.
tofuwok|Wok de tofu et légumes|m|20|tofu:180,riz:75,poivron:120,brocoli:150,huile:8|Fais dorer le tofu en dés.;Ajoute les légumes 6 minutes.;Sers avec le riz.
cabipatate|Cabillaud et patates douces rôties|m|35|cabillaud:180,patate:300,epinard:150,huile:14|Rôtis les patates douces 25 minutes à 200 °C.;Ajoute le poisson pour les 12 dernières minutes.;Fais tomber les épinards à la poêle.
fajitas|Fajitas de poulet|m|20|tortilla:120,poulet:130,poivron:150,oignon:50,avocat:75|Saisis le poulet et les légumes en lamelles.;Garnis les tortillas avec l'avocat.
omelette|Omelette épinards et feta|m|15|oeuf:165,epinard:120,feta:30,painc:80,tomate:100|Fais tomber les épinards.;Verse les œufs battus et la feta.;Sers avec le pain et les tomates.
saladthon|Salade de quinoa au thon|m|15|quinoa:75,thon:120,tomate:150,concombre:150,huile:12|Cuis le quinoa, laisse tiédir.;Mélange avec le thon, les légumes et l'huile.
couscous|Couscous pois chiches et légumes|m|25|semoule:75,pchiche:160,carotte:120,courgette:150,huile:12|Cuis les légumes 15 minutes dans un peu d'eau.;Ajoute les pois chiches.;Sers sur la semoule.
porcpdt|Filet mignon, carottes et pommes de terre|m|35|porc:150,pdt:300,carotte:180,huile:10|Dore la viande sur toutes les faces.;Ajoute les légumes, couvre et cuis 25 minutes.
bowlp|Bol quinoa, pois chiches et avocat|m|15|quinoa:65,pchiche:140,avocat:75,concombre:120,carotte:80|Cuis le quinoa.;Dispose tout dans un bol, assaisonne au citron.
jambpates|Pâtes au jambon et brocoli|m|15|pates:90,jambon:100,brocoli:200,huile:10|Cuis pâtes et brocoli ensemble.;Ajoute le jambon en dés et l'huile.
tomozza|Salade tomate, mozzarella et lentilles|m|25|lentille:75,tomate:200,mozza:80,huile:8|Cuis les lentilles 20 minutes, laisse tiédir.;Ajoute tomates, mozzarella et huile.
tofuchili|Chili végétal au tofu|m|30|tofu:130,hrouge:160,tomate:200,oignon:50,riz:65,huile:6|Émiette et dore le tofu avec l'oignon.;Ajoute tomates et haricots, mijote 15 minutes.;Sers avec le riz.
skyrs|Skyr et fruits rouges|s|2|skyr:200,frouge:100|Mélange dans un bol.
pomamande|Pomme et amandes|s|1|pomme:150,amande:20|À emporter partout.
bananepc|Banane et beurre de cacahuète|s|2|banane:120,pcaca:15|Tartine la banane.
fbcompote|Fromage blanc et compote|s|2|fblanc:180,compote:100|Mélange dans un bol.
ysojag|Yaourt de soja et graines|s|2|ysoja:200,graine:12,banane:60|Mélange dans un bol.
compgraine|Compote et graines de courge|s|1|compote:150,graine:20|Parsème les graines sur la compote.
`.trim().split('\n').map(l=>{const[id,n,t,mn,i,h]=l.split('|');return{id,n,t,mn:+mn,i:i.split(',').map(x=>{const[f,g]=x.split(':');return[f,+g]}),h:h.split(';')}});
const ML=Object.fromEntries(MEAL.map(m=>[m.id,m]));
const DIET={tout:['Je mange de tout','Viande, poisson, œufs, lait',''],pesc:['Sans viande','Avec poisson, œufs et lait','m'],vege:['Végétarien','Ni viande ni poisson','mf'],vegan:['Végétalien','Aucun produit animal','mflo']};
const AVOID={c:'Porc',g:'Gluten',l:'Lait',o:'Œufs',f:'Poisson',n:'Fruits à coque',a:'Arachides',s:'Soja'};
const JOB=['Plutôt assis','Souvent debout ou en déplacement','Physique'];
const SLOT={b:"Petit-déjeuner",d:'Déjeuner',s:'Collation',n:'Dîner'};

// ---------- Besoins par jour ----------
// Repos : formule de Mifflin-St Jeor. Puis quotidien, séances prévues, sports déclarés et objectif.
function needs(p=S.profile,w=kg()){const base=10*w+6.25*p.taille-5*p.age+({h:5,f:-161}[p.sex]??-78),life=base*[1.35,1.5,1.7][p.job];
const sp=Object.values(p.sports||{}).reduce((a,b)=>a+b,0),sport=([3,4.5,6][p.eff]*w*p.min/60*p.freq+5*w*.75*sp)/7,keep=life+sport,bmi=imc(p,w);
let f={muscle:1.1,perte:.85,forme:1,endu:1}[p.goal],why='';if(p.goal==='perte'&&bmi<20){f=1;why='Ton poids est déjà bas pour ta taille : pas de réduction proposée.'}if(bmi<18.5){f=Math.max(f,1.1);why="Ton IMC est bas : le calcul vise une légère prise de poids. Parles-en à un médecin."}
const floor=Math.max(base,p.sex==='h'?1500:1300);let k=keep*f;if(k<floor){k=floor;why=why||'Le total reste au-dessus de tes besoins au repos.'}k=Math.round((k+(S.kadj||0))/10)*10;if(k<floor)k=Math.ceil(floor/10)*10;
const ref=bmi>27?27*(p.taille/100)**2:w,P=Math.round(ref*{muscle:1.8,perte:1.7,forme:1.4,endu:1.5}[p.goal]),L=Math.round(k*.3/9),G=Math.round((k-P*4-L*9)/4);
return{base:Math.round(base),life:Math.round(life-base),sport:Math.round(sport),keep:Math.round(keep),goal:Math.round(keep*f-keep),floor,k,P,G,L,why}}
const fed=p=>p&&p.sex&&p.job!=null&&p.diet&&p.nmeal;

// ---------- Repas ----------
const mok=m=>{const p=S.profile,no=DIET[p.diet][2]+(p.avoid||[]).join('');return!m.i.some(([f])=>[...FOOD[f].x].some(x=>no.includes(x)))&&!(S.noMeal||[]).includes(m.id)};
const mpool=t=>MEAL.filter(m=>m.t===t&&mok(m));
const SH4={b:.25,d:.35,s:.1,n:.3},SH3={b:.27,d:.4,n:.33};
const nut=l=>l.reduce((a,[f,g])=>{const x=FOOD[f];a.k+=x.k*g/100;a.p+=x.p*g/100;a.g+=x.g*g/100;a.l+=x.l*g/100;return a},{k:0,p:0,g:0,l:0});
const CAP={oeuf:220,huile:15,amande:30,pcaca:30,graine:30,avocat:150,feta:50,mozza:125,pomme:300,banane:240,skyr:400,hrouge:250,pchiche:250,coco:100,jambon:150},STARCH=['avoine','painc','riz','pates','quinoa','semoule','tortilla','pdt','patate','lentille'];
// Agrandit la recette jusqu'aux calories visées ; viande, œufs, huile... sont plafonnés et le féculent complète.
function portion(m,k){const q=k/nut(m.i).k,cap=f=>CAP[f]||(FOOD[f].r==='v'||f==='tofu'?220:f==='thon'?160:FOOD[f].k<45&&FOOD[f].r==='f'?350:1e9);let l=m.i.map(([f,g])=>[f,Math.min(g*q,cap(f))]);const st=l.find(([f])=>STARCH.includes(f));if(st){st[1]+=Math.max(0,k-nut(l).k)/FOOD[st[0]].k*100;const max=['pdt','patate'].includes(st[0])?600:200;if(st[1]>max){const more=(st[1]-max)*FOOD[st[0]].k/100;st[1]=max;if(more>60){const x=['painc','riz','patate'].find(f=>f!==st[0]&&![...FOOD[f].x].some(c=>(S.profile.avoid||[]).includes(c)));l.push([x,more/FOOD[x].k*100])}else st[1]+=more/FOOD[st[0]].k*100}}
return l.map(([f,g])=>{const u=FOOD[f].u,h=f==='oeuf'||f==='tortilla'?1:2;return[f,u?Math.max(1,Math.round(g/u*h))/h*u:g<20?Math.max(2,Math.round(g)):Math.round(g/5)*5]})}
const thrift=(l,cut,min)=>{if(!cut)return l;const c=m=>costs(m.i)/nut(m.i).k;return[...l].sort((a,b)=>c(a)-c(b)).slice(0,Math.max(min,Math.ceil(l.length*(1-cut/10))))};
function menu(d,cut=0){const p=S.profile,t=needs().k,sh=p.nmeal===4?SH4:SH3,w=wkOf(d),i=dow(D(d)),used=new Set();return Object.keys(sh).map(s=>{const ty=s==='d'||s==='n'?'m':s,l=thrift(mpool(ty),cut,{m:4,b:2,s:1}[ty]).map(m=>[hash(w+m.id),m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);if(!l.length)return null;
let m=ty==='m'?l[(i*2+(s==='n'?1:0))%l.length]:l[i%l.length];if(used.has(m.id))m=l.find(x=>!used.has(x.id))||m;const sw=S.meals?.[d+'|'+s];if(sw&&ML[sw]&&mok(ML[sw]))m=ML[sw];used.add(m.id);const q=portion(m,t*sh[s]);return{s,m,q,n:nut(q)}}).filter(Boolean)}
const qty=(f,g)=>{const u=FOOD[f].u;if(u){const n=Math.round(g/u*2)/2;return n===.5?'½':fr(n)}return f==='huile'?Math.max(1,Math.round(g/5))+' c. à café':g>=1000?fr(g/1000)+' kg':Math.round(g)+' g'};
function plate(m){const t=m.i.filter(([f])=>f!=='huile').map(([f,g])=>[FOOD[f].c,Math.sqrt(g)]),z=t.reduce((a,b)=>a+b[1],0);let a=-1.6;const P=r=>[30+22*Math.cos(r),30+22*Math.sin(r)].map(n=>n.toFixed(1)).join(' ');return`<svg class="fig" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="light-dark(#fff,#4a404a)"/><circle cx="30" cy="30" r="28" fill="none" stroke="var(--line)" stroke-width="2"/>${t.map(([c,s])=>{const b=a+s/z*Math.PI*2,o=`<path d="M30 30L${P(a)}A22 22 0 ${b-a>Math.PI?1:0} 1 ${P(b)}Z" fill="${c}" stroke="light-dark(#fff,#4a404a)" stroke-width="2" stroke-linejoin="round"/>`;a=b;return o}).join('')}</svg>`}
function cart(){const L=S.list||{from:today(),days:3,done:[]},o={};for(let i=0;i<L.days;i++)for(const x of day(add(L.from,i)))for(const[f,g]of x.q)o[f]=(o[f]||0)+g*(S.profile.pers||1);return{L,o}}
const buy=(f,g)=>{const u=FOOD[f].u;return u?Math.ceil(g/u-.01)+(f==='oeuf'?'':' pièce'+(Math.ceil(g/u-.01)>1?'s':'')):f==='huile'?Math.ceil(g/10)*10+' ml':f==='lait'||f==='bsoja'?(g>=1000?fr(Math.ceil(g/100)/10)+' l':Math.ceil(g/50)*50+' ml'):g>=1000?fr(Math.ceil(g/100)/10)+' kg':Math.ceil(g/10)*10+' g'};

// ---------- Écran Repas ----------
let fday=null,ftab='repas';
const eat=d=>S.eat?.[d]||{ok:[],plus:0};
const eaten=d=>{const e=eat(d);return Math.round(day(d).filter(x=>e.ok.includes(x.s)).reduce((a,x)=>a+(e.k?.[x.s]??x.n.k),0)+e.plus)};
function repas(){if(!fed(S.profile))return`<main><section class="fld hero">${lanes}<h1 style="font-size:40px">Bien manger pour ton objectif</h1><p style="margin:10px 0 16px">Trois questions de plus, et l'application calcule tes calories par jour, propose tes repas et prépare ta liste de courses.</p><button class="go y" data-a="fillfood">Compléter mon profil</button></section></main>`;
const tabs=seg('ftab',[['repas','Mes repas'],['courses','Mes courses']],ftab);if(ftab==='courses')return courses(tabs);
const d=fday||today(),N=needs(),l=day(d),e=eat(d),k=eaten(d),z=l.reduce((a,x)=>({k:a.k+x.n.k,p:a.p+x.n.p,g:a.g+x.n.g,l:a.l+x.n.l}),{k:0,p:0,g:0,l:0}),w=wkOf(d),left=N.k-k;
return`<main><section class="fld hero">${lanes}${tabs}<div class="row sp" style="align-items:end;margin-top:16px"><span><b class="big" style="font-size:64px;display:block">${fr(k,0)}</b>kcal mangées</span><span style="text-align:right"><b class="big" style="font-size:30px;display:block">${fr(Math.abs(left),0)}</b>${left>=0?'kcal restantes':'kcal au-dessus'}</span></div><div class="bar" style="background:#00000030;height:10px;margin:12px 0 8px"><i style="background:var(--yel);width:${Math.min(100,k/N.k*100)}%"></i></div><div class="row sp"><span>Objectif : ${fr(N.k,0)} kcal par jour</span><button data-a="kinfo" style="font-weight:700;text-decoration:underline">Mon calcul</button></div></section>
<div class="pad"><div class="wk">${DN.map((n,i)=>{const x=add(w,i);return`<div class="${x===today()?'t':''}">${n.slice(0,3)}<button class="dd" data-a="fday" data-v="${x}" aria-pressed="${x===d}" aria-label="${fdate(x)}">${D(x).getDate()}</button></div>`}).join('')}</div>
<h2>${d===today()?"Repas d'aujourd'hui":'Repas du '+fdate(d)}</h2><div>${l.map(x=>`<div class="ml"><button data-a="meal" data-s="${x.s}" data-d="${d}"><span class="pl">${plate(x.m)}</span><span><span class="mut sm">${SLOT[x.s]}</span><b>${x.m.n}</b><span class="mut sm">${fr(x.n.k,0)} kcal · ≈ ${eur(costs(x.q))}</span></span></button><button class="ck" data-a="ate" data-s="${x.s}" data-d="${d}" aria-pressed="${e.ok.includes(x.s)}" aria-label="Mangé : ${x.m.n}">${ic('ok')}</button></div>`).join('')||'<p class="mut">Aucun repas possible avec ces exclusions.</p>'}</div>
<div class="row sp"><span>Autres aliments : <b>${fr(e.plus,0)} kcal</b></span><button class="lk" data-a="plus" data-d="${d}">Modifier</button></div>
<h2>Équilibre du menu</h2>${[['Protéines',z.p,N.P],['Glucides',z.g,N.G],['Lipides',z.l,N.L]].map(([n,a,b])=>`<div><div class="row sp"><b style="font-weight:600">${n}</b><span class="mut">${Math.round(a)} g prévus, repère ${b} g</span></div><div class="bar" style="margin-top:5px"><i style="width:${Math.min(100,a/b*100)}%"></i></div></div>`).join('')}
${z.p<N.P*.85?'<p class="note">Ce menu est un peu court en protéines. Remplace un repas ou ajoute un aliment riche en protéines.</p>':''}<p class="mut sm">Portions pour une personne, aliments pesés crus. Valeurs moyennes, à titre indicatif.</p></div></main>`}
const kinfo=()=>{const n=needs(),r=[['Ton corps au repos',n.base],['Tes activités du quotidien',n.life],['Tes séances et tes sports',n.sport],['Ajustement pour ton objectif',n.k-n.keep]];return top_('Mes calories par jour')+`<p><b class="big" style="font-size:56px">${fr(n.k,0)}</b> kcal</p><div>${r.map(([a,b])=>`<div class="row sp" style="border-bottom:1px solid var(--line);padding:10px 0"><span>${a}</span><b>${b>0?'+ ':b<0?'− ':''}${fr(Math.abs(b),0)}</b></div>`).join('')}</div>${n.why?`<p class="note">${n.why}</p>`:''}<div class="tl"><div><b class="big">${n.P} g</b><span>protéines</span></div><div><b class="big">${n.G} g</b><span>glucides</span></div><div><b class="big">${n.L} g</b><span>lipides</span></div></div><div class="row sp"><b>Ajuster</b><span class="row"><button class="x" data-a="kadj" data-v="-50" aria-label="Moins 50 kcal">−</button><b>${S.kadj>0?'+ ':S.kadj<0?'− ':''}${Math.abs(S.kadj||0)} kcal</b><button class="x" data-a="kadj" data-v="50" aria-label="Plus 50 kcal">+</button></span></div><p class="mut sm">C'est une estimation, l'écart réel peut dépasser 10 %. Suis ton poids 2 à 3 semaines, puis ajuste. En cas de grossesse, de maladie ou de trouble alimentaire, demande conseil à un médecin ou à un diététicien.</p>`};
const mealS=(s,d)=>()=>{const x=day(d).find(y=>y.s===s),m=x.m,l=mpool(m.t).filter(y=>y.id!==m.id);return top_(m.n)+`<div style="height:190px">${plate(m)}</div><div class="tl"><div><b class="big">${fr(x.n.k,0)}</b><span>kcal</span></div><div><b class="big">${Math.round(x.n.p)} g</b><span>protéines</span></div><div><b class="big">${m.mn}</b><span>minutes</span></div></div><h3>Ingrédients</h3><div>${x.q.map(([f,g])=>`<div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line)"><span>${FOOD[f].n}</span><b>${qty(f,g)}</b></div>`).join('')}</div><h3>Préparation</h3><ol style="margin:0;padding-left:20px">${m.h.map(h=>`<li>${h}</li>`).join('')}</ol>${l.length?`<h3>Remplacer par</h3><div>${l.map(y=>`<button class="ex" style="grid-template-columns:60px minmax(0,1fr) auto" data-a="setmeal" data-s="${s}" data-d="${d}" data-id="${y.id}"><span style="height:56px">${plate(y)}</span><span><b>${y.n}</b><span class="mut sm">${y.mn} min</span></span><span class="mut">${ic('swap')}</span></button>`).join('')}</div>`:''}`};

/* Sushmita Bishwas — portfolio interactions */
{
const C={resort:{t:"Resort & print dresses",s:"D2C womenswear",cover:"w03"},occasion:{t:"Occasion & ethnic",s:"Embellishment, Indianwear",cover:"w07"},whites:{t:"Whites & surface craft",s:"Export, embroidery",cover:"w18"},kids:{t:"Kidswear",s:"Appliqué, embroidery",cover:"w22"},shirts:{t:"Shirts & layers",s:"Shirting, outerwear",cover:"w26"}};
const L=[
["Marigold Tiered Maxi","resort",["w03","w01"],["Front","Back"],"A cotton floral maxi with a shirred waist, three tiers and a criss-cross tie back that keeps it adjustable without zips.",["Tiered skirt","Shirring & smocking","Tie & bow details","Open back"]],
["Hibiscus One-Shoulder Drape","resort",["w08","w04"],["Front","Back"],"A satin-feel print midi. A bias drape wraps from one shoulder across the bodice, with a smocked back panel for fit.",["Draping","Asymmetric neckline","Shirring & smocking","Print placement"]],
["Indigo Block-Print Halter Dress","resort",["w05"],["Back"],"A block-print midi with a gathered halter neck and waist cut-outs held by a ring detail.",["Halter neck","Cut-outs","Hardware trims","Print placement"]],
["Indigo Block-Print Co-ord","resort",["w02"],["Back"],"The same print developed into a two-piece set: a halter crop top over an elasticated midi skirt.",["Co-ord set","Halter neck","Elasticated waist","Range building"]],
["Lilac Leaf Twist-Halter Dress","resort",["w09"],["Front"],"A tropical leaf print with a twist-front bodice and tie halter, falling to a fluid midi length.",["Halter neck","Twist & knot front","Print placement"]],
["Zebra Flute-Sleeve Mini","resort",["w10"],["Front"],"A high-neck printed mini with contrast black flute cuffs and a ruffled hem.",["Ruffles & flounces","Colour blocking","Sleeve development"]],
["Polka Open-Back Mini — two colourways","resort",["w12","w14"],["Black","White"],"One block developed in two colourways: bishop sleeves, an elasticated waist and a keyhole back closed with a bow.",["Open back","Tie & bow details","Colourway development","Sleeve development"]],
["Polka Strapless Midi","resort",["w13"],["Front"],"A strapless midi with a structured bodice and a full A-line skirt.",["Strapless bodice","A-line silhouette"]],
["Garden Floral Bow-Back Sundress","resort",["w16"],["Back"],"A floral sundress with rope halter straps and a bow-tied open back.",["Open back","Tie & bow details","Halter neck"]],
["Paisley Cascade Ruffle Dress","resort",["w19"],["Front"],"A georgette paisley slip dress with a cascading centre ruffle and a high-low hem.",["Ruffles & flounces","High-low hem","Bias & fluid fabrics"]],
["Sequin Bloom Bustier & Beaded Drape","occasion",["w11","w07","w06"],["Full look","Detail","Back"],"An occasion set with a hand-sequinned floral bustier, a black skirt and a beaded net drape across the body.",["Sequin & bead embellishment","Draping","Hand work","Indo-western"]],
["Teal Straight Kurta","occasion",["w20"],["Front"],"A cotton straight kurta with a mandarin collar, a full button placket, side slits and a geometric thread-embroidered yoke.",["Thread embroidery","Indianwear","Plackets & collars"]],
["Smocked Check Peasant Blouse","whites",["w15","w17"],["Front","Back"],"A dobby-check cotton blouse with a hand-smocked yoke, balloon sleeves and a tasselled tie neck.",["Shirring & smocking","Hand work","Sleeve development","Trims & tassels"]],
["Broderie Collar Crop Blouse","whites",["w18"],["Front"],"A white crop blouse with an oversized scalloped broderie collar, beadwork and an elasticated hem.",["Schiffli & cutwork","Sequin & bead embellishment","Plackets & collars"]],
["Schiffli Pin-Tuck Slip Maxi","whites",["w24"],["Front"],"A white cotton slip maxi with pin-tucked panels, lace insertions and embroidered bodice detail.",["Schiffli & cutwork","Pin-tucks","Export finishing"]],
["Scallop-Hem Cotton Trousers","whites",["w25"],["Front"],"Elastic-waist cotton trousers finished with a scalloped eyelet hem.",["Schiffli & cutwork","Elasticated waist","Export finishing"]],
["Leaf Appliqué Development","whites",["w21"],["Sample"],"Surface development on the hoop: leaf motifs worked in appliqué and outline embroidery before going to production.",["Appliqué","Thread embroidery","Sampling"]],
["Cherry Denim Frock","kids",["w22"],["Front"],"A girls' chambray frock with flutter sleeves, a gathered yoke, patch pockets and scattered cherry embroidery.",["Thread embroidery","Ruffles & flounces","Kidswear fit"]],
["Rainbow Unicorn Dress","kids",["w23"],["Front"],"A girls' A-line dress pieced from rainbow stripe panels, with a unicorn appliqué and embroidered details.",["Appliqué","Panelling","Kidswear fit"]],
["Patchwork Flower Overshirt","shirts",["w26"],["Front"],"A boxy overshirt with a checked grid and flower motifs.",["Shirt construction","Plackets & collars","Print placement"]],
["Waffle-Texture Cotton Shirt","shirts",["w27"],["Front"],"A white textured cotton shirt with a patch pocket and a clean button front.",["Shirt construction","Plackets & collars","Textured fabrics"]],
["Studded Maroon Shirt-Jacket","shirts",["w28"],["Front"],"A brushed maroon shirt-jacket with metal eyelet studs and a patch pocket.",["Shirt construction","Hardware trims","Outerwear"]]
].map((a,i)=>({id:i,t:a[0],c:a[1],im:a[2],vw:a[3],d:a[4],tg:a[5]}));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cat="all",tech="";
$("#nStyles").textContent=L.length;
$("#cats").innerHTML=Object.entries(C).map(([k,v])=>`<button class="cat" data-c="${k}"><img src="img/${v.cover}.jpg" alt="" loading="lazy"><div><h3>${v.t}</h3><small>${v.s} · ${L.filter(x=>x.c==k).length} styles</small></div></button>`).join("");
const chips=[["all","All work"],...Object.entries(C).map(([k,v])=>[k,v.t])];
$("#chips").innerHTML=chips.map(([k,t])=>`<button class="chip" data-c="${k}" aria-pressed="false">${t}</button>`).join("");
function render(){
 document.querySelectorAll(".chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c==cat));
 const r=L.filter(x=>(cat=="all"||x.c==cat)&&(!tech||x.tg.includes(tech)));
 $("#count").innerHTML=`${r.length} of ${L.length} styles`+(tech?` · showing <b>${esc(tech)}</b> <button id="clr" class="chip" style="min-height:32px;padding:0 12px">Clear</button>`:"");
 $("#grid").innerHTML=r.length?r.map((x,k)=>`<button class="card" style="--d:${Math.min(k,12)*0.06}s" data-i="${x.id}"><div class="ph"><img src="img/${x.im[0]}.jpg" alt="${esc(x.t)}" loading="lazy"><span class="n">${C[x.c].t}</span>${x.im.length>1?`<span class="v">${x.im.length} views</span>`:""}</div><h3>${esc(x.t)}</h3><p>${esc(x.tg.slice(0,3).join(" · "))}</p></button>`).join(""):`<p class="empty">No styles match that filter.</p>`;
}
function go(c,t){cat=c;tech=t||"";render();$("#lookbook").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
$("#cats").addEventListener("click",e=>{const b=e.target.closest(".cat");if(b)go(b.dataset.c)});
$("#chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b){cat=b.dataset.c;tech="";render()}});
$("#count").addEventListener("click",e=>{if(e.target.id=="clr"){tech="";render()}});
const groups={"Construction":["Tiered skirt","Shirring & smocking","Draping","Halter neck","Cut-outs","Open back","Strapless bodice","Twist & knot front","Sleeve development","Plackets & collars","Shirt construction","Pin-tucks","Panelling","High-low hem","Elasticated waist"],"Surface & embellishment":["Sequin & bead embellishment","Hand work","Thread embroidery","Schiffli & cutwork","Appliqué","Trims & tassels","Hardware trims","Ruffles & flounces"],"Range & product":["Print placement","Colourway development","Co-ord set","Range building","Colour blocking","Indianwear","Indo-western","Kidswear fit","Export finishing","Sampling","Outerwear"]};
$("#capgrid").innerHTML=Object.entries(groups).map(([g,ts])=>`<div class="cap"><h3>${g}</h3><ul>${ts.map(t=>[t,L.filter(x=>x.tg.includes(t)).length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<li><button data-t="${esc(t)}">${esc(t)}</button><span>${n} ${n>1?"styles":"style"}</span></li>`).join("")}</ul></div>`).join("");
$("#capgrid").addEventListener("click",e=>{const b=e.target.closest("button[data-t]");if(b)go("all",b.dataset.t)});
const dlg=$("#dlg");let cur=null;
function open(id,all){
 const r=all?L:L.filter(x=>(cat=="all"||x.c==cat)&&(!tech||x.tg.includes(tech)));
 cur={list:r,pos:r.findIndex(x=>x.id==id)};show();
 if(!dlg.open)dlg.showModal();
}
function show(){
 const x=cur.list[cur.pos];
 $("#li").innerHTML=x.im.map((m,k)=>`<img id="v${k}" src="img/${m}.jpg" alt="${esc(x.t)}, ${esc(x.vw[k])}">`).join("");
 $("#lt").innerHTML=`<div class="meta">${C[x.c].t} · ${cur.pos+1} of ${cur.list.length}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>${x.im.length>1?`<div class="thumbs">${x.im.map((m,k)=>`<button data-k="${k}" aria-current="${k==0}" aria-label="${esc(x.vw[k])}"><img src="img/${m}.jpg" alt=""></button>`).join("")}</div>`:""}<div class="tags">${x.tg.map(t=>`<span>${esc(t)}</span>`).join("")}</div><div class="nav"><button data-a="-1">Previous</button><button data-a="1">Next</button><button data-a="x">Close</button></div>`;
 $("#li").scrollLeft=0;
}
$("#grid").addEventListener("click",e=>{const b=e.target.closest(".card");if(b)open(+b.dataset.i)});
$("#lt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.k!=null){$("#v"+b.dataset.k).scrollIntoView({block:"nearest",inline:"start"});document.querySelectorAll(".thumbs button").forEach(t=>t.setAttribute("aria-current",t==b))}
 else if(b.dataset.a=="x")dlg.close();
 else if(b.dataset.a){cur.pos=(cur.pos+ +b.dataset.a+cur.list.length)%cur.list.length;show()}});
dlg.addEventListener("click",e=>{if(e.target==dlg)dlg.close()});
dlg.addEventListener("keydown",e=>{if(e.key=="ArrowRight"||e.key=="ArrowLeft"){cur.pos=(cur.pos+(e.key=="ArrowRight"?1:-1)+cur.list.length)%cur.list.length;show()}});
$("#f").addEventListener("submit",e=>{e.preventDefault();const f=e.target;const n=$("#fn").value;const body=`Name: ${n}\nEmail: ${$("#fe").value}\nCompany: ${$("#fb").value}\nEnquiry: ${$("#ft").value}\n\n${$("#fm").value}`;const sub=`Portfolio enquiry — ${$("#ft").value}`;const ml=`mailto:sushmitabiwhwas@gmail.com?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`,wa=`https://wa.me/919517068095?text=${encodeURIComponent(sub+"\n\n"+body)}`;f.innerHTML=`<div class="done"><b>Thank you, ${esc(n)}.</b> Choose how to send it: <p style="margin:12px 0 0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="${ml}">Send by email</a><a class="btn ghost" href="${wa}" target="_blank" rel="noopener">Send on WhatsApp</a></p><p style="margin:10px 0 0;font-size:14px;opacity:.8">Or write to sushmitabiwhwas@gmail.com · I reply within 2–3 working days.</p></div>`});
render();
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const mark=(sel,stag)=>document.querySelectorAll(sel).forEach((el,i)=>{el.classList.add("rv");if(stag)el.style.setProperty("--d",(i%6)*stag+"s")});
mark("section .head,#about .wrap>div,#experience h2,#experience .kick,#contact .wrap>div,#contact form");
mark(".cat",.08);mark(".job",.1);mark(".aw",.08);mark(".cap",.12);mark(".skills span",.03);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
const stats=[...document.querySelectorAll(".stats b")];
const tgt=stats.map(b=>{const m=b.textContent.match(/(\d+)(.*)/);return m?[+m[1],m[2]]:null});
if(!rm){stats.forEach((b,i)=>{if(tgt[i])b.textContent="0"+tgt[i][1]});
 setTimeout(()=>{const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1400),e=1-(1-p)**3;stats.forEach((b,i)=>{if(tgt[i])b.textContent=Math.round(tgt[i][0]*e)+tgt[i][1]});if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)},document.documentElement.classList.contains("loading")?2600:900)}
const nav=document.querySelector("nav"),bar=$("#progress"),links=[...document.querySelectorAll("nav .links a")];
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;nav.classList.toggle("sc",y>20);bar.style.transform=`scaleX(${h>0?y/h:0})`;
 let cur="";for(const a of links){const s=document.querySelector(a.getAttribute("href"));if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=a}links.forEach(a=>a.classList.toggle("on",a==cur))};
addEventListener("scroll",onScroll,{passive:true});onScroll();
const F=[[10,"w11"],[1,"w08"],[0,"w03"],[13,"w18"],[6,"w14"],[17,"w22"],[5,"w10"]];
const strip=$("#strip");
strip.innerHTML=F.map(([i,im],k)=>`<button class="slide" data-i="${i}"><div class="ph"><img src="img/${im}.jpg" alt="${esc(L[i].t)}" loading="lazy" data-px=".08"><span class="no">${k+1}</span></div><h3>${esc(L[i].t)}</h3><small>${C[L[i].c].t}</small></button>`).join("");
strip.addEventListener("click",e=>{const b=e.target.closest(".slide");if(b)open(+b.dataset.i,true)});
const step=d=>{const w=strip.querySelector(".slide").offsetWidth+20;strip.scrollBy({left:d*w,behavior:rm?"auto":"smooth"})};
$("#sp").onclick=()=>step(-1);$("#sn").onclick=()=>step(1);
strip.addEventListener("keydown",e=>{if(e.key=="ArrowRight")step(1);if(e.key=="ArrowLeft")step(-1)});
const trk=()=>{const m=strip.scrollWidth-strip.clientWidth;$("#st").style.transform=`translateX(${m>0?strip.scrollLeft/m*233:0}%)`};
strip.addEventListener("scroll",trk,{passive:true});trk();
document.querySelectorAll(".cat img").forEach(i=>i.dataset.px=".06");
const pf=document.querySelector(".portrait");
const px=()=>{if(rm)return;const vh=innerHeight;
 document.querySelectorAll("[data-px]").forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const c=(r.top+r.height/2-vh/2)/vh;el.style.transform=`translateY(${(c*-100*el.dataset.px).toFixed(2)}%) scale(1.12)`});
 if(pf&&scrollY<vh)pf.style.transform=`translateY(${scrollY*.12}px)`};
addEventListener("scroll",()=>requestAnimationFrame(px),{passive:true});px();
if(matchMedia("(pointer:fine)").matches&&!rm){const cu=$("#cur");let x=0,y=0,cx=0,cy=0;
 addEventListener("mousemove",e=>{x=e.clientX;y=e.clientY;cu.classList.add("on")});
 document.addEventListener("mouseleave",()=>cu.classList.remove("on"));
 document.addEventListener("mouseover",e=>cu.classList.toggle("big",!!e.target.closest(".card,.slide,.cat")));
 const loop=()=>{cx+=(x-cx)*.2;cy+=(y-cy)*.2;cu.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};loop()}
const ld=$("#loader");
if(ld){const go2=()=>{ld.classList.add("out");document.documentElement.classList.remove("loading");setTimeout(()=>ld.remove(),1100)};
 if(rm)go2();else{const t0=Date.now();const fin=()=>setTimeout(go2,Math.max(0,1700-(Date.now()-t0)));document.readyState=="complete"?fin():addEventListener("load",fin);setTimeout(go2,3500)}}
}

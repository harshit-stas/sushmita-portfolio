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
const groups={"Construction":["Tiered skirt","Shirring & smocking","Draping","Halter neck","Cut-outs","Open back","Strapless bodice","Twist & knot front","Sleeve development","Plackets & collars","Shirt construction","Pin-tucks","Panelling","High-low hem","Elasticated waist"],"Surface & embellishment":["Sequin & bead embellishment","Hand work","Thread embroidery","Schiffli & cutwork","Appliqué","Trims & tassels","Hardware trims","Ruffles & flounces"],"Range & product":["Print placement","Colourway development","Co-ord set","Range building","Colour blocking","Indianwear","Indo-western","Kidswear fit","Export finishing","Sampling","Outerwear"]};

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cat="all",tech="";
const featured=[10,1,0];
const featuredGrid=$("#featuredGrid");
featuredGrid.innerHTML=featured.map((id,i)=>{const x=L[id];return `<button class="featured-project" data-id="${id}" aria-label="View ${esc(x.t)}"><span class="featured-image"><img src="img/${x.im[0]}.jpg" alt="${esc(x.t)}" loading="lazy"><span class="project-number">0${i+1} / SELECTED</span></span><span class="featured-caption"><strong>${esc(x.t)}</strong><small>${C[x.c].t}</small></span></button>`}).join("");
$("#catalogTotal").textContent=`${L.length} pieces · ${Object.keys(C).length} categories`;
$("#cats").innerHTML=Object.entries(C).map(([k,v])=>`<button class="category-button" data-c="${k}" aria-pressed="false"><img src="img/${v.cover}.jpg" alt="${esc(v.t)}" loading="lazy"><strong>${esc(v.t)}</strong><small>${esc(v.s)} · ${L.filter(x=>x.c===k).length} pieces</small></button>`).join("");
$("#chips").innerHTML=[["all","All work"],...Object.entries(C).map(([k,v])=>[k,v.t])].map(([k,t])=>`<button class="chip" data-c="${k}" aria-pressed="${k==="all"}">${esc(t)}</button>`).join("");
function render(){
 const results=L.filter(x=>(cat==="all"||x.c===cat)&&(!tech||x.tg.includes(tech)));
 document.querySelectorAll(".chip").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===cat)));
 document.querySelectorAll(".category-button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===cat)));
 $("#count").textContent=`${results.length} of ${L.length} pieces${tech?` · ${tech}`:""}`;
 $("#grid").innerHTML=results.length?results.map(x=>`<button class="project-card" data-id="${x.id}" aria-label="View ${esc(x.t)}"><span class="project-image"><img src="img/${x.im[0]}.jpg" alt="${esc(x.t)}" loading="lazy"><span class="project-number">${String(x.id+1).padStart(2,"0")}</span></span><h3>${esc(x.t)}</h3><p>${esc(C[x.c].t)} · ${esc(x.tg.slice(0,2).join(" / "))}</p></button>`).join(""):`<p class="empty">No pieces match this selection.</p>`;
}
function go(c,t=""){cat=c;tech=t;render();$("#work").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
$("#cats").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b)go(b.dataset.c)});
$("#chips").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b)go(b.dataset.c)});
$("#capgrid").innerHTML=Object.entries(groups).map(([g,ts])=>`<div class="capability-group"><h3>${esc(g)}</h3><ul>${ts.map(t=>[t,L.filter(x=>x.tg.includes(t)).length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<li><button data-t="${esc(t)}">${esc(t)}</button><span>${n} ${n===1?"piece":"pieces"}</span></li>`).join("")}</ul></div>`).join("");
$("#capgrid").addEventListener("click",e=>{const b=e.target.closest("button[data-t]");if(b)go("all",b.dataset.t)});
const dlg=$("#dlg"),images=$("#li"),info=$("#lt");let current={list:[],pos:0};
function openProject(id){current={list:L,pos:L.findIndex(x=>x.id===Number(id))};if(current.pos<0)return;showProject();if(!dlg.open)dlg.showModal()}
function showProject(){const x=current.list[current.pos];images.innerHTML=x.im.map((m,k)=>`<img src="img/${m}.jpg" alt="${esc(x.t)} — ${esc(x.vw[k]||`View ${k+1}`)}" ${k?"loading=\"lazy\"":"fetchpriority=\"high\""}>`).join("");info.innerHTML=`<div class="meta">${esc(C[x.c].t)} · PROJECT ${String(x.id+1).padStart(2,"0")}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>${x.im.length>1?`<div class="dialog-thumbs">${x.im.map((m,k)=>`<button data-view="${k}" aria-current="${k===0}" aria-label="Show ${esc(x.vw[k]||`view ${k+1}`)}"><img src="img/${m}.jpg" alt=""></button>`).join("")}</div>`:""}<div class="dialog-tags">${x.tg.map(t=>`<span>${esc(t)}</span>`).join("")}</div><div class="dialog-nav"><button data-step="-1">← Previous</button><button data-step="1">Next →</button></div>`;images.scrollLeft=0}
$("#grid").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openProject(b.dataset.id)});
featuredGrid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openProject(b.dataset.id)});
info.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.view!==undefined){const k=Number(b.dataset.view);images.children[k]?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"});info.querySelectorAll("[data-view]").forEach(t=>t.setAttribute("aria-current",String(t===b)))}else if(b.dataset.step){current.pos=(current.pos+Number(b.dataset.step)+L.length)%L.length;showProject()}});
$("#dialogClose").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();current.pos=(current.pos+(e.key==="ArrowRight"?1:-1)+L.length)%L.length;showProject()}});
const menu=$("#menuToggle"),nav=$("#siteNav");menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");nav.classList.toggle("open",open)});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation")}});
$("#year").textContent=new Date().getFullYear();
const form=$("#contactForm"),feedback=$("#formFeedback"),submit=form.querySelector("button[type=submit]");
form.addEventListener("submit",async e=>{e.preventDefault();if(!form.reportValidity())return;const payload=Object.fromEntries(new FormData(form).entries());submit.disabled=true;submit.querySelector("span").textContent="Sending…";feedback.textContent="";try{const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||"We couldn't send your enquiry. Please try again.");form.reset();feedback.textContent="Thank you. Your enquiry has been sent successfully.";feedback.dataset.state="success"}catch(err){feedback.textContent=err.message||"Something went wrong. Please email Sushmita directly.";feedback.dataset.state="error"}finally{submit.disabled=false;submit.querySelector("span").textContent="Send enquiry"}});
render();
}

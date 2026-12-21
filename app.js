const T={
ar:{home:"الرئيسية",history:"السجل",tutorial:"طريقة الاستخدام",about:"عن الموقع",privacy:"الخصوصية",title:"حوّل صورتك للينك",drop:"دوس هنا أو اسحب صورة (أقصى حجم 32 ميجا)",up:"جاري الرفع والنشر…",done:"الصورة اتنشرت",copy:"نسخ",copied:"اتنسخ",open:"فتح",share:"مشاركة",del:"حذف",save:"حفظ",all:"حذف الكل",note:"(الصور بتتحذف بعد 3 ايام)",empty:"لسه مفيش صور. ارفع أول صورة من الرئيسية.",notimg:"اختار ملف صورة أقل من 32 ميجا.",fail:"الرفع فشل، جرب تاني",nokey:"الموقع محتاج مفتاح imgbb في config.js",cdel:"هتتشال من السجل، وهتفتح صفحة imgbb تأكد منها الحذف النهائي. نكمل؟",call:"مسح السجل كله؟ اللينكات هتفضل شغالة لحد ما مدتها تخلص.",left:"فاضل {n} ساعة",steps:["افتح الصفحة الرئيسية.","دوس على المربع واختار صورة.","استنى لحد ما اللينك يظهر وانسخه.","من السجل تقدر تحفظ الصورة أو تحذفها."],abt:"موقع بيحول الصور للينكات مباشرة. created by VIPGAMER",prv:"الصور بتترفع على خدمة imgbb وأي حد معاه اللينك يقدر يشوفها، فمترفعش صور خاصة. السجل محفوظ على جهازك بس."},
en:{home:"Home",history:"History",tutorial:"Tutorial",about:"About",privacy:"Privacy",title:"Turn your image into a link",drop:"Click or drop an image here (max 32 MB)",up:"Uploading and publishing…",done:"Image published",copy:"Copy",copied:"Copied",open:"Open",share:"Share",del:"Delete",save:"Save",all:"Delete all",note:"(Images are deleted after 3 days)",empty:"No images yet. Upload one from Home.",notimg:"Choose an image under 32 MB.",fail:"Upload failed, try again",nokey:"Add your imgbb key in config.js",cdel:"Remove from history and open imgbb to confirm permanent deletion?",call:"Clear all history? Links keep working until they expire.",left:"{n} hours left",steps:["Open the Home page.","Click the box and pick an image.","Wait for the link, then copy it.","Use History to save or delete images."],abt:"A site that turns images into direct links. created by VIPGAMER",prv:"Images are uploaded to imgbb and anyone with the link can see them. Do not upload private images. History stays on your device."},
fr:{home:"Accueil",history:"Historique",tutorial:"Tutoriel",about:"À propos",privacy:"Confidentialité",title:"Transformez votre image en lien",drop:"Cliquez ou déposez une image (32 Mo max)",up:"Envoi et publication…",done:"Image publiée",copy:"Copier",copied:"Copié",open:"Ouvrir",share:"Partager",del:"Supprimer",save:"Enregistrer",all:"Tout supprimer",note:"(Les images sont supprimées après 3 jours)",empty:"Aucune image. Envoyez-en une depuis l’accueil.",notimg:"Choisissez une image de moins de 32 Mo.",fail:"Échec de l’envoi, réessayez",nokey:"Ajoutez votre clé imgbb dans config.js",cdel:"Retirer de l’historique et ouvrir imgbb pour confirmer la suppression ?",call:"Effacer tout l’historique ? Les liens restent actifs jusqu’à expiration.",left:"{n} heures restantes",steps:["Ouvrez l’accueil.","Cliquez sur le cadre et choisissez une image.","Attendez le lien puis copiez-le.","Dans l’historique, enregistrez ou supprimez."],abt:"Un site qui transforme les images en liens. created by VIPGAMER",prv:"Les images sont envoyées à imgbb et visibles par toute personne ayant le lien. L’historique reste sur votre appareil."}};
const DAYS3=259200,$=s=>document.querySelector(s),file=location.protocol==="file:";
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get("lang","ar"),t=T[lang]||T.ar;
const pages=["home","history","tutorial","about","privacy"];
const GONE={ar:"الصورة دي مش موجودة أو مدتها خلصت.",en:"This image does not exist or has expired.",fr:"Cette image n’existe pas ou a expiré."};
let page=location.pathname.split("/").pop().replace(".html","");if(page!=="v"&&!pages.includes(page))page="home";
function hist(){let a=[];try{a=JSON.parse(get("hist","[]"))}catch{}return a.filter(x=>x.exp>Date.now())}
const store=a=>set("hist",JSON.stringify(a));
function el(tag,text,cls,click){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(click)e.onclick=click;return e}
function linkRow(u){const r=el("div",0,"row"),i=el("input",0,"link");i.value=u;i.readOnly=true;
const c=el("button",t.copy,"primary",async()=>{try{await navigator.clipboard.writeText(u)}catch{i.select();document.execCommand("copy")}c.textContent=t.copied});
const o=el("a",t.open,"btn");o.href=u;o.target="_blank";o.rel="noopener";r.append(i,c,o);
if(navigator.share)r.append(el("button",t.share,"",()=>navigator.share({url:u}).catch(()=>{})));return r}
async function save(x){try{const b=await(await fetch(x.img)).blob(),a=el("a");a.href=URL.createObjectURL(b);a.download=x.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}catch{window.open(x.img,"_blank")}}
async function upload(f){const s=$("#status"),res=$("#result");res.replaceChildren();if(!f)return;
if(!f.type.startsWith("image/")||f.size>32e6){s.textContent=t.notimg;return}
if(!IMGBB_KEY){s.textContent=t.nokey;return}s.textContent=t.up;
try{const d=new FormData();d.append("image",f);d.append("name",Math.random().toString(36).slice(2,10));
const j=await(await fetch(`https://api.imgbb.com/1/upload?expiration=${DAYS3}&key=${IMGBB_KEY}`,{method:"POST",body:d})).json();
if(!j.success)throw 0;const x={id:j.data.id,url:new URL((file?"v.html":"v")+"?i="+new URL(j.data.url).pathname.slice(1),location.href).href,img:j.data.url,del:j.data.delete_url,name:f.name,exp:Date.now()+DAYS3*1000};
store([x,...hist()]);s.textContent=t.done;res.append(linkRow(x.url))}catch{s.textContent=t.fail}}
const PASTE={ar:["لصق من الحافظة","مفيش صورة في الحافظة، أو المتصفح منع القراءة. جرب Ctrl+V"],en:["Paste from clipboard","No image in clipboard, or access was blocked. Try Ctrl+V"],fr:["Coller depuis le presse-papiers","Aucune image, ou accès refusé. Essayez Ctrl+V"]};
if(!PASTE[lang])lang="ar";
async function pasteClip(){try{for(const item of await navigator.clipboard.read()){const type=item.types.find(x=>x.startsWith("image/"));if(type)return upload(new File([await item.getType(type)],"pasted."+type.split("/")[1],{type}))}}catch{}$("#status").textContent=PASTE[lang][1]}
document.addEventListener("paste",e=>{const f=[...e.clipboardData.files].find(x=>x.type.startsWith("image/"));if(f&&page==="home"){e.preventDefault();upload(f)}});
function render(){const m=$("main");m.replaceChildren();
if(page==="home"){m.innerHTML=`<img class="logo" src="icon.png" alt="img2link"><h1>${t.title}</h1><label id="drop">${t.drop}<input type="file" accept="image/*" hidden></label><p><button id="paste">📋 ${PASTE[lang][0]}</button></p><p id="status" role="status"></p><div id="result"></div>`;
const d=$("#drop");$("#paste").onclick=pasteClip;d.tabIndex=0;d.onkeydown=e=>{if(e.key==="Enter")d.click()};$("#drop input").onchange=e=>{upload(e.target.files[0]);e.target.value=""};
d.ondragover=e=>{e.preventDefault();d.classList.add("over")};d.ondragleave=()=>d.classList.remove("over");d.ondrop=e=>{e.preventDefault();d.classList.remove("over");upload(e.dataTransfer.files[0])}}
else if(page==="history"){const a=hist();store(a);const top=el("div",0,"row");
top.append(el("button",t.all,"bad",()=>{if(confirm(t.call)){store([]);render()}}),el("small",t.note));m.append(el("h1",t.history),top);
if(!a.length)m.append(el("p",t.empty));
a.forEach(x=>{const c=el("div",0,"item"),i=el("img"),b=el("div"),r=el("div",0,"row");i.src=x.img;i.alt=x.name;
r.append(el("button",t.save,"",()=>save(x)),el("button",t.del,"bad",()=>{if(confirm(t.cdel)){window.open(x.del,"_blank");store(hist().filter(y=>y.id!==x.id));render()}}),el("small",t.left.replace("{n}",Math.ceil((x.exp-Date.now())/36e5))));
b.append(linkRow(x.url),r);c.append(i,b);m.append(c)})}
else if(page==="v"){const id=new URLSearchParams(location.search).get("i")||"";const gone=()=>m.replaceChildren(el("p",GONE[lang]||GONE.ar));
if(!/^[\w-]+\/[\w-]+\.\w+$/.test(id))return gone();
const i=el("img"),x={img:"https://i.ibb.co/"+id,name:id.split("/")[1]};i.src=x.img;i.alt=x.name;i.style.maxWidth="100%";i.onerror=gone;
m.append(i,el("p"),el("button",t.save,"primary",()=>save(x)))}
else if(page==="tutorial"){const o=el("ol");t.steps.forEach(s=>o.append(el("li",s)));m.append(el("h1",t.tutorial),o)}
else m.append(el("h1",t[page]),el("p",page==="about"?t.abt:t.prv))}
document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";if(page!=="home")document.title="img2link"+(t[page]?" - "+t[page]:"");
pages.forEach(p=>{const a=el("a",t[p],p===page?"on":"");a.href=file?p+".html":p;$("nav").append(a)});
$("#burger").onclick=()=>$("nav").classList.toggle("open");
$("#lang").value=lang;$("#lang").onchange=e=>{set("lang",e.target.value);location.reload()};
render();

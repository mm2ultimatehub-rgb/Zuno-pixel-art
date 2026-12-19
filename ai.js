(() => {
'use strict';
const $=id=>document.getElementById(id);
let generatedBlob=null,busy=false,previewUrl=null;
const styles={
 classic:'Klasik retro oyun piksel sanatı',
 rpg:'JRPG macera oyunu',
 cozy:'Sıcak pastel ve sevimli',
 fantasy:'Fantastik RPG',
 sci:'Neon bilim kurgu',
 cute:'Sevimli maskot',
 icon:'Oyun envanter ikonu'
};
const C={
 outline:'#202638',ink:'#293044',white:'#f5f1df',skin:'#f0b58b',
 grass:'#70a85b',darkGrass:'#3f754d',leaf:'#65a86b',
 sky:'#75bde5',water:'#4b91b9',night:'#182344',moon:'#f6e7a2',
 gold:'#f2c45e',orange:'#e8894b',red:'#d85b62',pink:'#e99bb8',
 purple:'#9275c5',blue:'#5e87d5',cyan:'#76d7d0',brown:'#946447',
 lightBrown:'#c58b59',gray:'#8796a7',dark:'#39465b'
};
function status(s,error=false){const el=$('aiStatus');el.textContent=s;el.classList.toggle('error',error)}
function setBusy(v){busy=v;$('aiGenerate').disabled=v;$('aiAnalyze').disabled=v;$('aiImport').disabled=v||!generatedBlob;$('aiGenerate').textContent=v?'Hazırlanıyor…':'✦ Piksel oluştur'}
function open(){$('aiOverlay').classList.add('open');$('aiPrompt').focus()}
function close(){if(!busy)$('aiOverlay').classList.remove('open')}
$('aiOpen').addEventListener('click',open);$('aiClose').addEventListener('click',close);
$('aiOverlay').addEventListener('click',e=>{if(e.target===$('aiOverlay'))close()});
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dot(c,x,y,col){rect(c,x,y,1,1,col)}
function ellipse(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(c,x1,y1,x2,y2,col){c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x1+.5,y1+.5);c.lineTo(x2+.5,y2+.5);c.stroke()}
function stars(c){for(const [x,y] of [[7,8],[18,5],[49,9],[57,20],[12,25],[42,27],[31,11]]){dot(c,x,y,C.white);if((x+y)%2)dot(c,x+1,y,C.white)}}
function background(c,p){const night=/gece|night|karanlık|ay ış|yıldız|uzay|space/i.test(p);rect(c,0,0,64,64,night?C.night:C.sky);if(night){stars(c);rect(c,47,8,9,9,C.moon);rect(c,50,6,8,9,C.night)}else{rect(c,48,7,10,10,C.gold);rect(c,46,10,14,4,C.gold);rect(c,51,5,4,14,C.gold)}if(/orman|forest|ağaç|tree|çimen|grass/i.test(p)){rect(c,0,47,64,17,C.grass);rect(c,0,51,64,13,C.darkGrass)}else if(/deniz|okyanus|beach|sahil|su|water/i.test(p)){rect(c,0,47,64,17,C.water);for(let x=3;x<64;x+=12)rect(c,x,51,6,1,C.cyan)}else if(/dağ|mountain|kar|snow/i.test(p)){rect(c,0,49,64,15,C.gray);rect(c,9,26,17,25,C.gray);rect(c,14,20,8,8,C.white);rect(c,35,30,20,21,C.gray);rect(c,41,24,8,8,C.white)}else{rect(c,0,55,64,9,night?C.dark:C.grass)}}
function cat(c){rect(c,20,27,24,23,C.orange);rect(c,19,18,7,12,C.orange);rect(c,20,16,5,8,C.orange);rect(c,37,17,7,12,C.orange);rect(c,39,16,5,8,C.orange);rect(c,23,31,18,14,C.lightBrown);rect(c,25,29,4,4,C.white);rect(c,36,29,4,4,C.white);dot(c,27,31,C.ink);dot(c,37,31,C.ink);rect(c,30,36,4,2,C.pink);line(c,32,38,30,40,C.ink);line(c,32,38,34,40,C.ink);rect(c,42,40,5,4,C.orange);rect(c,45,35,5,9,C.orange);rect(c,43,33,5,5,C.orange);rect(c,24,49,5,7,C.orange);rect(c,36,49,5,7,C.orange)}
function dog(c){rect(c,19,27,27,22,C.lightBrown);rect(c,17,21,9,17,C.brown);rect(c,39,21,9,17,C.brown);rect(c,24,18,17,17,C.lightBrown);rect(c,27,27,4,4,C.white);rect(c,36,27,4,4,C.white);dot(c,29,29,C.ink);dot(c,38,29,C.ink);rect(c,31,34,5,3,C.ink);rect(c,24,48,6,8,C.brown);rect(c,37,48,6,8,C.brown);rect(c,44,39,8,3,C.lightBrown)}
function dragon(c){rect(c,20,27,26,20,C.darkGrass);rect(c,25,19,18,15,C.leaf);rect(c,38,17,12,13,C.leaf);rect(c,46,20,8,7,C.orange);rect(c,47,20,2,2,C.white);dot(c,48,21,C.ink);rect(c,19,29,9,4,C.leaf);rect(c,12,24,13,6,C.darkGrass);rect(c,11,20,6,8,C.leaf);rect(c,24,17,4,5,C.gold);rect(c,33,15,4,6,C.gold);rect(c,24,46,5,10,C.darkGrass);rect(c,39,45,5,11,C.darkGrass);rect(c,23,31,12,9,C.cyan);rect(c,23,31,5,5,C.leaf)}
function knight(c){rect(c,24,18,17,14,C.gray);rect(c,23,15,19,5,C.gold);rect(c,27,23,11,6,C.ink);rect(c,29,24,2,2,C.white);rect(c,36,24,2,2,C.white);rect(c,22,32,21,18,C.blue);rect(c,18,33,7,13,C.gray);rect(c,41,32,7,13,C.gray);rect(c,27,49,6,8,C.dark);rect(c,36,49,6,8,C.dark);rect(c,48,22,4,30,C.gray);rect(c,44,20,12,4,C.gold);rect(c,49,17,3,7,C.gold)}
function sword(c){rect(c,30,8,5,34,C.gray);rect(c,31,9,2,27,C.white);rect(c,24,37,17,4,C.gold);rect(c,31,41,4,13,C.brown);rect(c,30,53,6,4,C.gold)}
function tree(c){rect(c,28,35,9,23,C.brown);rect(c,16,19,32,25,C.leaf);rect(c,21,12,22,18,C.darkGrass);rect(c,25,8,14,15,C.grass);rect(c,18,25,8,8,C.grass);rect(c,39,24,8,8,C.grass)}
function house(c){rect(c,15,29,35,27,C.orange);rect(c,11,24,43,7,C.red);rect(c,17,18,8,8,C.red);rect(c,40,18,8,8,C.red);rect(c,27,40,10,16,C.brown);rect(c,19,34,7,7,C.cyan);rect(c,40,34,7,7,C.cyan);rect(c,29,44,2,2,C.gold)}
function castle(c){rect(c,12,30,40,28,C.gray);rect(c,9,22,12,36,C.dark);rect(c,43,22,12,36,C.dark);rect(c,8,18,14,5,C.red);rect(c,42,18,14,5,C.red);rect(c,23,24,18,34,C.gray);rect(c,24,17,16,8,C.dark);rect(c,28,44,8,14,C.ink);for(let x=15;x<50;x+=10)rect(c,x,34,4,7,C.cyan)}
function robot(c){rect(c,19,22,27,25,C.gray);rect(c,21,9,23,17,C.blue);rect(c,25,15,5,5,C.cyan);rect(c,36,15,5,5,C.cyan);rect(c,29,22,5,2,C.ink);rect(c,24,47,6,10,C.dark);rect(c,37,47,6,10,C.dark);rect(c,14,29,6,14,C.gray);rect(c,45,29,6,14,C.gray);rect(c,29,4,5,5,C.gold)}
function mushroom(c){rect(c,27,30,12,23,C.white);rect(c,14,21,38,14,C.red);rect(c,19,15,28,9,C.red);rect(c,22,22,5,4,C.white);rect(c,38,18,5,4,C.white);rect(c,30,38,3,3,C.pink)}
function flower(c){rect(c,30,32,4,25,C.darkGrass);rect(c,20,45,12,5,C.leaf);rect(c,34,39,11,5,C.leaf);rect(c,27,17,10,10,C.gold);rect(c,20,23,10,10,C.pink);rect(c,34,23,10,10,C.pink);rect(c,27,30,10,10,C.pink);rect(c,27,23,10,9,C.pink);rect(c,30,26,5,5,C.gold)}
function potion(c){rect(c,27,10,10,8,C.gray);rect(c,24,17,16,6,C.cyan);rect(c,21,23,22,28,C.blue);rect(c,25,27,14,19,C.purple);rect(c,24,23,16,5,C.cyan);rect(c,28,30,4,8,C.white);rect(c,18,51,28,4,C.ink)}
function fish(c){rect(c,17,25,29,17,C.orange);rect(c,10,29,10,10,C.gold);rect(c,22,21,12,4,C.orange);rect(c,22,42,12,4,C.orange);rect(c,38,28,4,4,C.white);dot(c,40,29,C.ink);rect(c,29,31,8,5,C.red)}
function spaceship(c){rect(c,28,10,9,32,C.gray);rect(c,21,28,23,14,C.blue);rect(c,14,36,14,8,C.red);rect(c,37,36,14,8,C.red);rect(c,25,23,15,9,C.cyan);rect(c,29,25,7,5,C.white);rect(c,30,43,5,9,C.orange);rect(c,26,49,13,5,C.gold)}
function skull(c){rect(c,20,17,25,24,C.white);rect(c,17,25,31,15,C.white);rect(c,23,25,6,7,C.ink);rect(c,36,25,6,7,C.ink);rect(c,30,33,5,5,C.gray);rect(c,25,40,15,8,C.white);for(let x=26;x<40;x+=5)rect(c,x,43,2,5,C.gray)}
function crown(c){rect(c,17,30,31,19,C.gold);rect(c,13,19,8,17,C.gold);rect(c,25,12,8,22,C.gold);rect(c,44,19,8,17,C.gold);rect(c,18,37,29,5,C.orange);rect(c,22,31,5,5,C.cyan);rect(c,37,31,5,5,C.cyan)}
const subjects=[
{keys:['kedi','cat','yavru kedi'],draw:cat,name:'Kedi'},{keys:['köpek','kopek','dog','puppy'],draw:dog,name:'Köpek'},
{keys:['ejderha','dragon'],draw:dragon,name:'Ejderha'},{keys:['şövalye','sovalye','knight','savaşçı','warrior'],draw:knight,name:'Şövalye'},
{keys:['kılıç','kilic','sword'],draw:sword,name:'Kılıç'},{keys:['ağaç','agac','tree','orman'],draw:tree,name:'Ağaç'},
{keys:['ev','house','kulübe','kulube'],draw:house,name:'Ev'},{keys:['kale','castle'],draw:castle,name:'Kale'},
{keys:['robot','android'],draw:robot,name:'Robot'},{keys:['mantar','mushroom'],draw:mushroom,name:'Mantar'},
{keys:['çiçek','cicek','flower'],draw:flower,name:'Çiçek'},{keys:['iksir','potion','şişe','sise'],draw:potion,name:'İksir'},
{keys:['balık','balik','fish'],draw:fish,name:'Balık'},{keys:['uzay gemisi','spaceship','roket','rocket'],draw:spaceship,name:'Uzay gemisi'},
{keys:['kafatası','kafatasi','skull'],draw:skull,name:'Kafatası'},{keys:['taç','tac','crown'],draw:crown,name:'Taç'}
];
function buildPlan(prompt,style){
const p=prompt.toLocaleLowerCase('tr-TR');
const found=subjects.filter(s=>s.keys.some(k=>p.includes(k)));
let chosen=found[0]||subjects[0];
if(/ikon|icon|envanter|item/i.test(p)&&found.length===0)chosen=subjects[4];
return {prompt,style,subject:chosen,night:/gece|night|ay|yıldız|uzay/i.test(p),scene:/orman|forest|dağ|mountain|deniz|okyanus|sahil|beach|su|water/i.test(p),extra:found.slice(1,3)};
}
function renderPlan(plan,size){
const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
background(x,plan.prompt);
if(plan.subject.name==='Kılıç'||plan.subject.name==='İksir'||plan.subject.name==='Taç'||plan.subject.name==='Çiçek'||plan.subject.name==='Mantar'||plan.subject.name==='Balık'||plan.subject.name==='Kafatası')plan.subject.draw(x);
else plan.subject.draw(x);
for(const s of plan.extra){x.save();x.translate(0,0);if(s.name==='Ağaç')s.draw(x);x.restore()}
if(/kalp|heart|aşk|love/i.test(plan.prompt)){rect(x,25,23,6,6,C.pink);rect(x,33,23,6,6,C.pink);rect(x,22,28,20,7,C.pink);rect(x,26,35,12,5,C.pink);rect(x,30,40,4,4,C.pink)}
if(/turkuaz|cyan|teal/i.test(plan.prompt)){rect(x,29,27,7,7,C.cyan)}
if(/şapka|sapka|hat/i.test(plan.prompt)){rect(x,19,18,27,4,C.red);rect(x,24,12,17,7,C.red)}
if(/kanat|wings/i.test(plan.prompt)){rect(x,9,26,13,14,C.white);rect(x,42,26,13,14,C.white)}
if(plan.style==='sci'){rect(x,0,59,64,2,C.cyan);dot(x,9,48,C.pink);dot(x,55,44,C.cyan)}
if(plan.style==='cozy'){rect(x,0,0,64,2,C.pink)}
const out=document.createElement('canvas');out.width=size;out.height=size;const o=out.getContext('2d');o.imageSmoothingEnabled=false;o.drawImage(c,0,0,size,size);return out;
}
function toBlob(canvas){return new Promise(resolve=>canvas.toBlob(resolve,'image/png'))}
$('aiGenerate').addEventListener('click',async()=>{
const prompt=$('aiPrompt').value.trim();if(!prompt){status('Önce ne çizmemi istediğini yaz.',true);$('aiPrompt').focus();return}if(busy)return;
setBusy(true);try{status('Komut analiz ediliyor: nesneler, sahne, stil ve renkler belirleniyor…');await new Promise(r=>setTimeout(r,40));
const plan=buildPlan(prompt,$('aiStyle').value),size=Number($('aiResolution').value)||32,canvas=renderPlan(plan,size);
generatedBlob=await toBlob(canvas);if(!generatedBlob)throw new Error('Piksel görseli hazırlanamadı.');
if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(generatedBlob);$('aiPreview').src=previewUrl;$('aiPreview').style.display='block';
status('Hazır: '+plan.subject.name+' · '+size+'×'+size+' px · '+styles[plan.style]+'. Tuvale aktararak pikselleri tek tek düzenleyebilirsin.');
$('aiImport').disabled=false;
}catch(e){status('Oluşturma hatası: '+e.message,true)}finally{setBusy(false)}
});
function analyzeImage(file){
return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{
try{const w=img.naturalWidth,h=img.naturalHeight,cv=document.createElement('canvas');cv.width=64;cv.height=64;const c=cv.getContext('2d',{willReadFrequently:true});c.clearRect(0,0,64,64);c.imageSmoothingEnabled=false;const scale=Math.min(64/w,64/h),dw=Math.max(1,Math.round(w*scale)),dh=Math.max(1,Math.round(h*scale));c.drawImage(img,Math.floor((64-dw)/2),Math.floor((64-dh)/2),dw,dh);const data=c.getImageData(0,0,64,64).data,colors=new Map();let minX=64,minY=64,maxX=-1,maxY=-1,opaque=0,transparent=0;const left=new Set(),right=new Set();
for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,a=data[i+3];if(a<24){transparent++;continue}opaque++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);const key=[data[i],data[i+1],data[i+2]].join(',');colors.set(key,(colors.get(key)||0)+1);if(x<32)left.add(y+':'+x);else right.add(y+':'+(63-x))}
let mirrorHits=0,mirrorTotal=0;for(const key of left){mirrorTotal++;if(right.has(key))mirrorHits++}
const top=[...colors.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>'#'+k.split(',').map(v=>Number(v).toString(16).padStart(2,'0')).join(''));
const colorCount=colors.size,coverage=opaque/4096,ratio=w/h,symmetry=mirrorTotal?mirrorHits/mirrorTotal:0;
let kind='Piksel/bitmap görseli';if(colorCount<=16&&Math.max(w,h)<=128)kind='Sınırlı paletli oyun sprite’ı olabilir';if(coverage<.65)kind+=' · şeffaf arka plan';if(symmetry>.78)kind+=' · yüksek yatay simetri';
const report={w,h,colorCount,opaque,transparent,coverage,symmetry,kind,top,bounds:maxX<0?null:{w:maxX-minX+1,h:maxY-minY+1}};
URL.revokeObjectURL(url);resolve(report)}catch(e){URL.revokeObjectURL(url);reject(e)}};
img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Görsel okunamadı'))};img.src=url})
}
$('aiAnalyze').addEventListener('click',async()=>{const file=$('aiImageFile').files[0];if(!file){status('Önce analiz etmek için bir görsel seç.',true);$('aiImageFile').click();return}setBusy(true);try{status('Görsel taranıyor: piksel yoğunluğu, renk paleti, şeffaflık ve simetri ölçülüyor…');const a=await analyzeImage(file);$('aiAnalysis').style.display='block';$('aiAnalysis').innerHTML='<strong>Görsel analizi</strong><div class="ai-analysis-grid"><span>Boyut</span><b>'+a.w+' × '+a.h+' px</b><span>Renk sayısı</span><b>'+a.colorCount+'</b><span>Şeffaf pikseller</span><b>'+a.transparent+'</b><span>Yatay simetri</span><b>'+Math.round(a.symmetry*100)+'%</b><span>Doluluk</span><b>'+Math.round(a.coverage*100)+'%</b></div><p>'+a.kind+'</p><div class="ai-swatches">'+a.top.map(c=>'<i style="background:'+c+'" title="'+c+'"></i>').join('')+'</div><p class="ai-foot">Bu ilk sürüm görselin yapısını ve piksel özelliklerini analiz eder; henüz nesne adlarını güvenilir biçimde tanıyan eğitilmiş bir görsel model değildir.</p>';status('Analiz tamamlandı. '+a.kind)}catch(e){status('Analiz yapılamadı: '+e.message,true)}finally{setBusy(false)}});
$('aiImport').addEventListener('click',()=>{if(!generatedBlob||busy)return;const size=Number($('aiResolution').value)||32;window.dispatchEvent(new CustomEvent('zuno:ai-image',{detail:{blob:generatedBlob,prompt:$('aiPrompt').value.trim(),width:size,height:size}}));$('aiOverlay').classList.remove('open')});
$('aiImageFile').addEventListener('change',()=>{if($('aiImageFile').files[0])status('Görsel seçildi: '+$('aiImageFile').files[0].name+'. Analiz için butona dokun.')});
})();

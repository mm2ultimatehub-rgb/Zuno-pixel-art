(() => {
'use strict';
const $=id=>document.getElementById(id);
const C={ink:'#202638',white:'#f5f1df',grass:'#70a85b',deepGrass:'#3f754d',leaf:'#65a86b',sky:'#75bde5',water:'#4b91b9',night:'#182344',moon:'#f6e7a2',gold:'#f2c45e',orange:'#e8894b',red:'#d85b62',pink:'#e99bb8',purple:'#9275c5',blue:'#5e87d5',cyan:'#76d7d0',brown:'#946447',tan:'#c58b59',gray:'#8796a7',dark:'#39465b'};
const styles={classic:'Klasik retro',rpg:'JRPG macera',cozy:'Cozy pastel',fantasy:'Fantastik RPG',sci:'Neon bilim kurgu',cute:'Sevimli maskot',icon:'Oyun ikonu'};
let generatedBlob=null,previewUrl=null,busy=false,analysisSource=null;
const normalize=s=>s.toLocaleLowerCase('tr-TR').normalize('NFC');
function status(s,error=false){$('aiStatus').textContent=s;$('aiStatus').classList.toggle('error',error)}
function busyState(v){busy=v;$('aiGenerate').disabled=v;$('aiAnalyze').disabled=v;$('aiPixelate').disabled=v;$('aiImport').disabled=v||!generatedBlob;$('aiGenerate').textContent=v?'Hazırlanıyor…':'✦ Piksel oluştur'}
function open(){ $('aiOverlay').classList.add('open');$('aiPrompt').focus() }
function close(){if(!busy)$('aiOverlay').classList.remove('open')}
$('aiOpen').addEventListener('click',open);$('aiClose').addEventListener('click',close);
$('aiOverlay').addEventListener('click',e=>{if(e.target===$('aiOverlay'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dot(c,x,y,col){rect(c,x,y,1,1,col)}
function line(c,x1,y1,x2,y2,col){c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x1+.5,y1+.5);c.lineTo(x2+.5,y2+.5);c.stroke()}
function stars(c,seed){for(let i=0;i<15;i++){seed=(seed*1664525+1013904223)>>>0;const x=seed%64;seed=(seed*1664525+1013904223)>>>0;const y=seed%43;dot(c,x,y,i%4===0?C.cyan:C.white)}}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function has(p,words){return words.some(w=>p.includes(w))}
function drawBackground(c,p,seed,style){
const night=has(p,['gece','night','ay ış','yıldız','uzay','space','karanlık']);
const sea=has(p,['deniz','okyanus','sahil','beach','su altı','water','plaj']);
const forest=has(p,['orman','forest','ağaçlık','çimen','grass']);
const mountain=has(p,['dağ','mountain','kar','snow','karlı']);
rect(c,0,0,64,64,night?C.night:C.sky);
if(night){stars(c,seed);rect(c,47,7,10,10,C.moon);rect(c,50,5,8,10,C.night)}
else{rect(c,48,7,10,10,C.gold);rect(c,46,10,14,4,C.gold);rect(c,51,5,4,14,C.gold);if(style==='cozy')rect(c,0,0,64,2,C.pink)}
if(sea){rect(c,0,43,64,21,C.water);for(let x=2;x<64;x+=13){rect(c,x,48,7,1,C.cyan);rect(c,x+5,55,5,1,C.white)}}
else if(forest){rect(c,0,44,64,20,C.grass);rect(c,0,54,64,10,C.deepGrass);for(let x=3;x<64;x+=17){rect(c,x+4,28,6,22,C.brown);rect(c,x,18,15,17,C.leaf);rect(c,x+3,13,9,10,C.deepGrass)}}
else if(mountain){rect(c,0,48,64,16,C.gray);rect(c,5,31,24,24,C.gray);rect(c,11,24,11,9,C.white);rect(c,32,34,25,21,C.dark);rect(c,40,27,10,9,C.white)}
else{rect(c,0,55,64,9,night?C.dark:C.grass);if(!night)for(let x=3;x<64;x+=11)dot(c,x,54,C.deepGrass)}
if(has(p,['şehir','sehir','city','köy','village'])){for(let x=2;x<64;x+=15){const h=9+(x*7%16);rect(c,x,55-h,10,h,night?C.dark:C.gray);if(night)for(let y=58-h;y<52;y+=6)rect(c,x+3,y,2,2,C.gold)}}
}
function cat(c){rect(c,20,27,24,23,C.orange);rect(c,19,18,7,12,C.orange);rect(c,20,16,5,8,C.orange);rect(c,37,17,7,12,C.orange);rect(c,39,16,5,8,C.orange);rect(c,23,31,18,14,C.tan);rect(c,25,29,4,4,C.white);rect(c,36,29,4,4,C.white);dot(c,27,31,C.ink);dot(c,37,31,C.ink);rect(c,30,36,4,2,C.pink);line(c,32,38,30,40,C.ink);line(c,32,38,34,40,C.ink);rect(c,42,40,5,4,C.orange);rect(c,45,35,5,9,C.orange);rect(c,43,33,5,5,C.orange);rect(c,24,49,5,7,C.orange);rect(c,36,49,5,7,C.orange)}
function dog(c){rect(c,19,27,27,22,C.tan);rect(c,17,21,9,17,C.brown);rect(c,39,21,9,17,C.brown);rect(c,24,18,17,17,C.tan);rect(c,27,27,4,4,C.white);rect(c,36,27,4,4,C.white);dot(c,29,29,C.ink);dot(c,38,29,C.ink);rect(c,31,34,5,3,C.ink);rect(c,24,48,6,8,C.brown);rect(c,37,48,6,8,C.brown);rect(c,44,39,8,3,C.tan)}
function dragon(c){rect(c,20,27,26,20,C.deepGrass);rect(c,25,19,18,15,C.leaf);rect(c,38,17,12,13,C.leaf);rect(c,46,20,8,7,C.orange);rect(c,47,20,2,2,C.white);dot(c,48,21,C.ink);rect(c,19,29,9,4,C.leaf);rect(c,12,24,13,6,C.deepGrass);rect(c,11,20,6,8,C.leaf);rect(c,24,17,4,5,C.gold);rect(c,33,15,4,6,C.gold);rect(c,24,46,5,10,C.deepGrass);rect(c,39,45,5,11,C.deepGrass);rect(c,23,31,12,9,C.cyan);rect(c,23,31,5,5,C.leaf);rect(c,35,11,5,6,C.gold)}
function knight(c){rect(c,24,18,17,14,C.gray);rect(c,23,15,19,5,C.gold);rect(c,27,23,11,6,C.ink);rect(c,29,24,2,2,C.white);rect(c,36,24,2,2,C.white);rect(c,22,32,21,18,C.blue);rect(c,18,33,7,13,C.gray);rect(c,41,32,7,13,C.gray);rect(c,27,49,6,8,C.dark);rect(c,36,49,6,8,C.dark);rect(c,48,22,4,30,C.gray);rect(c,44,20,12,4,C.gold);rect(c,49,17,3,7,C.gold)}
function sword(c){rect(c,30,8,5,34,C.gray);rect(c,31,9,2,27,C.white);rect(c,24,37,17,4,C.gold);rect(c,31,41,4,13,C.brown);rect(c,30,53,6,4,C.gold)}
function tree(c){rect(c,28,35,9,23,C.brown);rect(c,16,19,32,25,C.leaf);rect(c,21,12,22,18,C.deepGrass);rect(c,25,8,14,15,C.grass);rect(c,18,25,8,8,C.grass);rect(c,39,24,8,8,C.grass)}
function house(c){rect(c,15,29,35,27,C.orange);rect(c,11,24,43,7,C.red);rect(c,17,18,8,8,C.red);rect(c,40,18,8,8,C.red);rect(c,27,40,10,16,C.brown);rect(c,19,34,7,7,C.cyan);rect(c,40,34,7,7,C.cyan);rect(c,29,44,2,2,C.gold)}
function castle(c){rect(c,12,30,40,28,C.gray);rect(c,9,22,12,36,C.dark);rect(c,43,22,12,36,C.dark);rect(c,8,18,14,5,C.red);rect(c,42,18,14,5,C.red);rect(c,23,24,18,34,C.gray);rect(c,24,17,16,8,C.dark);rect(c,28,44,8,14,C.ink);for(let x=15;x<50;x+=10)rect(c,x,34,4,7,C.cyan)}
function robot(c){rect(c,19,22,27,25,C.gray);rect(c,21,9,23,17,C.blue);rect(c,25,15,5,5,C.cyan);rect(c,36,15,5,5,C.cyan);rect(c,29,22,5,2,C.ink);rect(c,24,47,6,10,C.dark);rect(c,37,47,6,10,C.dark);rect(c,14,29,6,14,C.gray);rect(c,45,29,6,14,C.gray);rect(c,29,4,5,5,C.gold)}
function mushroom(c){rect(c,27,30,12,23,C.white);rect(c,14,21,38,14,C.red);rect(c,19,15,28,9,C.red);rect(c,22,22,5,4,C.white);rect(c,38,18,5,4,C.white);rect(c,30,38,3,3,C.pink)}
function flower(c){rect(c,30,32,4,25,C.deepGrass);rect(c,20,45,12,5,C.leaf);rect(c,34,39,11,5,C.leaf);rect(c,27,17,10,10,C.gold);rect(c,20,23,10,10,C.pink);rect(c,34,23,10,10,C.pink);rect(c,27,30,10,10,C.pink);rect(c,27,23,10,9,C.pink);rect(c,30,26,5,5,C.gold)}
function potion(c){rect(c,27,10,10,8,C.gray);rect(c,24,17,16,6,C.cyan);rect(c,21,23,22,28,C.blue);rect(c,25,27,14,19,C.purple);rect(c,24,23,16,5,C.cyan);rect(c,28,30,4,8,C.white);rect(c,18,51,28,4,C.ink)}
function fish(c){rect(c,17,25,29,17,C.orange);rect(c,10,29,10,10,C.gold);rect(c,22,21,12,4,C.orange);rect(c,22,42,12,4,C.orange);rect(c,38,28,4,4,C.white);dot(c,40,29,C.ink);rect(c,29,31,8,5,C.red)}
function ship(c){rect(c,28,10,9,32,C.gray);rect(c,21,28,23,14,C.blue);rect(c,14,36,14,8,C.red);rect(c,37,36,14,8,C.red);rect(c,25,23,15,9,C.cyan);rect(c,29,25,7,5,C.white);rect(c,30,43,5,9,C.orange);rect(c,26,49,13,5,C.gold)}
function skull(c){rect(c,20,17,25,24,C.white);rect(c,17,25,31,15,C.white);rect(c,23,25,6,7,C.ink);rect(c,36,25,6,7,C.ink);rect(c,30,33,5,5,C.gray);rect(c,25,40,15,8,C.white);for(let x=26;x<40;x+=5)rect(c,x,43,2,5,C.gray)}
function crown(c){rect(c,17,30,31,19,C.gold);rect(c,13,19,8,17,C.gold);rect(c,25,12,8,22,C.gold);rect(c,44,19,8,17,C.gold);rect(c,18,37,29,5,C.orange);rect(c,22,31,5,5,C.cyan);rect(c,37,31,5,5,C.cyan)}
function ghost(c){rect(c,22,15,20,5,C.white);rect(c,17,21,30,23,C.white);rect(c,18,43,7,8,C.white);rect(c,29,42,7,10,C.white);rect(c,40,43,7,8,C.white);rect(c,24,27,5,7,C.blue);rect(c,36,27,5,7,C.blue);rect(c,26,29,2,3,C.ink);rect(c,38,29,2,3,C.ink);rect(c,29,37,7,2,C.pink)}
function slime(c){rect(c,19,37,27,15,C.cyan);rect(c,22,29,21,11,C.cyan);rect(c,27,24,11,8,C.cyan);rect(c,25,34,5,6,C.white);rect(c,36,34,5,6,C.white);dot(c,27,36,C.ink);dot(c,38,36,C.ink);rect(c,29,43,7,2,C.blue);rect(c,15,49,35,5,C.blue)}
function penguin(c){rect(c,20,18,25,34,C.ink);rect(c,23,15,19,8,C.ink);rect(c,24,27,17,20,C.white);rect(c,25,25,5,5,C.gold);rect(c,36,25,5,5,C.gold);rect(c,28,31,4,5,C.white);rect(c,36,31,4,5,C.white);dot(c,30,33,C.ink);dot(c,38,33,C.ink);rect(c,31,39,7,4,C.orange);rect(c,23,51,8,5,C.orange);rect(c,37,51,8,5,C.orange)}
function bat(c){rect(c,25,22,14,23,C.ink);rect(c,28,15,5,10,C.ink);rect(c,34,15,5,10,C.ink);rect(c,5,26,20,18,C.purple);rect(c,39,26,20,18,C.purple);rect(c,5,39,11,10,C.ink);rect(c,48,39,11,10,C.ink);rect(c,27,29,4,4,C.red);rect(c,35,29,4,4,C.red);rect(c,30,37,5,3,C.white)}
function gem(c){rect(c,24,13,16,6,C.cyan);rect(c,17,19,30,13,C.blue);rect(c,20,32,24,13,C.purple);rect(c,25,45,14,8,C.cyan);rect(c,27,20,7,22,C.white);rect(c,36,22,5,10,'#b8f6ef');rect(c,22,32,6,7,'#5e87d5')}
function chest(c){rect(c,13,27,38,25,C.brown);rect(c,12,22,40,10,C.gold);rect(c,16,33,32,15,'#b97843');rect(c,29,31,7,12,C.gold);rect(c,30,35,5,4,C.ink);rect(c,17,24,7,5,C.white);rect(c,42,24,7,5,C.white);rect(c,18,50,6,6,C.dark);rect(c,41,50,6,6,C.dark)}
function pumpkin(c){rect(c,18,27,28,24,C.orange);rect(c,23,22,18,8,C.orange);rect(c,28,17,8,9,C.deepGrass);rect(c,24,33,6,7,C.ink);rect(c,35,33,6,7,C.ink);rect(c,28,42,10,3,C.ink);rect(c,13,34,7,12,C.red);rect(c,45,34,7,12,C.red)}
function bird(c){rect(c,21,25,23,20,C.gold);rect(c,26,18,17,15,C.orange);rect(c,40,27,10,6,C.red);rect(c,27,22,5,5,C.white);dot(c,29,23,C.ink);rect(c,17,32,12,10,C.orange);rect(c,25,44,5,10,C.brown);rect(c,37,44,5,10,C.brown);rect(c,14,28,7,5,C.gold)}
const objects=[
{name:'kedi',keys:['kedi','cat','yavru kedi'],draw:cat},{name:'köpek',keys:['köpek','kopek','dog','puppy'],draw:dog},
{name:'ejderha',keys:['ejderha','dragon'],draw:dragon},{name:'şövalye',keys:['şövalye','sovalye','knight','savaşçı','warrior'],draw:knight},
{name:'kılıç',keys:['kılıç','kilic','sword'],draw:sword},{name:'ağaç',keys:['ağaç','agac','tree'],draw:tree},
{name:'ev',keys:['ev','house','kulübe','kulube'],draw:house},{name:'kale',keys:['kale','castle'],draw:castle},
{name:'robot',keys:['robot','android'],draw:robot},{name:'mantar',keys:['mantar','mushroom'],draw:mushroom},
{name:'çiçek',keys:['çiçek','cicek','flower'],draw:flower},{name:'iksir',keys:['iksir','potion','şişe','sise'],draw:potion},
{name:'balık',keys:['balık','balik','fish'],draw:fish},{name:'uzay gemisi',keys:['uzay gemisi','spaceship','roket','rocket'],draw:ship},
{name:'kafatası',keys:['kafatası','kafatasi','skull'],draw:skull},{name:'taç',keys:['taç','tac','crown'],draw:crown},
{name:'hayalet',keys:['hayalet','ghost','ruh','spirit'],draw:ghost},{name:'slime',keys:['slime','balçık','balcik','jel canavarı'],draw:slime},
{name:'penguen',keys:['penguen','penguin'],draw:penguin},{name:'yarasa',keys:['yarasa','bat'],draw:bat},
{name:'kristal',keys:['kristal','mücevher','mucevher','gem','diamond'],draw:gem},{name:'hazine sandığı',keys:['hazine sandığı','hazine sandigi','sandık','sandik','chest'],draw:chest},
{name:'balkabağı',keys:['balkabağı','balkabagi','pumpkin'],draw:pumpkin},{name:'kuş',keys:['kuş','kus','bird'],draw:bird}
];
const descriptorGroups={
small:['küçük','minik','tiny','small','little'],big:['büyük','dev','giant','huge','large'],
cute:['sevimli','tatlı','şirin','cute','adorable','chibi'],dark:['karanlık','dark','gotik','gothic'],
glow:['parlayan','ışıklı','ışıldayan','glowing','glow','ışıltılı'],fire:['alevli','ateşli','flame','fiery'],
ice:['buzlu','buz','ice','frozen','karlı'],gold:['altın','golden','gold'],
blue:['mavi','lacivert','blue','navy'],red:['kırmızı','kirmizi','red'],purple:['mor','eflatun','purple','violet'],
turquoise:['turkuaz','camgöbeği','cyan','teal'],pink:['pembe','pink'],green:['yeşil','yesil','green'],
sunset:['gün batımı','günbatımı','sunset','akşam','evening'],rain:['yağmur','yağmurlu','rain','rainy'],
autumn:['sonbahar','autumn','fall'],winter:['kış','kis','winter']
};
function parseDescriptors(p){
const out={};for(const [key,words] of Object.entries(descriptorGroups))out[key]=has(p,words);
out.floating=has(p,['uçan','uçuşan','flying','floating']);out.magic=has(p,['büyülü','sihirli','magic','enchanted']);
out.pixelPerfect=has(p,['detaylı','çok detaylı','high detail','intricate']);return out;
}
function isNegated(p,alias){
const at=p.indexOf(alias);if(at<0)return false;
const before=p.slice(Math.max(0,at-24),at).trim();
return ['olmasın','olmasin','olmadan','istemiyorum','without','no'].some(w=>before.endsWith(w));
}
function planPrompt(prompt,style){
const p=normalize(prompt),matches=[];
for(const obj of objects){const aliases=obj.keys.slice().sort((a,b)=>b.length-a.length);const hit=aliases.find(alias=>p.includes(alias)&&!isNegated(p,alias));if(hit)matches.push({obj,hit,index:p.indexOf(hit)})}
matches.sort((a,b)=>a.index-b.index);
const items=matches.filter((m,i)=>matches.findIndex(n=>n.obj===m.obj)===i).slice(0,4).map(m=>m.obj);
const d=parseDescriptors(p);
const scene={forest:has(p,['orman','forest','ağaçlık','ağaçların arasında']),sea:has(p,['deniz','okyanus','sahil','beach','su altı','water','plaj']),mountain:has(p,['dağ','mountain','kar','snow','karlı']),city:has(p,['şehir','sehir','city','köy','village']),space:has(p,['uzay','space','galaksi','galaxy']),castle:has(p,['şato','sato','castle','kale arkası']),room:has(p,['oda','evin içinde','inside','room']),desert:has(p,['çöl','col','desert']),volcano:has(p,['volkan','volcano','lav','lava'])};
const subject=items[0]||objects[0];
return {prompt,p,style,items:items.length?items:[subject],subject,seed:hash(p),d,scene,composition:items.length>1?'group':'hero'};
}
function drawObjectAt(ctx,obj,x,y,scale,flip=false){ctx.save();ctx.translate(x,y);if(flip){ctx.translate(64,0);ctx.scale(-1,1)}ctx.scale(scale,scale);ctx.translate(-32,-32);obj.draw(ctx);ctx.restore()}
function drawOutlinedObject(ctx,obj,x,y,scale,flip,plan){
const sprite=document.createElement('canvas');sprite.width=64;sprite.height=64;const s=sprite.getContext('2d');s.imageSmoothingEnabled=false;
drawObjectAt(s,obj,x,y,scale,flip);
const spriteData=s.getImageData(0,0,64,64),pixels=spriteData.data;
const tint=plan.d.gold?[242,190,72]:plan.d.blue?[88,139,220]:plan.d.red?[218,82,92]:plan.d.purple?[155,112,211]:plan.d.pink?[235,139,185]:plan.d.green?[105,174,102]:plan.d.turquoise?[91,211,202]:plan.d.ice?[176,225,245]:null;
if(tint){for(let i=0;i<pixels.length;i+=4){if(pixels[i+3]<20)continue;const mx=Math.max(pixels[i],pixels[i+1],pixels[i+2]),mn=Math.min(pixels[i],pixels[i+1],pixels[i+2]);if(mx-mn<24||mx<65)continue;const lum=(pixels[i]*.3+pixels[i+1]*.59+pixels[i+2]*.11)/255,shade=.48+lum*.66;pixels[i]=Math.min(255,Math.round(tint[0]*shade));pixels[i+1]=Math.min(255,Math.round(tint[1]*shade));pixels[i+2]=Math.min(255,Math.round(tint[2]*shade))}s.putImageData(spriteData,0,0)}
const data=s.getImageData(0,0,64,64),alpha=data.data,mask=document.createElement('canvas');mask.width=64;mask.height=64;const m=mask.getContext('2d'),outline=m.createImageData(64,64);
const edge=plan.style==='cozy'?'#594b62':plan.style==='sci'?'#102b43':'#27313b';
const rgb=[parseInt(edge.slice(1,3),16),parseInt(edge.slice(3,5),16),parseInt(edge.slice(5,7),16)];
for(let yy=0;yy<64;yy++)for(let xx=0;xx<64;xx++){const i=(yy*64+xx)*4;if(alpha[i+3])continue;let near=false;for(let oy=-1;oy<=1&&!near;oy++)for(let ox=-1;ox<=1;ox++){const nx=xx+ox,ny=yy+oy;if(nx>=0&&ny>=0&&nx<64&&ny<64&&alpha[(ny*64+nx)*4+3]){near=true;break}}if(near){outline.data[i]=rgb[0];outline.data[i+1]=rgb[1];outline.data[i+2]=rgb[2];outline.data[i+3]=255}}
m.putImageData(outline,0,0);ctx.drawImage(mask,0,0);ctx.drawImage(sprite,0,0);
}
function compose(plan){
const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
drawBackground(x,plan.p,plan.seed,plan.style);
if(plan.scene.space){rect(x,0,0,64,64,'#111a36');stars(x,plan.seed^0x51f15e);rect(x,43,8,9,9,'#a9b9df');rect(x,46,6,8,9,'#111a36')}
if(plan.scene.desert){rect(x,0,43,64,21,'#d7a45e');rect(x,0,40,64,4,'#edc27d');rect(x,7,35,18,8,'#b98254');rect(x,42,32,15,11,'#b98254')}
if(plan.scene.volcano){rect(x,0,42,64,22,'#343346');rect(x,8,23,23,30,'#555064');rect(x,30,28,25,25,'#484354');rect(x,18,39,5,15,'#ef754f');rect(x,42,41,5,13,'#ef754f')}
if(plan.scene.room){rect(x,0,0,64,64,'#b7a6a0');rect(x,4,4,56,49,'#dfc8b6');rect(x,0,54,64,10,'#805e55');rect(x,7,10,15,17,'#8bbbd0');rect(x,9,12,11,13,'#d6eff1')}
if(plan.d.sunset){rect(x,0,0,64,35,'#e88c83');rect(x,0,35,64,10,'#f4b66a');rect(x,0,45,64,3,'#e98772')}
if(plan.d.rain){for(let i=0;i<26;i++){const xx=(i*23+plan.seed%61)%64,yy=(i*17+9)%48;line(x,xx,yy,xx-2,yy+5,'#b5e4ef')}}
if(plan.d.autumn){rect(x,0,55,64,9,'#b87845');for(let i=0;i<9;i++)dot(x,(i*19+7)%64,51-(i%3)*3,'#e8a34f')}
if(plan.d.winter){rect(x,0,53,64,11,'#dcecf1');for(let i=0;i<14;i++)dot(x,(i*13+5)%64,(i*7+4)%48,C.white)}
const items=plan.items,positions=items.length===1?[[0,0,1,false]]:items.length===2?[[-15,2,.66,false],[15,2,.66,true]]:items.length===3?[[-18,7,.54,false],[13,-9,.51,true],[10,21,.43,false]]:[[-16,-12,.47,false],[16,-12,.47,true],[-16,15,.44,false],[16,15,.44,true]];
if(items.length>1){rect(x,7,54,50,4,plan.scene.sea?'#347da6':plan.d.winter?'#b9dce9':'#334b43');rect(x,12,53,40,2,'#6c8c65')}
positions.forEach((pos,i)=>{if(items[i])drawOutlinedObject(x,items[i],pos[0],pos[1],pos[2],pos[3],plan)});
if(plan.d.glow){for(let i=0;i<8;i++){const px=(i*17+plan.seed%61)%64,py=(i*11+5)%51;dot(x,px,py,plan.d.turquoise?'#a6fff4':plan.d.pink?'#ffd0e6':'#fff0a8')}}
if(plan.d.dark){rect(x,0,0,64,64,'rgba(12,15,30,.18)')}
if(plan.d.ice){rect(x,4,7,4,4,'#d8f7ff');rect(x,55,16,5,5,'#d8f7ff')}
if(plan.d.gold){rect(x,2,60,60,2,C.gold)}if(plan.d.blue){rect(x,2,60,60,2,'#5e87d5')}
if(plan.d.red){rect(x,2,60,60,2,C.red)}if(plan.d.purple){rect(x,2,60,60,2,C.purple)}
if(plan.d.pink){rect(x,2,60,60,2,C.pink)}if(plan.d.green){rect(x,2,60,60,2,C.leaf)}
if(plan.d.turquoise){rect(x,2,60,60,2,C.cyan)}
if(has(plan.p,['kalp','heart','aşk','love'])){rect(x,25,23,6,6,C.pink);rect(x,33,23,6,6,C.pink);rect(x,22,28,20,7,C.pink);rect(x,26,35,12,5,C.pink);rect(x,30,40,4,4,C.pink)}
if(has(plan.p,['şapka','sapka','hat'])){rect(x,19,18,27,4,C.red);rect(x,24,12,17,7,C.red)}
if(has(plan.p,['kanat','wings'])||plan.d.floating){rect(x,7,26,13,14,plan.d.ice?'#d8f7ff':C.white);rect(x,44,26,13,14,plan.d.ice?'#d8f7ff':C.white)}
if(plan.d.fire){rect(x,28,7,8,9,C.orange);rect(x,30,4,4,7,C.gold)}
if(plan.d.magic){for(let i=0;i<5;i++){const xx=(i*13+plan.seed%55)%64,yy=(i*9+6)%44;rect(x,xx,yy,2,2,C.gold)}}
if(has(plan.p,['kalkan','shield'])){rect(x,45,31,12,14,C.blue);rect(x,48,34,6,8,C.gold)}
if(plan.style==='sci'){rect(x,0,60,64,2,C.cyan);dot(x,8,49,C.pink);dot(x,56,45,C.cyan)}
if(plan.style==='cozy'){rect(x,0,0,64,2,C.pink)}
return c;
}
function toBlob(c){return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('PNG oluşturulamadı')),'image/png'))}
async function showCanvas(c,msg){generatedBlob=await toBlob(c);if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(generatedBlob);$('aiPreview').src=previewUrl;$('aiPreview').style.display='block';$('aiImport').disabled=false;status(msg)}
$('aiGenerate').addEventListener('click',async()=>{
const prompt=$('aiPrompt').value.trim();if(!prompt){status('Önce çizim tarifini yaz.',true);$('aiPrompt').focus();return}if(busy)return;
busyState(true);try{status('Zuno Brain komutunu çözümlüyor: nesneler, ortam, stil ve renk ipuçları…');await new Promise(r=>setTimeout(r,20));const plan=planPrompt(prompt,$('aiStyle').value),size=Number($('aiResolution').value)||32,base=compose(plan),out=document.createElement('canvas');out.width=size;out.height=size;const ctx=out.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(base,0,0,size,size);await showCanvas(out,'Tamamlandı · '+plan.items.map(o=>o.name).join(' + ')+' · '+size+'×'+size+' px · '+styles[plan.style]+'. Çizim katman olarak düzenlenebilir.');}
catch(e){status('Üretim hatası: '+e.message,true)}finally{busyState(false)}
});
function loadImage(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Görsel açılamadı'))};img.src=url})}
function sampleImage(img,size=64){
const cv=document.createElement('canvas');cv.width=size;cv.height=size;const c=cv.getContext('2d',{willReadFrequently:true});c.clearRect(0,0,size,size);
const scale=Math.min(size/img.width,size/img.height),w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale));
c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(img,Math.floor((size-w)/2),Math.floor((size-h)/2),w,h);return cv;
}
function paletteKMeans(data,k){
const samples=[];const stride=Math.max(4,Math.floor(data.length/(4*12000))*4);
for(let i=0;i<data.length;i+=stride){if(data[i+3]<48)continue;samples.push([data[i],data[i+1],data[i+2]])}
if(!samples.length)return [[0,0,0]];
const distance=(a,b)=>{const r=a[0]-b[0],g=a[1]-b[1],bl=a[2]-b[2];return 2*r*r+4*g*g+3*bl*bl};
const centers=[samples[hash(samples.map(p=>p.join(',')).join('|'))%samples.length].slice()];
while(centers.length<Math.min(k,samples.length)){
 let candidate=samples[0],far=-1;
 for(let i=0;i<samples.length;i+=Math.max(1,Math.floor(samples.length/1800))){
  const p=samples[i];let nearest=Infinity;for(const center of centers)nearest=Math.min(nearest,distance(p,center));
  if(nearest>far){far=nearest;candidate=p}
 }
 centers.push(candidate.slice());
}
for(let pass=0;pass<10;pass++){
 const sums=Array.from({length:centers.length},()=>[0,0,0,0]);
 for(const p of samples){let best=0,dist=Infinity;for(let j=0;j<centers.length;j++){const d=distance(p,centers[j]);if(d<dist){dist=d;best=j}}const a=sums[best];a[0]+=p[0];a[1]+=p[1];a[2]+=p[2];a[3]++}
 for(let j=0;j<centers.length;j++)if(sums[j][3])centers[j]=sums[j].slice(0,3).map(v=>Math.round(v/sums[j][3]));
}
return centers;
}
function quantizeCanvas(source,k){
const c=document.createElement('canvas');c.width=source.width;c.height=source.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0);const im=ctx.getImageData(0,0,c.width,c.height),d=im.data,pal=paletteKMeans(d,k);
for(let i=0;i<d.length;i+=4){if(d[i+3]<32){d[i+3]=0;continue}let best=pal[0],dist=Infinity;for(const p of pal){const dr=d[i]-p[0],dg=d[i+1]-p[1],db=d[i+2]-p[2],v=dr*dr+dg*dg+db*db;if(v<dist){dist=v;best=p}}d[i]=best[0];d[i+1]=best[1];d[i+2]=best[2]}
ctx.putImageData(im,0,0);return {canvas:c,palette:pal};
}
function inspectPixels(source,img){
const c=source.getContext('2d',{willReadFrequently:true}),d=c.getImageData(0,0,source.width,source.height).data,colors=new Map(),left=new Set(),right=new Set();let opaque=0,transparent=0,minX=source.width,minY=source.height,maxX=-1,maxY=-1;
for(let y=0;y<source.height;y++)for(let x=0;x<source.width;x++){const i=(y*source.width+x)*4;if(d[i+3]<24){transparent++;continue}opaque++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);const key=d[i]+','+d[i+1]+','+d[i+2];colors.set(key,(colors.get(key)||0)+1);if(x<source.width/2)left.add(y+':'+x);else right.add(y+':'+(source.width-1-x))}
let matches=0;for(const k of left)if(right.has(k))matches++;const symmetry=left.size?matches/left.size:0;
const dominant=[...colors.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([v])=>'#'+v.split(',').map(n=>Number(n).toString(16).padStart(2,'0')).join(''));
const ratio=img.width/img.height,limited=colors.size<=32&&Math.max(img.width,img.height)<=256;
const density=opaque/(source.width*source.height),sym=Math.round(symmetry*100);
const pixelArtLikelihood=Math.max(0,Math.min(99,Math.round((limited?42:0)+(sym>70?12:0)+(colors.size<=16?18:colors.size<=32?9:0)+(density>.12&&density<.78?12:0)+(Math.max(img.width,img.height)<=128?10:0))));
const composition=limited?(sym>62?'Simetrik karakter / ikon benzeri':ratio>1.35?'Yatay sahne / manzara benzeri':ratio<.72?'Dikey karakter / eşya benzeri':'Sprite veya oyun görseli olabilir'):'Genel bitmap görseli';
return {width:img.width,height:img.height,colors:colors.size,opaque,transparent,symmetry,dominant,limited,ratio,density,composition,pixelArtLikelihood,bounds:maxX<0?null:{width:maxX-minX+1,height:maxY-minY+1}};
}
function showAnalysis(a){
const box=$('aiAnalysis');box.replaceChildren();box.style.display='block';
const heading=document.createElement('strong');heading.textContent='Görsel analizi';box.append(heading);
const grid=document.createElement('div');grid.className='ai-analysis-grid';
const rows=[['Kaynak boyutu',a.width+' × '+a.height+' px'],['Ölçülen renk',a.colors],['Saydam piksel',a.transparent],['Yatay simetri',Math.round(a.symmetry*100)+'%'],['Piksel alanı',a.bounds?a.bounds.width+' × '+a.bounds.height+' px':'Boş'],['Kompozisyon tahmini',a.composition],['Piksel doluluğu',Math.round(a.density*100)+'%'],['Piksel sanat olasılığı',a.pixelArtLikelihood+'% · sezgisel'],['Tür tahmini',a.limited?'Sınırlı paletli sprite olabilir':'Genel bitmap görseli']];
for(const [label,value] of rows){const s=document.createElement('span');s.textContent=label;const b=document.createElement('b');b.textContent=value;grid.append(s,b)}box.append(grid);
const p=document.createElement('div');p.className='ai-swatches';for(const color of a.dominant){const sw=document.createElement('i');sw.style.background=color;sw.title=color;p.append(sw)}box.append(p);
}
$('aiAnalyze').addEventListener('click',async()=>{
const file=$('aiImageFile').files[0];if(!file){status('Önce analiz etmek için bir resim seç.',true);$('aiImageFile').click();return}if(busy)return;
busyState(true);try{const img=await loadImage(file),source=sampleImage(img,64),a=inspectPixels(source,img);analysisSource={img,source,analysis:a,file};showAnalysis(a);status('Analiz tamamlandı · '+a.width+'×'+a.height+' px, '+a.colors+' renk, %'+Math.round(a.symmetry*100)+' yatay simetri. İstersen şimdi piksel sanatına dönüştür.')}catch(e){status('Analiz hatası: '+e.message,true)}finally{busyState(false)}
});
$('aiPixelate').addEventListener('click',async()=>{
const file=$('aiImageFile').files[0];if(!file){status('Önce piksele çevrilecek resmi seç.',true);$('aiImageFile').click();return}if(busy)return;
busyState(true);try{const img=analysisSource&&analysisSource.file===file?analysisSource.img:await loadImage(file),size=Number($('aiResolution').value)||32,k=Number($('aiColorCount').value)||16;
const sampled=sampleImage(img,size),quant=quantizeCanvas(sampled,k);await showCanvas(quant.canvas,'Görsel piksel sanatına dönüştürüldü · '+size+'×'+size+' px · en fazla '+k+' renk. Tuvale aktarabilirsin.');}
catch(e){status('Dönüştürme hatası: '+e.message,true)}finally{busyState(false)}
});
$('aiImport').addEventListener('click',()=>{if(!generatedBlob||busy)return;const size=Number($('aiResolution').value)||32;window.dispatchEvent(new CustomEvent('zuno:ai-image',{detail:{blob:generatedBlob,prompt:$('aiPrompt').value.trim(),width:size,height:size}}));$('aiOverlay').classList.remove('open')});
$('aiImageFile').addEventListener('change',()=>{analysisSource=null;const f=$('aiImageFile').files[0];if(f)status('Seçildi: '+f.name+' · Resmi analiz edebilir veya piksel sanatına dönüştürebilirsin.')});
})();
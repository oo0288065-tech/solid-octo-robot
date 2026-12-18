'use strict';
/* ===== إعدادات تعدّلها أنت ===== */
const CFG={
  WA:'201006187938',      // رقم واتساب
  GOOGLE_CLIENT_ID:'',    // Client ID من Google Cloud (تسجيل الدخول بجوجل)
  NOTIFY_URL:'',          // رابط Formspree لاستلام رسالة عند كل تسجيل دخول
  SALT:'km26'
};
const PLANS=[
{id:'m1',tier:1,name:'شهر',months:1,price:100,perks:['كل مراحل المستوى السهل','أسئلة جديدة كل أسبوع','دعم على واتساب']},
{id:'m3',tier:2,name:'3 شهور',months:3,price:200,hot:1,perks:['كل مميزات الشهر','المستوى المتوسط كامل','أقل من 67 جنيه في الشهر']},
{id:'m6',tier:3,name:'6 شهور',months:6,price:350,perks:['كل مميزات الـ 3 شهور','المستوى الصعب (المراحل 1 إلى 5)','أقل من 59 جنيه في الشهر']},
{id:'y1',tier:4,name:'سنة',months:12,price:600,perks:['كل مراحل المنصة','المستوى الصعب كامل','50 جنيه في الشهر']}];
/* بصمات أكواد التفعيل (الأكواد نفسها في ملف codes.txt الخاص بك) */
const HASH={"m1": ["0ae16488bf09ef45", "0d7b3ba767282216", "85df1fa5a12a687a", "bfdab2402cb27019", "5db5b35b2d90c872", "dfb69dce8bff6686", "1b1b1df3f4a3f279", "801e0ab474b1671a", "53286b1bbc5032b5", "548e2a3450d5967f", "72c3bf7d9109c245", "47e3a397139f5c4c", "3303bd8170b672c9", "c33aa65c813f891d", "12af368b588afc4f", "6b5c67bfc798d3b4", "a7915c776e5ba462", "27f3986632108b9b", "d58be50e3bacba8f", "2bbd4877d672971e", "ea92ad6916c002a7", "52b2893c98fd5a3f", "9b99cd2bb3648f63", "1e7b34ffd6485edc", "a491d6bc3107778e", "97b6ef353fd072a9", "c9938de24176ab47", "3d8780e890ae3245", "f45cc7e5595847ef", "4ee9854524900508", "ef5e88d48559e37a", "fd1c315010cf7705", "0d0753a56502de0a", "f3fb60dea2c2d5a9", "cd2f1504dd9b86ac", "4919ad4076f8fca9", "cb3de984e1d2b400", "0324925b45168f77", "e2535a0188aaf736", "2b04d9025f0ef7df", "e6ad62f351d5940e", "1b8a2e0e58adf035", "0f7bb4661b7b613a", "376a4228558407f0", "35194aa93d510f09", "302b70d604c67bed", "bce95a5112fc2757", "2f498e91ae455064", "c942a9e325d85ca2", "29a2220503ed0f0b", "87c2c87b8a354495", "de57498a8bbde639", "f34413cb1f1f7c3d", "7e588a493fc47be8", "3c9cff227003e922", "d33d5f1b778d0426", "7f6b338dbce4d0fe", "a8a223e61234ad6e", "25d830e4c7ed3cf8", "fd3e817cbf2e401a", "b8e1d4c61e674a41", "5e43afdb681c32ef", "389860c0a067a699", "a9e5198b8015eb1f", "7b2ff4e3570dae60", "2b8e4ef54e969953", "46bcc47517311c94", "93c744389b3a3dc8", "c28823971dfceece", "b5afe19d28962480", "32d76767fbe04e63", "312ee5b8a648afa5", "9ac6d546755d7cdd", "60524a514b574f6d", "7b6dc4123e9ca85a", "0dfdd6cb16b01516", "8566d07a332847a3", "325210d1e0f2881c", "315368b374e383f4", "25c0755dc045356d", "f0a82293acc41b4c", "f818029a176f139e", "b4f7bd35c5e73046", "d10a9687d7b39b54", "6b684a8b7a8336a1", "93c26101860e2997", "cb53dd1a13350895", "51ffaff17eb73243", "cebef301f8539121", "ffa7e69a19d723fd", "5f21377c4e8f9d1a", "f0bd4816500fa4bd", "71d6f04e0fe3c0ae", "30d10cdd02f8569d", "8d13ac958c2de35e", "42b5266a7f0103a5", "fea08af4905f57f5", "0b38a42e161a6176", "acf7fefb734180c9", "ff529bd11c98a4fd"], "m3": ["a2471f21686866b8", "262f7c9cc0e98213", "c79700562602f335", "ba682f023dbccaaf", "6a39d4f0eb21010f", "f258233a4342b8a1", "1ab66f45206917fe", "45748fd726919ce0", "3cd0fdadb4d576a7", "554d8f78389bc855", "c0039d2440364475", "a09063ce201b385b", "c467a9393ceb2cec", "74a3b7d242b2b755", "4191abb3654a0e54", "4f5d4252c4e7bdbd", "a7391393355eac92", "3c44e27e6caacc1f", "bdc0ecc7313cccef", "2edb6edd87d819ff", "b4cf6a6aaa3b421a", "6387b7d1f85d14a0", "987d6988c11181f1", "7e1626679b3220bc", "7f0d89890920dd87", "93d2f3bd9b7ffd53", "79ce9458781d9162", "22824979eda36903", "8692e7d435e7570a", "e6290d1b970db821", "342e2810cac4829e", "1688a17e1a19f042", "8fd3e37aa7abbd0d", "fa0b358e0dbb9854", "551120087218cd2a", "8975e600b28f5151", "e0f6c32ec2af198b", "6f7a73692f7e89a3", "b5aedaf33f9f7b68", "3d1e2697aa4c74c8", "3412d7cec539de7a", "9166d36488dea2af", "898447600d788ba6", "0b524d04a735b0d4", "de41eac83880765a", "c68f661c7a7e6565", "369ee4110539e2c4", "fa49af8c795516bd", "e962632519dd8d33", "431614d9615053e8", "5a79cc92e09d9269", "65cd8254612a40eb", "d06c5ccb73d0e965", "7233529201e13fc1", "10670fbc2998cff8", "d61a07f12d9ea21e", "a4e1f8d8693a9927", "1e0e2ea0d60cb6d1", "8dd218002cd6ffc0", "940ae858ea448534", "f7b0c7144ebc0539", "ae13df489db1f683", "6be67020850f1ce4", "b8d4b51328c22b4d", "dd473a7eeeb9d74c", "3ce764149994fd5d", "9e8d29fcdef319d5", "9ee847449ca9ba9b", "c0a4191f44acbc74", "4834ec83d27b7529", "951265cf8cca9c1b", "184489f39d3798a8", "48a2d4961d6194ac", "241ffcd3f25db72f", "ee9f61af4f76e090", "470304554be1bde6", "102bf5d3f52d367d", "164b9a4ae19eab1c", "d6ed93bec9cff994", "f26962479097fbb3", "4dffb1840f4c77c7", "d51f140ce344902a", "f00405089a4611fd", "28df7d224e323fba", "c3634197d550ac41", "7641450611832cdd", "7fb5f13f87dd489c", "20a685903a228bd9", "8983376bfcd11abe", "fa448bb257c274b8", "27cd99bd6599ccf4", "621d3f8342384f23", "ef0ce6e48d430af3", "47a4159174d3223c", "9e97df4a3f027ec7", "7cbb572de44c9b02", "ac184f28413c2e43", "353d1d1a7050ceca", "76537db2b9366ed7", "ae84d779c48b54d5"], "m6": ["ef5326806236d743", "5cd4593b52941508", "e6e37e17b973670f", "1f5e62b0168e9b2d", "fa97a2767afdc867", "491b9388b2a24cec", "4bc735e96f96d105", "57f5b06b9ff7e0fa", "48195f371969d9e8", "7c23eefaeec2816d", "4d4695062f2752c8", "29239b28ce2db2ca", "6392d555d50918df", "b88b6323f568527b", "a3b71bac63fc06a1", "1f7a16962091f48e", "512c946d9018c05d", "e0053ec5dd345a4b", "0ee2c3ff3274e1f0", "5bab7919e4a77b1e", "188ec0139ac41ce5", "1230bd692f1e6d88", "7f715fa679b19b28", "b479ee71fd128ab7", "0ed54f5b52d8c23e", "bc1cbcd9df28c142", "e70f5312ab6ae6af", "871f7d82d29f49ea", "290ca111feb8b055", "857ace2470e43cd2", "a8f5778dc3de2b0a", "132fb94006f6f43b", "5b794bb0a04d6b5a", "4e938a9fc26e7587", "d14d741f6f008492", "5043c35c8c9d10d3", "dfeeaa430f3d3e01", "4830dc74bb0ae160", "ee4145fcf4d94a86", "9fdff98aca5744ee", "b4a56cb2b5570f86", "3c787bb63a2c9a13", "d52fd9a4f28054b0", "9951680a23e3193b", "42d2a25ffcee359f", "e96c96bbab0ec8a9", "39457a1ef20f86c7", "c1ff85d96cffeec1", "49eebf73aebca8f2", "2ca8822d7e9246a6", "14f84107e40d20ad", "64878e627a98fa32", "19dab8f82a3d04f6", "b3eb86c8c6e971e3", "d672f66ce39bc51c", "d88d6fb330b11c32", "919556deff907179", "993cebd1b19cfe33", "581d34ee5f8d4093", "15602b2a8f882324", "b17f7b0883067b16", "d4fbcfc56c10a726", "37f59fb17bbbffa6", "cbcea8988c005afd", "52e2b6d002774f43", "2f081945864f33cc", "88f2b1e99605ab82", "d71648070b9bf71a", "d1dcf4b8ea32612c", "833536060fa1d857", "5d3ec980aebca428", "60eee5e1072d67d9", "961cc5c475609a16", "95f50707f4a75aff", "99fe923ef590f833", "e5fcbdecfd527e86", "af9277bd920e0ab1", "5d7be9e40624961b", "19a8a742063e521f", "d6ac94eaa1dfe8cd", "40542bb3aea16f27", "30df750aaf599615", "a5bed53b311136ed", "b078fb28cd006a00", "bda1880c15a9b034", "689443d022c8aa7b", "867bf274a444054e", "f586b94d2f6d86c1", "64b7c9b21f207235", "fe55c41c9aff594d", "f6790e2536c03d92", "cd219ee8d30ac645", "f359cc50581bb5b3", "726d0ffef9e1037c", "536bf5c0e22ed95d", "f56cb72f70724f90", "e9bc9b7221c3aa39", "2d0dc843d6ac303b", "8d2878e7fb2cf7c6", "289ec2e54bc5b150"], "y1": ["fb50e4155a94f3b8", "1159641a4d9185a8", "7f13427efdca54b7", "37f63395a7249a07", "d6731a33679ba8df", "bc8f8eb73e1a623f", "a0c6c1c0998eda4d", "4919f97904d23369", "86ac49746c04ca4c", "e0525f5d67d4bd78", "c11c9a07a480ca6f", "9c36e5c5b841cebf", "3971ecaf8e61cadc", "4374d7547110778d", "d448dc0a6ca0b155", "6dc4afdea5ba8838", "563687ee0d4aa581", "fa1a34a82b64e84f", "34e13aee5b558626", "b4bb36dd530eacae", "c5f17f167665beda", "1508e1406f676235", "37f0dc053f8020df", "7a843d5e66f46c3e", "b85f9c18f52f8b8f", "2e4819765307c81d", "8fc0417e8bd0d3d9", "0a7ec175cbf8ba51", "d4388350c729452d", "b1573e33c1a3a7ef", "01a755326b53d3f6", "0bd02248d904a916", "bd08cc4aae1071c0", "660a1b3f3dd88095", "6420ab9fb4eee5c8", "9e9366423f2c7115", "7e2575cae60f7911", "ecdb86e7710fd952", "36ef4ff6b31f603f", "5e2febafed9c6696", "8fc148c1d6c6055e", "b8cac8201b4047a6", "a8b79fde4b1a8dad", "33b21f7d077cc061", "3c9beb1dc5f109ea", "501f277c2f791b57", "c717b9bdc145fe01", "7a25933e11acd854", "8d70a443eb3151a3", "a07d9328de614576", "8f16653f9653af35", "85e41565e5e14983", "6fad302f9ca4ea25", "639339b1b72ab47f", "635b14ccade77a7b", "66a142b548398835", "c1b1b2859b0c92a7", "35a674bed0c82fab", "5263b82991f5165a", "7585c56a1bcfc4c2", "0a12eaa73c25e509", "27d532b727e7bb22", "e86f8ff402c162f0", "a8f589d7a9e16233", "10323bee7aa6511b", "ded362940402577a", "7ef15c65097aeb66", "5a1dc57631d2857a", "bd59e839a61b4b66", "0f2cc5fc6d68f44d", "c1e2022542111798", "7c5b673235578edb", "56c59045bca9b8df", "b44af26ed38d48c7", "10bb96ab5682d96f", "a3247387b75943c1", "ec09fe418c5e0a0c", "ecfbfccbebf03d98", "c08d218fb304237a", "a27cd7da59888f2a", "f97a84c66e938758", "8873eb1990765a8f", "399b064e500f2db3", "4686474f1cdf2308", "b5c849f6780d6bcb", "fdfa57c8581ad604", "ba167e43a74daf22", "d391e93443c736f3", "fb8c2cf23b713b83", "9d4de2e118fdb50a", "afcdcc5f2be103e7", "aad6a0f114b08add", "bc0a838e953b546d", "8442d52746387d83", "b825988c44f85e50", "7359185a8bd5c6d4", "d67d1091b565abfd", "8ec51f32f05c761d", "dd8afe17e91d17a3", "b0db995c895bd91d"]};
const LANGS={python:'Python',javascript:'JavaScript',cpp:'C++',java:'Java',c:'C',html:'HTML',css:'CSS'};
const LV={easy:'سهل',medium:'متوسط',hard:'صعب'};
const XP={easy:10,medium:20,hard:35};
const TP={mcq:'اختيار من متعدد',tf:'صح أو خطأ',fill:'اكتب الإجابة'};
const PER=20,STAGES=10,TRIAL=900; // مدة التجربة المجانية بالثواني (15 دقيقة)
const TIERS=['مجاني',...PLANS.map(p=>'باقة '+p.name)];
const need=(lv,st)=>lv==='easy'?(st<=3?0:1):lv==='medium'?2:(st<=5?3:4);
const rng=a=>{const f=()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};return n=>Math.floor(f()*n)};
const seedOf=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).trim().toLowerCase().replace(/[<>\s]/g,'');
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const cleanCode=c=>{let s=String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');if(s.length!==10){const m=s.match(/[MY][136][A-Z0-9]{8}/);if(m)s=m[0]}return s.length===10?`${s.slice(0,2)}-${s.slice(2,6)}-${s.slice(6)}`:s};
const codeHash=async c=>(await sha(CFG.SALT+'|'+cleanCode(c))).slice(0,16);
const planOf=h=>PLANS.find(p=>(HASH[p.id]||[]).includes(h));

const OUT={python:e=>`print(${e})`,javascript:e=>`console.log(${e});`,cpp:e=>`cout << ${e};`,java:e=>`System.out.println(${e});`,c:e=>`printf("%d", ${e});`};
const DECL=(l,n,v)=>l==='python'?`${n} = ${v}`:l==='javascript'?`let ${n} = ${v};`:`int ${n} = ${v};`;
function prog(l,lv,r,st){
  const m=4+st,a=1+r(m),b=1+r(m),k=1+r(5),n=2+r(3+st%4);
  if(lv==='easy'){const o=['+','-','*'][r(3)],v=o==='+'?a+b:o==='-'?a-b:a*b;
    return{v,code:`${DECL(l,'a',a)}\n${DECL(l,'b',b)}\n${OUT[l](`a ${o} b`)}`,why:`a = ${a} وb = ${b}، فالناتج ${a} ${o} ${b} = ${v}.`}}
  if(lv==='medium'){const v=k*n*(n+1)/2;
    const loop=l==='python'?`s = 0\nfor i in range(1, ${n+1}):\n    s += i * ${k}`:`${DECL(l,'s',0)}\nfor (${l==='javascript'?'let':'int'} i = 1; i <= ${n}; i++) s += i * ${k};`;
    return{v,code:`${loop}\n${OUT[l]('s')}`,why:`الحلقة بتجمع i × ${k} من 1 إلى ${n}، فالمجموع ${v}.`}}
  const v=a*a-k+b*b-k;
  const fn={python:`def f(x):\n    return x * x - ${k}`,javascript:`const f = x => x * x - ${k};`,cpp:`int f(int x){ return x * x - ${k}; }`,java:`static int f(int x){ return x * x - ${k}; }`,c:`int f(int x){ return x * x - ${k}; }`}[l];
  return{v,code:`${fn}\n${OUT[l](`f(${a}) + f(${b})`)}`,why:`f(${a}) = ${a*a-k} وf(${b}) = ${b*b-k}، ومجموعهم ${v}.`}}
const POOL={
html:[['الوسم المستخدم لإنشاء رابط','<a>',['<link>','<href>','<url>']],['الوسم الذي يضع صورة في الصفحة','<img>',['<image>','<pic>','<src>']],['الوسم الخاص بأكبر عنوان في الصفحة','<h1>',['<h6>','<head>','<title>']],['الوسم الخاص بقائمة غير مرتبة','<ul>',['<ol>','<li>','<list>']],['الخاصية التي تضع النص البديل للصورة','alt',['title','src','name']],['الوسم الذي يحتوي محتوى الصفحة الظاهر','<body>',['<head>','<html>','<main>']],['الوسم الذي ينزل بالنص إلى سطر جديد','<br>',['<hr>','<nl>','<lb>']],['الوسم الذي ينشئ جدولًا','<table>',['<tab>','<grid>','<tr>']]],
css:[['الخاصية التي تغيّر لون النص','color',['background','font','border']],['الخاصية التي تغيّر لون الخلفية','background-color',['color','bg','fill']],['الخاصية التي تتحكم في حجم الخط','font-size',['text-size','size','font-style']],['القيمة التي تفعّل Flexbox مع الخاصية display','flex',['block','none','inline']],['الخاصية التي تضيف مسافة داخل العنصر','padding',['margin','border','gap']],['الخاصية التي تضيف مسافة خارج العنصر','margin',['padding','spacing','outline']],['الخاصية التي تدوّر زوايا العنصر','border-radius',['corner','radius','round']],['الرمز الذي يبدأ به محدد الكلاس','.',['#','*',':']]]};
function makeQ(lang,lv,st,n){
  const r=rng(seedOf(`${lang}|${lv}|${st}|${n}`)),tp=['mcq','tf','fill'][r(3)];
  const q={lang,lv,st,n,tp,need:need(lv,st),xp:XP[lv],hint:'خد وقتك وتتبّع الكود سطرًا بسطر.'};
  if(POOL[lang]){
    const [t,a,w]=POOL[lang][r(8)];q.hint='فكّر في الاسم المختصر المستخدم لهذا الغرض.';q.why=`الإجابة الصحيحة: ${a}`;
    if(tp==='mcq'){q.title=t;q.opts=shuf([a,...w],r);q.ans=a}
    else if(tp==='tf'){const ok=r(2)===0,s=ok?a:w[r(3)];q.title=`صح أم خطأ: ${t} هو ${s}`;q.opts=['صح','خطأ'];q.ans=ok?'صح':'خطأ'}
    else{q.title=`اكتب الإجابة: ${t}`;q.ans=a}
    return q}
  const p=prog(lang,lv,r,st);q.code=p.code;q.why=p.why;
  if(tp==='mcq'){q.title='ما ناتج تشغيل الكود التالي؟';const s=new Set([String(p.v)]);while(s.size<4)s.add(String(p.v+r(9)-4));q.opts=shuf([...s],r);q.ans=String(p.v)}
  else if(tp==='tf'){const ok=r(2)===0,s=ok?p.v:p.v+1+r(4);q.title=`صح أم خطأ: ناتج الكود التالي هو ${s}`;q.opts=['صح','خطأ'];q.ans=ok?'صح':'خطأ'}
  else{q.title='اكتب ناتج تشغيل الكود التالي';q.ans=String(p.v)}
  return q}
const isRight=(q,v)=>norm(v)===norm(q.ans);

/* ===== الواجهة ===== */
if(typeof document!=='undefined'){
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let user=ls.get('km_user'),sub=ls.get('km_sub'),pg=ls.get('km_prog')||{xp:0,done:{}};
const S={lang:'python',lv:'easy',st:1,n:1};
const tier=()=>sub&&Date.now()<sub.start+sub.months*2592e6?sub.tier:0;
const trialLeft=()=>Math.max(0,TRIAL-(ls.get('km_trial')||0));
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const wa=m=>`https://wa.me/${CFG.WA}?text=${encodeURIComponent(m)}`;
const toast=(m,c='')=>{const t=$('#toast');t.textContent=m;t.className='toast show '+c;clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='toast',3200)};
async function notify(event,d){if(!CFG.NOTIFY_URL)return;try{await fetch(CFG.NOTIFY_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({event,...d,time:new Date().toLocaleString('ar-EG')})})}catch(e){}}

function setUser(u){user=u;ls.set('km_user',u);auth();notify('تسجيل دخول',{name:u.name,email:u.email});toast('أهلًا '+u.name,'ok')}
function auth(){const b=$('#auth');
  if(user){b.innerHTML=`<span class="chip">${user.pic?`<img src="${esc(user.pic)}" alt="" referrerpolicy="no-referrer">`:''}${esc(user.name)}</span><button class="lnk" id="out">خروج</button>`;$('#out').onclick=()=>{user=null;ls.set('km_user',null);auth()};return}
  if(CFG.GOOGLE_CLIENT_ID&&window.google){b.innerHTML='';
    google.accounts.id.initialize({client_id:CFG.GOOGLE_CLIENT_ID,callback:r=>{try{const p=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));setUser({name:p.name,email:p.email,pic:p.picture})}catch(e){toast('تعذّر تسجيل الدخول','bad')}}});
    google.accounts.id.renderButton(b,{theme:'filled_black',size:'medium',text:'signin_with',locale:'ar'});return}
  b.innerHTML='<button class="btn amber sm" id="in">تسجيل الدخول بجوجل</button>';
  $('#in').onclick=()=>{const name=prompt('اسمك؟'),email=name&&prompt('بريدك الإلكتروني؟');if(name&&email)setUser({name:name.trim(),email:email.trim()})}}

const RANKS=[[700,'ماستر'],[300,'محترف'],[100,'متدرب'],[0,'مبتدئ']];
function stats(){const x=pg.xp,t=tier();
  $('#xp').textContent=x+' XP';$('#rk').textContent=RANKS.find(r=>x>=r[0])[1];$('#dn').textContent=Object.keys(pg.done).length;
  $('#sb').textContent=t?`${TIERS[t]} (باقي ${Math.ceil((sub.start+sub.months*2592e6-Date.now())/864e5)} يوم)`:trialLeft()?`تجربة مجانية: ${fmt(trialLeft())}`:'انتهت التجربة'}
function stages(){const s=$('#st');s.innerHTML='';for(let i=1;i<=STAGES;i++)s.add(new Option(`المرحلة ${i}${need(S.lv,i)>tier()?' (مقفولة)':''}`,i));s.value=S.st}

function show(){
  const box=$('#qbox'),req=need(S.lv,S.st);
  if(!tier()&&!trialLeft()){box.innerHTML=`<div class="lock"><svg><use href="#i-lock"/></svg><h3>انتهت التجربة المجانية (15 دقيقة)</h3><p>اشترك في باقة على واتساب واستلم كود التفعيل، أو اكتب الكود لو معاك.</p><div class="row"><a class="btn amber" href="#plans">اختر باقة</a><a class="btn ghost" href="#redeem">عندي كود</a></div></div>`;return}
  if(req>tier()){box.innerHTML=`<div class="lock"><svg><use href="#i-lock"/></svg><h3>المرحلة ${S.st} من المستوى ${LV[S.lv]} ضمن ${TIERS[req]}</h3><p>اشترك في الباقة أو أعلى منها، أو فعّل الكود اللي وصلك على واتساب.</p><div class="row"><a class="btn amber" href="#plans">اختر باقة</a><a class="btn ghost" href="#redeem">عندي كود</a></div></div>`;return}
  const q=makeQ(S.lang,S.lv,S.st,S.n),key=`${S.lang}|${S.lv}|${S.st}|${S.n}`;
  const body=q.tp==='fill'?`<div class="fill"><input id="fi" dir="ltr" placeholder="اكتب إجابتك" autocomplete="off"><button class="btn amber" id="chk">تحقق</button></div>`:q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
  box.innerHTML=`<div class="qh"><span class="tag">${LANGS[q.lang]}</span><span class="tag ${q.lv}">${LV[q.lv]}</span><span class="tag">${TP[q.tp]}</span><span class="cnt">${S.n} / ${PER}</span></div><div class="bar2"><i style="width:${S.n/PER*100}%"></i></div><h3>${esc(q.title)}</h3>${q.code?`<pre class="code" dir="ltr">${esc(q.code)}</pre>`:''}<div class="ans ${q.tp==='tf'?'tf':''}">${body}</div><div class="fb" id="fb" aria-live="polite"></div><div class="row nav"><button class="btn ghost" id="pv">السابق</button><button class="btn ghost" id="ht">تلميح</button><button class="btn amber" id="nx">التالي</button></div>`;
  const fb=$('#fb');
  const answer=(v,btn)=>{
    if(isRight(q,v)){
      fb.className='fb ok';fb.innerHTML=`إجابة صحيحة. ${esc(q.why)}`;
      box.querySelectorAll('.opt').forEach(o=>o.disabled=true);btn&&btn.classList.add('ok');
      if(!pg.done[key]){pg.done[key]=1;pg.xp+=q.xp;ls.set('km_prog',pg);stats();fb.insertAdjacentHTML('beforeend',`<span class="pop">+${q.xp} XP</span>`)}
    }else{fb.className='fb bad';fb.textContent='إجابة غير صحيحة، جرّب تاني.';btn&&(btn.classList.add('bad'),btn.disabled=true)}};
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(q.opts[b.dataset.i],b));
  if(q.tp==='fill'){$('#chk').onclick=()=>answer($('#fi').value);$('#fi').onkeydown=e=>e.key==='Enter'&&answer(e.target.value)}
  $('#ht').onclick=()=>{fb.className='fb';fb.textContent='تلميح: '+q.hint};
  $('#nx').onclick=()=>{S.n=S.n%PER+1;show()};$('#pv').onclick=()=>{S.n=S.n===1?PER:S.n-1;show()}}

async function redeem(raw){
  const m=$('#rm'),say=(t,c)=>{m.textContent=t;m.className='rmsg '+c};
  if(!raw.trim())return say('اكتب الكود الأول.','bad');
  if(!(window.crypto&&crypto.subtle))return say('المتصفح لا يدعم التحقق. افتح الموقع عبر رابط https.','bad');
  const h=await codeHash(raw),p=planOf(h);
  if(!p)return say('الكود غير صحيح. اتأكد إن الكيبورد إنجليزي وإن الكود مكتوب كامل، أو تواصل معنا على واتساب.','bad');
  const used=ls.get('km_used')||[];
  if(used.includes(h))return say('هذا الكود اتستخدم قبل كده على هذا الجهاز.','bad');
  used.push(h);ls.set('km_used',used);
  sub={tier:p.tier,months:p.months,start:Date.now()};ls.set('km_sub',sub);
  notify('تفعيل كود',{name:user?user.name:'زائر',email:user?user.email:'',plan:'باقة '+p.name,code:raw.trim().toUpperCase()});
  say(`تم تفعيل باقة ${p.name}. استمتع بالتدريب.`,'ok');toast('تم تفعيل الاشتراك','ok');stages();stats();show()}

/* تهيئة */
const lg=$('#lg'),lv=$('#lv');
for(const k in LANGS)lg.add(new Option(LANGS[k],k));for(const k in LV)lv.add(new Option(LV[k],k));
lg.onchange=()=>{S.lang=lg.value;S.n=1;show()};lv.onchange=()=>{S.lv=lv.value;S.st=1;S.n=1;stages();show()};$('#st').onchange=e=>{S.st=+e.target.value;S.n=1;show()};
$('.plans').innerHTML=PLANS.map(p=>`<article class="plan${p.hot?' hot':''}">${p.hot?'<span class="bdg">الأكثر طلبًا</span>':''}<h3>${p.name}</h3><div class="pr"><b>${p.price}</b> جنيه</div><ul>${p.perks.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${p.hot?'amber':'ghost'}" target="_blank" rel="noopener" href="${wa(`السلام عليكم، أريد الاشتراك في كود ماستر.\nالباقة: ${p.name}\nالسعر: ${p.price} جنيه\nبرجاء إرسال طرق الدفع وكود التفعيل.`)}">اشترك على واتساب</a></article>`).join('');
$('#rf').onsubmit=e=>{e.preventDefault();redeem($('#rc').value)};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa('السلام عليكم، أريد الاستفسار عن منصة كود ماستر.'));
$('#yr').textContent=new Date().getFullYear();
stages();show();stats();auth();addEventListener('load',auth);
setInterval(()=>{if(tier()||!trialLeft()||document.hidden)return;ls.set('km_trial',(ls.get('km_trial')||0)+1);stats();if(!trialLeft()){show();toast('انتهت التجربة المجانية. فعّل كود للمتابعة','bad')}},1000);

/* العرض المتحرك في أول الصفحة */
const demos=[['x = 3\nprint(x * 4)','12'],['console.log(2 + 5 * 2);','12'],['int a = 7, b = 5;\ncout << a - b;','2']];
const d=$('#demo'),dr=$('#demoRes');
if(matchMedia('(prefers-reduced-motion: reduce)').matches){d.textContent=demos[0][0];dr.textContent='الناتج: '+demos[0][1];dr.className='res on'}
else{let i=0;const run=()=>{const [c,o]=demos[i++%demos.length];let k=0;dr.className='res';d.textContent='';
  const t=setInterval(()=>{d.textContent=c.slice(0,++k);if(k>=c.length){clearInterval(t);dr.textContent='الناتج: '+o+' ✓';dr.className='res on';setTimeout(run,2600)}},55)};run()}
}
if(typeof module!=='undefined')module.exports={makeQ,need,PLANS,HASH,isRight,codeHash,planOf,LANGS,LV,PER,STAGES,prog,rng,seedOf};

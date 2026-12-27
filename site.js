{
const $=q=>document.querySelector(q),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const adres=n=>'https://erhanvarim.github.io/coffeekitap/'+n;

// Fotoğraflar yalnızca yaklaşınca yüklenir
const yukle=i=>{i.src=adres(i.dataset.s);i.removeAttribute('data-s')};
const goz=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){goz.unobserve(e.target);yukle(e.target)}}),{rootMargin:'1200px'});
document.querySelectorAll('img[data-s]').forEach(i=>goz.observe(i));

// Raf
const kitaplar=[...document.querySelectorAll('.k')];
const ac=k=>kitaplar.forEach(o=>{const a=o===k;o.classList.toggle('acik',a);o.querySelector('button').setAttribute('aria-expanded',a)});
kitaplar.forEach(k=>k.querySelector('button').addEventListener('click',()=>ac(k)));

// Kelime
const kel=$('#kahvalti');
const kg=new IntersectionObserver(l=>{if(l[0].isIntersecting){kg.disconnect();setTimeout(()=>kel.classList.add('bol'),500)}},{threshold:.9});
kg.observe(kel);kel.addEventListener('click',()=>kel.classList.toggle('bol'));

// Açılış: tek dokunuşla çekirdek açılır, kahve süte dökülür, süt bilgi saçar
const BILGI=[
["Latte, İtalyancada yalnızca süt demek.", "Kafka Dönüşüm'ü üç haftada yazdı.", "Tolstoy bisiklete binmeyi 67 yaşında öğrendi.", "İstanbul'un ilk kahvehaneleri 1550'lerde Tahtakale'de açıldı."],
["Macchiato, İtalyancada lekeli demek.", "Dostoyevski Kumarbaz'ı 26 günde bitirdi.", "Agatha Christie 1926'da 11 gün ortadan kayboldu.", "Kahverengi, adını kahveden aldı."],
["Cappuccino, adını Kapuçin rahiplerinin cübbe renginden aldı.", "Victor Hugo Sefiller'i sürgünde tamamladı.", "Mehmet Âkif, İstiklâl Marşı'nın para ödülünü bağışladı.", "Robinson'un yazarı üç gün teşhir direğinde kaldı."],
["Kahve çekirdeği aslında bir meyvenin tohumu.", "Küçük Prens, New York'ta yazıldı.", "Yaşar Kemal'in asıl adı Kemal Sadık Gökçeli'ydi.", "Pazartesi, pazar ertesinden geliyor."],
["Filtre kahve kâğıdını 1908'de Melitta Bentz buldu.", "Mary Shelley, Frankenstein'a 18 yaşında başladı.", "Orhan Pamuk, romanındaki müzeyi gerçekten kurdu.", "Kruvasan, Fransızcada hilal demek."],
["Moka, adını Yemen'deki bir limandan aldı.", "Kafka, yazdıklarının yakılmasını istemişti.", "Orhan Kemal, Nâzım Hikmet'le aynı koğuşta kaldı.", "Kolonya, adını Köln şehrinden aldı."],
["Bach, kahve için bir kantat besteledi.", "George Orwell'in asıl adı Eric Blair'di.", "Cemal Süreya, soyadındaki iki y'den birini attı.", "Robot kelimesi ilk kez bir tiyatro oyununda geçti."],
["Türk kahvesi 2013'te UNESCO listesine girdi.", "Suç ve Ceza önce bir dergide bölüm bölüm yayımlandı.", "Aziz Nesin'in asıl adı Mehmet Nusret'ti.", "Şah mat sözü Farsçadan geliyor."],
["Dünyada en çok kahveyi Brezilya üretiyor.", "Mark Twain'in asıl adı Samuel Clemens'ti.", "Sabahattin Ali, Almanca öğretmenliği yaptı.", "Sandviç, adını bir İngiliz kontundan aldı."],
["Arabika kahvesinin anavatanı Etiyopya.", "Don Kişot'un ilk cildi 1605'te yayımlandı.", "Piri Reis ünlü haritasını 1513'te çizdi.", "Lale, Hollanda'ya Osmanlı topraklarından gitti."]];
const N=88,KITAP=47,SICRA=64,SON=N-1;
const tuval=$('#tuval'),c=tuval.getContext('2d'),kare=[],[cof,kit]=document.querySelectorAll('#sahne h1 span');
const bolum=$('#acilis'),serit=$('#ayrac'),soz=$('#soz'),ipucu=$('#ipucu'),bilgi=$('#bilgi'),cek=$('#cekirdek'),dokunIsaret=$('#dokun');
const sira=[];for(const [x,y] of[[0,KITAP],[KITAP+1,SON]])for(const a of[8,4,2,1])for(let i=x;i<=y;i+=a)if(!sira.includes(i))sira.push(i);
for(let i=BILGI.length-1;i>1;i--){const j=1+Math.floor(Math.random()*i);[BILGI[i],BILGI[j]]=[BILGI[j],BILGI[i]]}
let cizili=-1,f=0,dokundu=false,set=0,bekle=0,once=0,calisiyor=false,sacildi=false;
const enYakin=h=>{for(let d=0;d<N;d++){if(kare[h-d])return h-d;if(kare[h+d])return h+d}return -1};
const ciz=()=>{const n=enYakin(Math.round(f));if(n<0||n===cizili)return;cizili=n;c.clearRect(0,0,800,800);c.drawImage(kare[n],0,0,800,800);$('#ilk').style.visibility='hidden'};
const ara=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const yaz=()=>bilgi.replaceChildren(...BILGI[set%BILGI.length].map(t=>Object.assign(document.createElement('li'),{textContent:t})));
yaz();
const boya=()=>{
  ciz();
  const u=ara(1,20,f),dar=innerWidth<=760,v=ara(48,57,f);
  cof.style.transform=`translateX(${-u*112}vw)`;kit.style.transform=`translateX(${u*112}vw)`;
  soz.style.opacity=ara(34,44,f)*(1-ara(KITAP+1,55,f));
  cek.style.setProperty('--golge',1-ara(KITAP,51,f)+ara(56,61,f));
  cek.style.setProperty('--am',(f>47&&f<60?88+12*ara(56,60,f):100)+'%');cek.style.setProperty('--gy',f>53?'15%':'26%');cek.style.setProperty('--ga',f>53?'-1.5%':'2%');
  cek.style.transform=`translate(-50%,-50%) scale(${dar?1-.2*v:1})`;
  const s=f>=(dar?79:SICRA+3);if(s!==sacildi){sacildi=s;bilgi.classList.toggle('sac',s)}
  const dur=f<1||f>=SON;ipucu.style.opacity=dur?1:0;ipucu.classList.toggle('son',f>=SON);dokunIsaret.style.top=f>=SON?'83%':'52%';dokunIsaret.classList.toggle('var',dur);ipucu.textContent=f>=SON?'Dokun, süt yeni bilgi saçsın':'Dokun, çekirdek açılsın';
};
const adim=z=>{
  const dt=Math.min(50,z-once);once=z;
  const hedef=dokundu||scrollY>3?SON:0;
  if(sakin)f=hedef;
  else if(hedef>f){
    if(f>=KITAP&&bekle<350&&f<KITAP+1){bekle+=dt;f=KITAP}
    else f=Math.min(hedef,f<KITAP?Math.min(KITAP,f+dt*KITAP/1000):f+dt*(SON-KITAP)/1500);
  }else if(hedef<f){f=Math.max(0,f-dt*.16);bekle=0}
  boya();
  if(f!==hedef)requestAnimationFrame(adim);else calisiyor=false;
};
const uyan=()=>{if(!calisiyor){calisiyor=true;once=performance.now();requestAnimationFrame(adim)}};
const kaydi=()=>{serit.style.transform=`translateY(${-94+94*Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))}%)`};
let enUst=0;
addEventListener('scroll',()=>{enUst=Math.max(enUst,scrollY);if(scrollY<=3&&enUst>40){dokundu=false;enUst=0}kaydi();uyan()},{passive:true});
addEventListener('resize',()=>{boya();kaydi()});
// Parmak değer değmez başlar; bitince her dokunuş yeni bilgi saçar
$('#sahne').addEventListener('pointerdown',()=>{if(f<SON){dokundu=true;uyan()}});
$('#sahne').addEventListener('click',()=>{dokundu=true;if(f>=SON){set++;bilgi.classList.remove('sac');sacildi=false;yaz();f=sakin?SON:SICRA-4;if(sakin)boya()}uyan()});
const indir=async()=>{while(sira.length){const i=sira.shift(),g=new Image();g.src=adres('f/'+String(i).padStart(2,'0')+'.webp');try{await g.decode();kare[i]=g;cizili=-1;ciz()}catch(e){}}};
for(let i=0;i<6;i++)indir();
boya();kaydi();if(scrollY>3)uyan();
}

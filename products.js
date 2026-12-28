/* ============================================================
   سيجماكو — ملف البيانات المشترك
   بيشتغل مع index.html (الموقع) و admin.html (لوحة الإدارة)
   التعديلات بتتخزن في متصفح الجهاز (localStorage).
   ============================================================ */

window.SEEKMAKO_SEED = [
  {id:1,  name:"كارت شاشة RTX 3060 Ti 8GB", cat:"كروت شاشة", cond:"new",  price:18500, old:21000, rating:4.8, pop:95, stock:5,
   specs:"8GB GDDR6 • DLSS • يشتغل 1440p", feats:["ضمان سنة","كرتونة كاملة","حالة المصنع"],
   prompt:"nvidia rtx graphics card product shot dark background rgb lighting"},
  {id:2,  name:"معالج Intel Core i5-12400F", cat:"معالجات", cond:"new", price:5400, old:6100, rating:4.7, pop:90, stock:12,
   specs:"6 نواة • 12 خيط • تردد حتى 4.4GHz", feats:["ضمان سنة","مع مروحة","أداء ممتاز للألعاب"],
   prompt:"intel core i5 cpu processor chip on dark reflective surface"},
  {id:3,  name:"رامة Kingston Fury 16GB DDR4", cat:"رامات", cond:"new", price:1650, old:1900, rating:4.6, pop:85, stock:20,
   specs:"3200MHz • RGB • خفض CH فائق", feats:["ضمان مدى الحياة","RGB","أداء عالي"],
   prompt:"ddr4 ram memory module rgb stick on dark background"},
  {id:4,  name:"لوحة أم ASUS B550M", cat:"لوحات أم", cond:"used", price:2200, old:3200, rating:4.5, pop:70, stock:3,
   specs:"سوكيت AM4 • PCIe 4.0 • حالى ممتازة", feats:["مستعمل بحالة الزيرو","مفحوصة فنياً","ضمان 6 شهور"],
   prompt:"asus atx motherboard close up dark studio background"},
  {id:5,  name:"SSD Samsung 980 1TB NVMe", cat:"تخزين", cond:"new", price:2500, old:2900, rating:4.9, pop:92, stock:15,
   specs:"1TB • NVMe M.2 • سرعة 3500MB/s", feats:["ضمان 5 سنين","سرعة فائقة","أصلي"],
   prompt:"nvme ssd m.2 drive product photo dark background"},
  {id:6,  name:"باور سبلاي Corsair CX650M", cat:"باور سبلاي", cond:"used", price:1900, old:2600, rating:4.4, pop:60, stock:2,
   specs:"650W • 80+ Bronze • نصف موديولار", feats:["مفحوص بالكامل","ضمان 6 شهور","هادئ"],
   prompt:"corsair power supply unit psu dark product shot"},
  {id:7,  name:"كارت شاشة GTX 1660 Super", cat:"كروت شاشة", cond:"used", price:7200, old:9500, rating:4.3, pop:78, stock:4,
   specs:"6GB GDDR6 • ممتاز لـ 1080p", feats:["مستعمل نظيف","تم تغيير البادج","ضمان 6 شهور"],
   prompt:"gtx graphics card gaming gpu dark background"},
  {id:8,  name:"معالج Ryzen 5 5600X", cat:"معالجات", cond:"used", price:4200, old:5600, rating:4.6, pop:74, stock:0,
   specs:"6 نواة • 12 خيط • AM4", feats:["حالة ممتازة","مفحوص","ضمان 6 شهور"],
   prompt:"amd ryzen cpu processor on dark surface product photo"},
  {id:9,  name:"رامة Corsair Vengeance 32GB", cat:"رامات", cond:"new", price:3200, old:3700, rating:4.7, pop:80, stock:8,
   specs:"2×16GB • 3600MHz • DDR4", feats:["ضمان مدى الحياة","أداء احترافي","RGB"],
   prompt:"corsair vengeance rgb ram kit dark background"},
  {id:10, name:"كيس Gaming RGB + 4 مراوح", cat:"كيسات", cond:"new", price:2400, old:2900, rating:4.5, pop:66, stock:6,
   specs:"وسط • زجاج مقوى • 4 مراوح RGB", feats:["تهوية ممتازة","تصميم عصري","RGB مدمج"],
   prompt:"gaming pc case with rgb fans glass panel dark"},
  {id:11, name:"مبرد مائي Cooler Master 240mm", cat:"تبريد", cond:"new", price:2800, old:3300, rating:4.6, pop:64, stock:5,
   specs:"مبرد سائل • 240mm • RGB", feats:["تبريد قوي","هادئ","تركيب سهل"],
   prompt:"aio liquid cpu cooler 240mm radiator rgb dark"},
  {id:12, name:"مونيتور 27\" 144Hz Gaming", cat:"شاشات", cond:"used", price:5800, old:7500, rating:4.5, pop:72, stock:3,
   specs:"27 بوصة • 144Hz • IPS 1ms", feats:["مستعمل بحالة ممتازة","بدون خدوش","ضمان 6 شهور"],
   prompt:"27 inch gaming monitor 144hz on desk dark background"},
  {id:13, name:"كيبورد ميكانيكي RGB", cat:"ملحقات", cond:"new", price:1350, old:1700, rating:4.4, pop:58, stock:14,
   specs:"ميكانيكي • RGB • سويتش أزرق", feats:["إحساس ممتاز","RGB","متين"],
   prompt:"mechanical rgb gaming keyboard dark product photo"},
  {id:14, name:"ماوس لوجيتك G502", cat:"ملحقات", cond:"used", price:850, old:1300, rating:4.7, pop:68, stock:9,
   specs:"16000 DPI • 11 زر • مبرمج", feats:["حالة جيدة","مفحوص","ضمان 3 شهور"],
   prompt:"logitech gaming mouse dark background product shot"},
  {id:15, name:"HDD Seagate 2TB", cat:"تخزين", cond:"used", price:900, old:1400, rating:4.2, pop:52, stock:7,
   specs:"2TB • 7200RPM • صحة 100%", feats:["فحص صحة كامل","هادئ","ضمان 6 شهور"],
   prompt:"internal hard disk drive hdd dark product photo"},
  {id:16, name:"معالج i7-12700K", cat:"معالجات", cond:"new", price:9800, old:11000, rating:4.8, pop:88, stock:4,
   specs:"12 نواة • 20 خيط • حتى 5GHz", feats:["ضمان سنة","أداء فائق","للألعاب والمونتاج"],
   prompt:"intel core i7 cpu chip dark reflective studio"}
];

window.SM = {
  KEY: "seekmako_products",
  /* تحميل المنتجات:
     1) بيانات السيرفر المشتركة (لو موجودة) — دي اللي بتظهر لكل الأجهزة
     2) تخزين المتصفح
     3) النسخة الأصلية */
  load(){
    if(Array.isArray(window.SEEKMAKO_SAVED) && window.SEEKMAKO_SAVED.length){
      return window.SEEKMAKO_SAVED;
    }
    try{
      const raw = localStorage.getItem(this.KEY);
      if(raw){
        const arr = JSON.parse(raw);
        if(Array.isArray(arr) && arr.length) return arr;
      }
    }catch(e){}
    return JSON.parse(JSON.stringify(window.SEEKMAKO_SEED));
  },
  /* الحفظ: في المتصفح + على السيرفر (لو متاح) عشان كل الأجهزة تشوف نفس البيانات */
  save(list){
    let err = null;
    try{ localStorage.setItem(this.KEY, JSON.stringify(list)); }catch(e){ err = e; }
    let req = null;
    try{
      req = fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(list)
      }).catch(() => null);
    }catch(e){}
    if(err) throw err;
    return req;
  },
  reset(){ localStorage.removeItem(this.KEY); },
  nextId(list){ return list.reduce((m,p) => Math.max(m, Number(p.id) || 0), 0) + 1; }
};

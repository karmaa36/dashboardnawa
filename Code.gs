/****************************************************************
 * نوى — مركز ملفات الكورسات (Asset Hub)  |  Google Sheet Web App
 * ----------------------------------------------------------------
 * مرة واحدة فقط:
 *   1) شغّلي الدالة setup()  (Run ▶ setup)  — هتكوّن الشيتات وتعبّيها.
 *   2) Deploy ▸ New deployment ▸ Web app
 *        - Execute as:  Me
 *        - Who has access:  اختاري حسب اللي عايزاه (تحت في الشرح)
 *   3) انسخي رابط الـ Web app وابعتيه للي تسمحي لهم.
 *
 * مين يقدر "يضيف/يحذف":  بس الإيميلات في EDITORS تحت.  الباقي يتفرّج بس.
 ****************************************************************/

const EDITORS = [
  'k.elshawky@nawa.edu.sa',
  'karamelshawky@gmail.com'
  // ضيفي إيميلات أي حد عايزاه يقدر يضيف/يحذف
];

/* ───────────── البيانات الأولية (تتكتب مرة واحدة في setup) ───────────── */
const SEED_COURSES = [
  ['coding','الترميز الطبي','Medical / Clinical Coding','🩺','#3b82f6','live','https://nawacourses.github.io/coding'],
  ['drg','DRG — المجموعات التشخيصية','DRG','🏥','#7c6af7','live','https://nawacourses.github.io/nawa-drg'],
  ['rcm','إدارة دورة الإيرادات RCM25','RCM25 — Billing','💳','#f59e0b','live','https://nawacourses.github.io/RCM25/'],
  ['auditing','تدقيق الترميز الطبي','Clinical Coding Auditing','🔎','#06b6d4','soon',''],
  ['hospital','إدارة المستشفيات','Hospital Management','🏨','#ec4899','soon',''],
  ['data','تحليل البيانات','Data Analysis','📈','#22c55e','soon',''],
  ['excel','Excel للقطاع الصحي','Excel for Healthcare','📊','#10b981','soon',''],
  ['python','Python للقطاع الصحي','Python for Healthcare','🐍','#9d8fff','paused',''],
  ['mapping','ربط الرموز الطبية','Medical Mapping','🧬','#f97316','soon','']
];

const SEED_LINKS = [
  ['coding','brief','بريف — Coding & DRG & RCM (سعودي)','https://docs.google.com/document/d/1jcxX31c8EOqgvtfXyTdguHVp1Ih1hSFpfw4GwQxAhxg/edit'],
  ['coding','brief','بريف — DRG & Coding','https://docs.google.com/document/d/1rGg-C059EyCcicsgccqHvY3fU8OXVYQSdljzq7JxIxo/edit'],
  ['coding','plan','خطة الحملة الكاملة (تحليل + هيكل + ميزانية)','https://docs.google.com/document/d/1AdwOPVZ0tO3aDamJ3b04alpIpGRttgn1-lMUGtiA6c8/edit'],
  ['coding','plan','حملة Meta — Coding (النسخة الأساسية)','https://docs.google.com/document/d/1jrBMNgj_ajfbY4yC-8P47nhZUitpGN4OL3G2r803Zks/edit'],
  ['coding','copy','كوبي الإعلانات — Meta+LinkedIn+Snapchat+Google','https://docs.google.com/document/d/1K71F01W-Kpw1TqK8NoR9qS5LLtiG4XpoELVxUq-TyL8/edit'],
  ['coding','copy','Meta Coding v2 — هيكل Ad Sets','https://docs.google.com/document/d/1ENIxLA5tQ8U8_xeux6YA1c2qjt7wSoxFHbwHlrKoDo4/edit'],
  ['coding','copy','Meta Coding v3 — UTM لكل Ad Set','https://docs.google.com/document/d/1VDIzH5LfTcsfClpYIHj9mxVN_wVArvbi-CmMsjsSFzk/edit'],

  ['drg','plan','استراتيجية حملة الإيميل (AIDA — 7 إيميلات)','https://docs.google.com/document/d/1Qx_6QXB-Be-k8biswA7NLwFp7-D2FpG9TbtvbInhYZ0/edit'],
  ['drg','plan','هيكل حملة Meta — كوبي بيست جاهز','https://docs.google.com/document/d/1QKXzVocQAH-CHFr3oMxDNJuV4og8bytrnp6vvI-5c7o/edit'],
  ['drg','copy','كوبي إعلانات DRG','https://docs.google.com/document/d/1cpaoWVQXO4gjqIHV7lWiDC33FNPGiiwxrFtF4H1Rwto/edit'],
  ['drg','copy','كوبي DRG — Meta','https://docs.google.com/document/d/1U9BziTSbapaxOQXDNVSR3kRUBgCaYTf8nIU3GW5yK1Q/edit'],
  ['drg','copy','كوبي DRG v2','https://docs.google.com/document/d/13Rklna1_h0tEP98AtrScwLLZaVQpM_94WNDeiycjNLo/edit'],
  ['drg','email','حملة الإيميل — UTM + Segments','https://docs.google.com/document/d/1G7hOV6FHlST24xkAwznA7HmfdtVL50nj1GpIXJPx7U0/edit'],
  ['drg','email','إيميل 3 — الفرصة الأخيرة (Last Call)','https://docs.google.com/document/d/1BxjceVrsBVMG9wASYmVVdU3ee8BcaQUBTwlKf4iFOqo/edit'],

  ['rcm','brief','بريف إعلانات RCM','https://docs.google.com/document/d/1pumqYBuqYs3L73RrbHrufgV-E90Gmn3kXWU9oPMPHbI/edit'],
  ['rcm','plan','خطة الاستهداف — Google + Meta + LinkedIn','https://docs.google.com/document/d/1odl7iBM_e3Dr-rAb2Xj3W-dPQqykuLRUUB5zxA51VNg/edit'],
  ['rcm','plan','خطة LinkedIn + Google Ads','https://docs.google.com/document/d/1HGwYjeIM2gkWokQ74i4IWXRZGItdo0hE5Obkk75CC1k/edit'],

  ['auditing','brief','بريف البرنامج (260 ساعة — اعتماد ثلاثي)','https://docs.google.com/document/d/1eSrHMLjX_70rFRSjW_Fc3z4htbGCctvrReWeDJQcoyM/edit'],
  ['auditing','sales','سكربت المبيعات الهاتفي','https://docs.google.com/document/d/1ZHo91TNOFv4cD9nvm6TSqOpYkGbw0Z94CzWhJJqw5vQ/edit'],
  ['auditing','sales','سكربت المبيعات (نسخة لهجة سعودية)','https://docs.google.com/document/d/1qEcjuES8zRjOGsdQu7JKSbhurlFy1JH6LDtVRQImEJA/edit'],

  ['hospital','brief','بريف / تعريف البرنامج','https://docs.google.com/document/d/1npBJYgThu3RfDM4WIN2eyP1xBeaN-ZlD-MPKjzn5mwU/edit'],
  ['hospital','brief','ملخص البرنامج (50 ساعة — KPIs والوحدات)','https://docs.google.com/document/d/1HUPjL24zJOWJAhSOSOgStx8Tw9eFUNl_6vvpkWHlIo4/edit'],

  ['data','copy','كابشن + تصاميم — Data Diploma (200 ساعة)','https://docs.google.com/document/d/11EKaB1vheHPf0uPuAiQzk9R7rrhj1amRAvJ5ZSthhwk/edit'],
  ['excel','copy','كابشن — مشترك مع دبلومة البيانات (DA + Excel)','https://docs.google.com/document/d/11EKaB1vheHPf0uPuAiQzk9R7rrhj1amRAvJ5ZSthhwk/edit'],
  ['python','plan','خطة الحملة (Meta → WhatsApp — 100 ليد)','https://docs.google.com/document/d/1YduNeibNxmt7Ab2BXDDut-KoTLxW0_BIDuTuMBVHoSY/edit'],
  ['mapping','copy','كابشن — Mapping (SBS / GTIN / GMDN — TurboCoder)','https://docs.google.com/document/d/1kRslP7NhlbszpwR1bb5YnKs8f3BcRhaEJpAMIUYwEuI/edit']
];

const SEED_GLOBAL = [
  ['متتبّع الحملات (Google Sheet)','الميزانية والإنفاق والليدز','📊','#22c55e','https://docs.google.com/spreadsheets/d/1NKZP2auFu92ip0MyNwwF6gUkpiPMfbbwMtCkLR6qrsk/edit'],
  ['لينكات UTM — كل المنصات والكورسات','utm_tracking_links','🔗','#a855f7','https://docs.google.com/document/d/1d88uV_TPMvyigDX2yCN0xSOe-q1BTfpk96kihggZW84/edit'],
  ['Google Tag Manager','GTM-TLKJMSDW','🏷️','#f97316','https://tagmanager.google.com/'],
  ['مكتبة التصاميم — APRIL DESIGN','تصاميم إبريل','🎨','#06b6d4','https://drive.google.com/drive/folders/1Sy5wcvCGOs53wVN5WLiBubNLib-emuQG'],
  ['تصاميم — CAROUSEL','كاروسيل','🖼️','#06b6d4','https://drive.google.com/drive/folders/1KWj_CCFk4H1GjU4uTOw2R05YJYE9m53B'],
  ['تصاميم — مقاس بوست','بوستات','🟪','#06b6d4','https://drive.google.com/drive/folders/1OrI44KRN-2qklVObcneL4y3y7mErXb5H'],
  ['تصاميم — مقاس استوري','ستوريز','📱','#06b6d4','https://drive.google.com/drive/folders/1ChO_TFuZNLOLx_Wn2qRUXPf1UQm1tryl'],
  ['فولدر نوى الرئيسي','الدرايف','📁','#7c6af7','https://drive.google.com/drive/folders/1-qJ742aBExX-hOhXNkrjfx792o7lOYJL']
];

/* ───────────── الإعداد لمرة واحدة ───────────── */
function setup(){
  ensureSheet_('Courses', ['id','name_ar','en','icon','color','status','landing'], SEED_COURSES);
  ensureSheet_('Links',   ['id','course_id','category','title','url'],
               SEED_LINKS.map(function(r){ return [Utilities.getUuid(), r[0], r[1], r[2], r[3]]; }));
  ensureSheet_('Global',  ['title','sub','icon','color','url'], SEED_GLOBAL);
}

function ensureSheet_(name, headers, rows){
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0){
    sh.getRange(1,1,1,headers.length).setValues([headers]).setFontWeight('bold');
    if (rows.length) sh.getRange(2,1,rows.length,headers.length).setValues(rows);
    sh.setFrozenRows(1);
  }
  return sh;
}

/* ───────────── الويب ───────────── */
function doGet(){
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('نوى — مركز ملفات الكورسات')
    .addMetaTag('viewport','width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function canEdit_(){
  const e = (Session.getActiveUser().getEmail() || '').toLowerCase();
  return e && EDITORS.map(function(x){return x.toLowerCase();}).indexOf(e) >= 0;
}

function readSheet_(name){
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const vals = sh.getDataRange().getValues();
  const head = vals.shift();
  return vals.filter(function(r){ return r.join('') !== ''; }).map(function(r){
    const o = {}; head.forEach(function(h,i){ o[h] = r[i]; }); return o;
  });
}

function getData(){
  return {
    canEdit: canEdit_(),
    user:    Session.getActiveUser().getEmail() || '',
    courses: readSheet_('Courses'),
    links:   readSheet_('Links'),
    global:  readSheet_('Global')
  };
}

function addLink(courseId, category, title, url){
  if (!canEdit_()) throw new Error('ليس لديك صلاحية الإضافة');
  if (!title || !url) throw new Error('اكتبي اسم الملف والرابط');
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Links')
    .appendRow([Utilities.getUuid(), courseId, category, title, url]);
  return getData();
}

function deleteLink(id){
  if (!canEdit_()) throw new Error('ليس لديك صلاحية الحذف');
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Links');
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++){
    if (vals[i][0] === id){ sh.deleteRow(i + 1); break; }
  }
  return getData();
}

function addCourse(id, name, en, icon, color, status, landing){
  if (!canEdit_()) throw new Error('ليس لديك صلاحية');
  if (!id || !name) throw new Error('اكتبي معرّف الكورس واسمه');
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Courses')
    .appendRow([id, name, en || '', icon || '📄', color || '#7c6af7', status || 'soon', landing || '']);
  return getData();
}

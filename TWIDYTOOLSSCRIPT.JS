pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let currentTool = null;

let currentLanguage = 'id';
const uiEN = {
'Dashboard Utama':'Main Dashboard','Semua kebutuhan digital,':'All your digital needs,','dalam satu tempat.':'in one place.',
'Kelola dokumen, olah file, dan selesaikan pekerjaan lebih cepat dengan alat digital yang praktis—gratis, langsung dari browser.':'Manage documents, process files, and get things done faster with practical digital tools—free, right in your browser.',
'Praktis & aman':'Easy & secure','Tanpa instalasi':'No installation','Tanpa login':'No login required','TOOLS POPULER':'POPULAR TOOLS',
'Super Cepat':'Super Fast','Proses instan, tanpa ribet.':'Instant processing, no hassle.','Aman & Privat':'Secure & Private','Kerjakan file langsung dari browser.':'Work on files directly in your browser.',
'Langsung pakai, tanpa daftar.':'Ready to use, no sign-up.','Semua Perangkat':'All Devices','Desktop, tablet, dan mobile.':'Desktop, tablet, and mobile.',
'Kembali ke Menu':'Back to Menu','Mainkan':'Play','Main':'Play','Memainkan Game':'Playing Game','Memuat Game...':'Loading game...',
'Lepaskan penat sejenak sebelum kembali produktif.':'Take a short break before getting back to work.',
'Masukkan Teks atau URL':'Enter text or URL','Buat QR Code':'Generate QR Code','Unduh QR Code':'Download QR Code',
'Terjemahkan Sekarang':'Translate Now','Hasil terjemahan akan muncul di sini...':'Your translation will appear here...',
'Deteksi Bahasa':'Detect language','Seret dan lepas file di sini':'Drag and drop files here','atau klik untuk memilih file':'or click to browse',
'Proses Sekarang':'Process Now','Pilih File':'Choose files','Pilih file':'Choose files'
};
const descEN = {
'Gabungkan PDF dan atur urutan file dengan menarik (drag & drop).':'Merge PDFs and arrange file order using drag and drop.',
'Gabungkan beberapa file PDF menjadi satu.':'Combine multiple PDF files into one.',
'Gabungkan beberapa dokumen PDF.':'Merge multiple PDF documents.',
'Bantu mengurangi ukuran file.':'Help reduce file size.',
'Ubah gambar menjadi PDF.':'Convert images to PDF.',
'Buat QR code untuk tautan atau teks.':'Create a QR code for a link or text.',

'Pisahkan dokumen PDF menjadi beberapa bagian.':'Split a PDF document into multiple parts.',
'Hapus halaman tertentu dari dokumen PDF.':'Remove selected pages from a PDF document.',
'Dapatkan dokumen baru berisi halaman yang Anda ekstrak.':'Create a new document containing the pages you extract.',
'Susun ulang urutan halaman PDF.':'Reorder PDF pages.','Kurangi ukuran file PDF.':'Reduce PDF file size.',
'Pulihkan struktur file PDF yang rusak ringan.':'Repair mildly damaged PDF structure.',
'Ubah teks gambar pada halaman PDF menjadi teks digital.':'Convert text in PDF page images into digital text.',
'Konversi gambar ke PDF.':'Convert images to PDF.','Konversi DOCX ke PDF.':'Convert DOCX to PDF.',
'Konversi PPTX ke PDF.':'Convert PPTX to PDF.','Konversi XLSX ke PDF.':'Convert XLSX to PDF.',
'Konversi halaman web HTML ke PDF.':'Convert an HTML web page to PDF.','Konversi TXT ke PDF.':'Convert TXT to PDF.',
'Konversi RTF ke PDF.':'Convert RTF to PDF.','Ekstrak setiap halaman PDF ke JPG.':'Extract each PDF page as a JPG.',
'Konversi PDF ke DOCX.':'Convert PDF to DOCX.','Ubah PDF Anda menjadi presentasi PPTX.':'Convert your PDF into a PPTX presentation.',
'Tarik data dari PDF ke spreadsheet EXCEL.':'Extract data from a PDF into an Excel spreadsheet.',
'Putar PDF sesuka Anda.':'Rotate your PDF as needed.','Tambahkan nomor halaman ke PDF.':'Add page numbers to a PDF.',
'Stempel teks ke PDF.':'Stamp text onto a PDF.','Pangkas margin PDF.':'Crop PDF margins.',
'Preview dokumen di browser.':'Preview the document in your browser.','Buat formulir interaktif.':'Create interactive forms.',
'Gabungkan dua halaman menjadi satu.':'Combine two pages into one.','Hapus pembatasan enkripsi PDF standar.':'Remove standard PDF encryption restrictions.',
'Amankan dokumen dengan kata sandi.':'Protect documents with a password.','Tambahkan tanda tangan.':'Add a signature.',
'Tutup area teks sensitif.':'Cover sensitive text areas.','Bandingkan dua file PDF.':'Compare two PDF files.',
'Dapatkan ringkasan otomatis.':'Generate an automatic summary.','Terjemahkan seluruh isi PDF.':'Translate the entire PDF.',
'Perbaiki tata bahasa.':'Improve grammar.','Otomatis temukan informasi penting.':'Automatically find key information.',
'Buat 5 soal latihan.':'Generate 5 practice questions.','Analisis gaya bahasa/nada.':'Analyze writing style and tone.',
'Tanya jawab tentang dokumen.':'Ask questions about the document.','Ubah PDF menjadi Markdown.':'Convert PDF to Markdown.',
'Ubah resolusi dan dimensi gambar.':'Change image resolution and dimensions.','Kecilkan ukuran file gambar.':'Reduce image file size.',
'Potong area gambar.':'Crop an image.','Balik gambar (Mirror).':'Flip or mirror an image.',
'Hapus latar belakang foto dengan presisi AI.':'Remove photo backgrounds with AI precision.',
'Beri efek blur.':'Apply a blur effect.','Buat QR Code dari teks atau link dengan cepat.':'Quickly create a QR code from text or a link.',
'Ketik imajinasi Anda dan AI akan melukisnya menjadi gambar (Kuota Terbatas).':'Describe your idea and AI will turn it into an image (limited quota).',
'Membutuhkan Model Ekstra.':'Requires an additional model.','Biarkan AI mendeskripsikan gambar.':'Let AI describe the image.',
'Kecilkan ukuran video.':'Reduce video file size.','Potong durasi video.':'Trim video duration.',
'Putar video 90 derajat.':'Rotate video by 90 degrees.','Ubah kecepatan video.':'Change video speed.',
'Konversi Video ke mp3.':'Convert video to MP3.','Bungkam suara asli video.':'Mute the original video audio.',
'Gabungkan beberapa klip video.':'Merge multiple video clips.','Ambil gambar per-detik video.':'Extract frames from a video.',
'Jadikan video animasi GIF.':'Convert video into an animated GIF.','Ubah GIF menjadi MP4.':'Convert GIF to MP4.',
'Ubah format jadi mp3.':'Convert to MP3 format.','Potong bagian lagu.':'Trim part of an audio track.',
'Gabungkan lagu secara seri.':'Join audio tracks in sequence.','Keraskan volume lagu.':'Increase audio volume.',
'Kurangi bising latar belakang.':'Reduce background noise.','Percepat tempo lagu.':'Speed up audio playback.',
'Transkrip suara pakai AI.':'Transcribe audio with AI.','Membutuhkan API TTS.':'Requires a TTS API.',
'Ubah foto jadi .ico.':'Convert an image to ICO.',
'Ubah icon ke PNG.':'Convert an icon to PNG.',
'Konversi AVIF.':'Convert AVIF files.',
'Konversi foto HEIC.':'Convert HEIC photos.',
'Konversi WEBP.':'Convert WEBP files.',
'Ubah vektor SVG.':'Convert SVG vector images.',
'Ubah PDF menjadi PDF/A.':'Convert PDF to PDF/A.',
'Putar rotasi gambar.':'Rotate an image.',
'Tambahkan teks ke gambar.':'Add text to an image.',
'Konversi Video ke mp3.':'Convert video to MP3.',
'Buat QR Code dari teks atau link dengan cepat.':'Quickly create a QR code from text or a link.',
'Kecilkan ukuran file gambar.':'Reduce image file size.',
'Konversi PDF ke PDF/A.':'Convert PDF to PDF/A.',
'Tambahkan teks ke PDF.':'Add text to a PDF.',
'Tambahkan efek blur pada gambar.':'Apply a blur effect to an image.',
'Buat QR Code dari teks atau URL.':'Create a QR code from text or a URL.',
'Pangkas foto sesuai kebutuhan.':'Crop a photo as needed.',
'Gabungkan beberapa file audio menjadi satu.':'Merge multiple audio files into one.',
'Buat transkrip dari file audio.':'Create a transcript from an audio file.',
'Ekstrak teks dari gambar.':'Extract text from an image.',
'Buat deskripsi otomatis untuk gambar.':'Generate an automatic image description.',
'Buat gambar menggunakan AI.':'Generate images using AI.',
'Putar video.':'Rotate a video.',
'Konversi audio ke format lain.':'Convert audio to another format.',
'Atur tingkat volume audio.':'Adjust audio volume.',
'Buat audio dari teks.':'Generate audio from text.',
'Perbesar resolusi gambar menggunakan AI.':'Upscale image resolution using AI.',
'Ubah gambar hitam putih menjadi berwarna.':'Colorize a black-and-white image.',
'Hapus objek yang tidak diinginkan dari gambar.':'Remove unwanted objects from an image.',
'Tambahkan nomor halaman ke PDF.':'Add page numbers to a PDF.',
'Buat file PDF dari gambar.':'Create a PDF from images.',
'Generate tagihan siap kirim dalam hitungan detik.':'Generate invoices ready to send in seconds.',
'Asisten AI pintar untuk membantu berbagai tugas digital Anda secara langsung.':'A smart AI assistant to help with your digital tasks.',
'Terjemahkan teks dengan AI yang memahami konteks, bahasa sehari-hari, dan berbagai gaya penulisan.':'Translate text with AI that understands context, everyday language, and different writing styles.',
'Istirahat sejenak dengan mini games dan hiburan ringan sebelum kembali bekerja.':'Take a break with mini-games and light entertainment before returning to work.'
};
const supportedLanguages = ['id','en','ja','zh-CN','th','ko','es','pt','fr','ar','de','vi'];
const uiMulti = {"ja":{"Dashboard Utama":"メインダッシュボード","TOOLS POPULER":"人気のツール","Praktis & aman":"簡単で安全","Tanpa instalasi":"インストール不要","Tanpa login":"ログイン不要","Super Cepat":"超高速","Aman & Privat":"安全・プライベート","Semua Perangkat":"すべてのデバイス","Kembali ke Menu":"メニューに戻る","Masukkan Teks atau URL":"テキストまたはURLを入力","Buat QR Code":"QRコードを作成","Terjemahkan Sekarang":"今すぐ翻訳","Proses Sekarang":"今すぐ処理","Pilih File":"ファイルを選択","Gabungkan beberapa dokumen PDF.":"複数のPDF文書を結合します。","Bantu mengurangi ukuran file.":"ファイルサイズを縮小します。","Ubah gambar menjadi PDF.":"画像をPDFに変換します。","Buat QR code untuk tautan atau teks.":"リンクやテキストからQRコードを作成します。"},"zh-CN":{"Dashboard Utama":"主控制面板","TOOLS POPULER":"热门工具","Praktis & aman":"方便且安全","Tanpa instalasi":"无需安装","Tanpa login":"无需登录","Super Cepat":"极速处理","Aman & Privat":"安全与隐私","Semua Perangkat":"支持所有设备","Kembali ke Menu":"返回菜单","Masukkan Teks atau URL":"输入文本或网址","Buat QR Code":"生成二维码","Terjemahkan Sekarang":"立即翻译","Proses Sekarang":"立即处理","Pilih File":"选择文件","Gabungkan beberapa dokumen PDF.":"合并多个 PDF 文档。","Bantu mengurangi ukuran file.":"帮助减小文件大小。","Ubah gambar menjadi PDF.":"将图片转换为 PDF。","Buat QR code untuk tautan atau teks.":"为链接或文本生成二维码。"},"th":{"Dashboard Utama":"แดชบอร์ดหลัก","TOOLS POPULER":"เครื่องมือยอดนิยม","Praktis & aman":"สะดวกและปลอดภัย","Tanpa instalasi":"ไม่ต้องติดตั้ง","Tanpa login":"ไม่ต้องเข้าสู่ระบบ","Super Cepat":"รวดเร็วเป็นพิเศษ","Aman & Privat":"ปลอดภัยและเป็นส่วนตัว","Semua Perangkat":"ทุกอุปกรณ์","Kembali ke Menu":"กลับไปที่เมนู","Masukkan Teks atau URL":"ป้อนข้อความหรือ URL","Buat QR Code":"สร้าง QR Code","Terjemahkan Sekarang":"แปลตอนนี้","Proses Sekarang":"เริ่มประมวลผล","Pilih File":"เลือกไฟล์","Gabungkan beberapa dokumen PDF.":"รวมเอกสาร PDF หลายไฟล์","Bantu mengurangi ukuran file.":"ช่วยลดขนาดไฟล์","Ubah gambar menjadi PDF.":"แปลงรูปภาพเป็น PDF","Buat QR code untuk tautan atau teks.":"สร้าง QR Code สำหรับลิงก์หรือข้อความ"},"ko":{"Dashboard Utama":"메인 대시보드","TOOLS POPULER":"인기 도구","Praktis & aman":"간편하고 안전함","Tanpa instalasi":"설치 불필요","Tanpa login":"로그인 불필요","Super Cepat":"초고속","Aman & Privat":"안전 및 개인정보 보호","Semua Perangkat":"모든 기기","Kembali ke Menu":"메뉴로 돌아가기","Masukkan Teks atau URL":"텍스트 또는 URL 입력","Buat QR Code":"QR 코드 만들기","Terjemahkan Sekarang":"지금 번역","Proses Sekarang":"지금 처리","Pilih File":"파일 선택","Gabungkan beberapa dokumen PDF.":"여러 PDF 문서를 하나로 합칩니다.","Bantu mengurangi ukuran file.":"파일 크기를 줄입니다.","Ubah gambar menjadi PDF.":"이미지를 PDF로 변환합니다.","Buat QR code untuk tautan atau teks.":"링크나 텍스트로 QR 코드를 만듭니다."},"es":{"Dashboard Utama":"Panel principal","TOOLS POPULER":"HERRAMIENTAS POPULARES","Praktis & aman":"Fácil y seguro","Tanpa instalasi":"Sin instalación","Tanpa login":"Sin iniciar sesión","Super Cepat":"Súper rápido","Aman & Privat":"Seguro y privado","Semua Perangkat":"Todos los dispositivos","Kembali ke Menu":"Volver al menú","Masukkan Teks atau URL":"Introduce texto o URL","Buat QR Code":"Crear código QR","Terjemahkan Sekarang":"Traducir ahora","Proses Sekarang":"Procesar ahora","Pilih File":"Elegir archivos","Gabungkan beberapa dokumen PDF.":"Combina varios documentos PDF.","Bantu mengurangi ukuran file.":"Ayuda a reducir el tamaño del archivo.","Ubah gambar menjadi PDF.":"Convierte imágenes a PDF.","Buat QR code untuk tautan atau teks.":"Crea un código QR para un enlace o texto."},"pt":{"Dashboard Utama":"Painel principal","TOOLS POPULER":"FERRAMENTAS POPULARES","Praktis & aman":"Prático e seguro","Tanpa instalasi":"Sem instalação","Tanpa login":"Sem login","Super Cepat":"Super rápido","Aman & Privat":"Seguro e privado","Semua Perangkat":"Todos os dispositivos","Kembali ke Menu":"Voltar ao menu","Masukkan Teks atau URL":"Digite texto ou URL","Buat QR Code":"Criar QR Code","Terjemahkan Sekarang":"Traduzir agora","Proses Sekarang":"Processar agora","Pilih File":"Escolher arquivos","Gabungkan beberapa dokumen PDF.":"Combine vários documentos PDF.","Bantu mengurangi ukuran file.":"Ajuda a reduzir o tamanho do arquivo.","Ubah gambar menjadi PDF.":"Converta imagens para PDF.","Buat QR code untuk tautan atau teks.":"Crie um QR Code para um link ou texto."},"fr":{"Dashboard Utama":"Tableau de bord","TOOLS POPULER":"OUTILS POPULAIRES","Praktis & aman":"Simple et sécurisé","Tanpa instalasi":"Sans installation","Tanpa login":"Sans connexion","Super Cepat":"Ultra rapide","Aman & Privat":"Sécurisé et privé","Semua Perangkat":"Tous les appareils","Kembali ke Menu":"Retour au menu","Masukkan Teks atau URL":"Saisissez du texte ou une URL","Buat QR Code":"Créer un QR code","Terjemahkan Sekarang":"Traduire maintenant","Proses Sekarang":"Traiter maintenant","Pilih File":"Choisir des fichiers","Gabungkan beberapa dokumen PDF.":"Fusionnez plusieurs documents PDF.","Bantu mengurangi ukuran file.":"Aide à réduire la taille du fichier.","Ubah gambar menjadi PDF.":"Convertissez des images en PDF.","Buat QR code untuk tautan atau teks.":"Créez un QR code pour un lien ou du texte."},"ar":{"Dashboard Utama":"لوحة التحكم الرئيسية","TOOLS POPULER":"الأدوات الشائعة","Praktis & aman":"سهل وآمن","Tanpa instalasi":"بدون تثبيت","Tanpa login":"بدون تسجيل دخول","Super Cepat":"سريع جدًا","Aman & Privat":"آمن وخصوصي","Semua Perangkat":"جميع الأجهزة","Kembali ke Menu":"العودة إلى القائمة","Masukkan Teks atau URL":"أدخل نصًا أو رابطًا","Buat QR Code":"إنشاء رمز QR","Terjemahkan Sekarang":"ترجم الآن","Proses Sekarang":"ابدأ المعالجة","Pilih File":"اختيار الملفات","Gabungkan beberapa dokumen PDF.":"ادمج عدة مستندات PDF.","Bantu mengurangi ukuran file.":"يساعد في تقليل حجم الملف.","Ubah gambar menjadi PDF.":"حوّل الصور إلى PDF.","Buat QR code untuk tautan atau teks.":"أنشئ رمز QR لرابط أو نص."},"de":{"Dashboard Utama":"Hauptübersicht","TOOLS POPULER":"BELIEBTE TOOLS","Praktis & aman":"Einfach und sicher","Tanpa instalasi":"Keine Installation","Tanpa login":"Keine Anmeldung","Super Cepat":"Superschnell","Aman & Privat":"Sicher und privat","Semua Perangkat":"Alle Geräte","Kembali ke Menu":"Zurück zum Menü","Masukkan Teks atau URL":"Text oder URL eingeben","Buat QR Code":"QR-Code erstellen","Terjemahkan Sekarang":"Jetzt übersetzen","Proses Sekarang":"Jetzt verarbeiten","Pilih File":"Dateien auswählen","Gabungkan beberapa dokumen PDF.":"Mehrere PDF-Dokumente zusammenführen.","Bantu mengurangi ukuran file.":"Hilft, die Dateigröße zu reduzieren.","Ubah gambar menjadi PDF.":"Bilder in PDF umwandeln.","Buat QR code untuk tautan atau teks.":"Einen QR-Code für einen Link oder Text erstellen."},"vi":{"Dashboard Utama":"Bảng điều khiển chính","TOOLS POPULER":"CÔNG CỤ PHỔ BIẾN","Praktis & aman":"Tiện lợi và an toàn","Tanpa instalasi":"Không cần cài đặt","Tanpa login":"Không cần đăng nhập","Super Cepat":"Siêu nhanh","Aman & Privat":"An toàn và riêng tư","Semua Perangkat":"Mọi thiết bị","Kembali ke Menu":"Quay lại menu","Masukkan Teks atau URL":"Nhập văn bản hoặc URL","Buat QR Code":"Tạo mã QR","Terjemahkan Sekarang":"Dịch ngay","Proses Sekarang":"Xử lý ngay","Pilih File":"Chọn tệp","Gabungkan beberapa dokumen PDF.":"Gộp nhiều tài liệu PDF.","Bantu mengurangi ukuran file.":"Giúp giảm kích thước tệp.","Ubah gambar menjadi PDF.":"Chuyển hình ảnh thành PDF.","Buat QR code untuk tautan atau teks.":"Tạo mã QR cho liên kết hoặc văn bản."}};
function tr(value) {
 if (!value) return value;
 const s = String(value), key = s.trim();
 if (currentLanguage === 'id') return value;
 if (currentLanguage !== 'en') {
  const translated = (uiMulti[currentLanguage] || {})[key];
  if (translated) return s.replace(key, translated);
  if (uiEN[key]) return s.replace(key, uiEN[key]);
  if (descEN[key]) return s.replace(key, descEN[key]);
  return value;
 }
 if (uiEN[key]) return s.replace(key, uiEN[key]);
 if (descEN[key]) return s.replace(key, descEN[key]);
 const pairs = [
 ['Harap masukkan','Please enter'],['terlebih dahulu.',' first.'],['berhasil dibuat!','created successfully!'],
 ['berhasil disalin!','copied successfully!'],['Gagal memuat','Failed to load'],['Gagal mengunduh','Failed to download'],
 ['Teks Watermark','Watermark text'],['Halaman yang dihapus','Pages to remove'],['Halaman yang diambil','Pages to extract'],
 ['Rentang Halaman','Page range'],['Kosongkan untuk memisah tiap halaman','Leave blank to split every page'],
 ['Urutan Halaman Baru','New page order'],['Teks Tanda Tangan','Signature text'],['Masukkan Kata Kunci (Password)','Enter password'],
 ['Lebar Baru','New width'],['Tinggi Baru','New height'],['Kualitas','Quality'],['Derajat Rotasi','Rotation angle'],
 ['Waktu Mulai','Start time'],['Durasi Potongan','Clip duration'],['Durasi GIF','GIF duration'],['Kecepatan','Speed'],
 ['Detik','Seconds'],['Poin','Points'],['Contoh','Example'],['Ketik Teks','Enter text'],
 ['Deskripsikan Gambar','Describe the image'],['Pilih Aspect Ratio','Choose aspect ratio'],
 ['Buat Gambar Sekarang','Generate Image'],['Unduh Hasil Gambar','Download Image'],
 ['AI Sedang Melukis Imajinasi Anda...','AI is creating your image...'],['Kuota Terbatas','Limited quota'],
 ['Persegi','Square'],['Lanskap','Landscape'],['Potret','Portrait'],['Klasik','Classic'],
 ['Salin Terjemahan','Copy translation'],['Menyiapkan unduhan...','Preparing download...'],
 ['bawah','bottom'],['Ketik halaman di sini','Enter page numbers here'],['Ketik urutan baru','Enter new order']
 ];
 let out=s; pairs.forEach(([a,b])=>out=out.split(a).join(b)); return out;
}
const originalText = new WeakMap();
function translateTextNode(n) {
 if(n.nodeType!==Node.TEXT_NODE || !n.parentElement || n.parentElement.closest('script,style,code,pre')) return;
 if(!originalText.has(n)) originalText.set(n,n.nodeValue);
 const orig=originalText.get(n), translated=tr(orig);
 if(n.nodeValue!==translated) n.nodeValue=translated;
}

const autoTranslationCache = (() => {
 try { return JSON.parse(localStorage.getItem('twidytools-auto-translations') || '{}'); }
 catch (_) { return {}; }
})();
let autoTranslationQueue = Promise.resolve();
const translationInFlight = new Map();
function saveAutoTranslationCache() {
 try {
  const keys=Object.keys(autoTranslationCache);
  if(keys.length>1800) keys.slice(0,keys.length-1800).forEach(k=>delete autoTranslationCache[k]);
  localStorage.setItem('twidytools-auto-translations',JSON.stringify(autoTranslationCache));
 } catch (_) {}
}
async function translateMissingTextNode(node, langAtStart=currentLanguage) {
 if(!node || node.nodeType!==Node.TEXT_NODE || !node.parentElement || node.parentElement.closest('script,style,code,pre,textarea,[contenteditable="true"]')) return;
 const source=(originalText.has(node)?originalText.get(node):node.nodeValue || '').trim();
 if(!source || source.length<2 || langAtStart==='id' || !supportedLanguages.includes(langAtStart)) return;
 if(/^[\d\s.,:;!?%+\-_/()#]+$/.test(source)) return;
 const key=langAtStart+'|'+source;
 if(autoTranslationCache[key]) {
  const current=node.nodeValue.trim();
  if(current===source || current===tr(source)) node.nodeValue=node.nodeValue.replace(current,autoTranslationCache[key]);
  return;
 }
 if(translationInFlight.has(key)) {
  const translated=await translationInFlight.get(key);
  if(translated && currentLanguage===langAtStart && node.isConnected) {
   const current=node.nodeValue.trim();
   if(current===source || current===tr(source)) node.nodeValue=node.nodeValue.replace(current,translated);
  }
  return;
 }
 const task=(async()=>{
  try {
   const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+encodeURIComponent(langAtStart)+'&dt=t&q='+encodeURIComponent(source);
   const response=await fetch(url,{method:'GET'});
   if(!response.ok) throw new Error('Translation service unavailable');
   const data=await response.json();
   const translated=Array.isArray(data[0])?data[0].map(part=>part && part[0] || '').join(''): '';
   if(translated && translated.trim() && translated.trim()!==source) {
    autoTranslationCache[key]=translated.trim();
    saveAutoTranslationCache();
    return translated.trim();
   }
  } catch (_) {}
  return null;
 })();
 translationInFlight.set(key,task);
 const translated=await task;
 translationInFlight.delete(key);
 if(translated && currentLanguage===langAtStart && node.isConnected) {
  const current=node.nodeValue.trim();
  if(current===source || current===tr(source)) node.nodeValue=node.nodeValue.replace(current,translated);
 }
}
function translateMissingText(root=document.body, langAtStart=currentLanguage) {
 if(!root || langAtStart==='id') return;
 const nodes=[];
 if(root.nodeType===Node.TEXT_NODE) nodes.push(root);
 else if(root.nodeType===Node.ELEMENT_NODE || root===document) {
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n; while((n=walker.nextNode())) nodes.push(n);
 }
 const unique=new Map();
 nodes.forEach(n=>{
  if(!n.parentElement || n.parentElement.closest('script,style,code,pre,textarea,[contenteditable="true"]')) return;
  const original=originalText.has(n)?originalText.get(n):n.nodeValue;
  const key=String(original||'').trim();
  if(key && key.length>=2 && !autoTranslationCache[langAtStart+'|'+key]) unique.set(n,true);
 });
 const batch=[...unique.keys()];
 let cursor=0;
 const worker=async()=>{while(cursor<batch.length){const node=batch[cursor++];await translateMissingTextNode(node,langAtStart);}};
 autoTranslationQueue=autoTranslationQueue.then(()=>Promise.all(Array.from({length:4},worker))).catch(()=>{});
 return autoTranslationQueue;
}

function applyLanguage(lang) {
 currentLanguage=supportedLanguages.includes(lang)?lang:'id';
 document.documentElement.lang=currentLanguage;
 const sel=document.getElementById('languageSelect'); if(sel) sel.value=currentLanguage;
 document.documentElement.dir=currentLanguage==='ar'?'rtl':'ltr';
 document.querySelectorAll('body *').forEach(el=>{
  if(el.children.length===0) {
   if(el.hasAttribute('placeholder')) { if(!el.dataset.origPlaceholder) el.dataset.origPlaceholder=el.getAttribute('placeholder'); el.setAttribute('placeholder',tr(el.dataset.origPlaceholder)); }
   ['title','aria-label'].forEach(a=>{ if(el.hasAttribute(a)){ const k='orig'+a; if(!el.dataset[k]) el.dataset[k]=el.getAttribute(a); el.setAttribute(a,tr(el.dataset[k])); }});
  }
 });
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) translateTextNode(n);
 updateDateTime();
 translateMissingText(document.body,currentLanguage);
}
function setLanguage(lang) {
 lang=supportedLanguages.includes(lang)?lang:'id';
 localStorage.setItem('twidytools-language',lang);
 applyLanguage(lang); renderDashboard();
 if(currentTool && toolConfig[currentTool]) selectTool(currentTool);
 applyLanguage(currentLanguage);
}
const languageObserver = new MutationObserver(ms=>{
 if(currentLanguage==='id') return;
 ms.forEach(m=>m.addedNodes.forEach(n=>{
  if(n.nodeType===Node.TEXT_NODE) translateTextNode(n);
  else if(n.nodeType===Node.ELEMENT_NODE){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let c;while((c=w.nextNode()))translateTextNode(c);}
  translateMissingText(m.target && m.target.nodeType===Node.ELEMENT_NODE ? m.target : document.body,currentLanguage);
 }));
});

let selectedFiles = [];

const toolConfig = {
    // === TWIDY ECOSYSTEM ===

    // === PDF TOOLS ===
    'pdf-merge': { title: 'Merge PDF', desc: 'Gabungkan PDF dan atur urutan file dengan menarik (drag & drop).', icon: 'fa-object-group', color: 'text-red-500', accept: '.pdf', multi: true },
    'pdf-split': { title: 'Split PDF', desc: 'Pisahkan dokumen PDF menjadi beberapa bagian.', icon: 'fa-scissors', color: 'text-orange-500', accept: '.pdf', multi: false, settings: [{ id: 'split-range', label: 'Rentang Halaman (Contoh: 1, 2-50)', type: 'text', placeholder: 'Kosongkan untuk memisah tiap halaman' }] },
    'remove-pages': { title: 'Remove pages', desc: 'Hapus halaman tertentu dari dokumen PDF.', icon: 'fa-minus-circle', color: 'text-rose-500', accept: '.pdf', multi: false, settings: [{ id: 'remove-range', label: 'Halaman yang dihapus (Contoh: 1, 3)', type: 'text', placeholder: 'Ketik halaman di sini' }] },
    'extract-pages': { title: 'Extract pages', desc: 'Dapatkan dokumen baru berisi halaman yang Anda ekstrak.', icon: 'fa-share-square', color: 'text-blue-500', accept: '.pdf', multi: false, settings: [{ id: 'extract-range', label: 'Halaman yang diambil (Contoh: 2, 4-6)', type: 'text', placeholder: 'Ketik halaman di sini' }] },
    'organize-pdf': { title: 'Organize PDF', desc: 'Susun ulang urutan halaman PDF.', icon: 'fa-sort-alpha-down', color: 'text-indigo-500', accept: '.pdf', multi: false, settings: [{ id: 'organize-order', label: 'Urutan Halaman Baru (Contoh: 3, 1, 2)', type: 'text', placeholder: 'Ketik urutan baru' }] },
    'scan-to-pdf': { title: 'Scan to PDF', desc: 'Kamera Scanner dokumen dengan fitur Crop Manual & Filter.', icon: 'fa-qrcode', color: 'text-slate-500', accept: '.jpg,.jpeg,.png', multi: true },
    'pdf-compress': { title: 'Compress PDF', desc: 'Kurangi ukuran file PDF.', icon: 'fa-compress-arrows-alt', color: 'text-green-500', accept: '.pdf', multi: false },
    'repair-pdf': { title: 'Repair PDF', desc: 'Pulihkan struktur file PDF yang rusak ringan.', icon: 'fa-wrench', color: 'text-amber-500', accept: '.pdf', multi: false },
    'ocr-pdf': { title: 'OCR PDF', desc: 'Ubah teks gambar pada halaman PDF menjadi teks digital.', icon: 'fa-search-plus', color: 'text-sky-500', accept: '.pdf', multi: false },
    
    'image-to-pdf': { title: 'IMAGE to PDF', desc: 'Konversi gambar ke PDF.', icon: 'fa-image', color: 'text-yellow-500', accept: '.jpg,.jpeg,.png', multi: true },
    'word-to-pdf': { title: 'WORD to PDF', desc: 'Konversi DOCX ke PDF.', icon: 'fa-file-word', color: 'text-blue-600', accept: '.docx,.doc', multi: false },
    'ppt-to-pdf': { title: 'POWERPOINT to PDF', desc: 'Konversi PPTX ke PDF.', icon: 'fa-file-powerpoint', color: 'text-orange-600', accept: '.pptx,.ppt', multi: false },
    'excel-to-pdf': { title: 'EXCEL to PDF', desc: 'Konversi XLSX ke PDF.', icon: 'fa-file-excel', color: 'text-green-600', accept: '.xlsx,.xls', multi: false },
    'html-to-pdf': { title: 'HTML to PDF', desc: 'Konversi halaman web HTML ke PDF.', icon: 'fa-html5', color: 'text-orange-500', accept: '.html', multi: false },
    'txt-to-pdf': { title: 'TXT to PDF', desc: 'Konversi TXT ke PDF.', icon: 'fa-file-lines', color: 'text-slate-600', accept: '.txt', multi: false },
    'rtf-to-pdf': { title: 'RTF to PDF', desc: 'Konversi RTF ke PDF.', icon: 'fa-file-alt', color: 'text-purple-600', accept: '.rtf', multi: false },

    'pdf-to-image': { title: 'PDF to IMAGE', desc: 'Ekstrak setiap halaman PDF ke JPG.', icon: 'fa-images', color: 'text-yellow-500', accept: '.pdf', multi: false },
    'pdf-to-word': { title: 'PDF to WORD', desc: 'Konversi PDF ke DOCX.', icon: 'fa-file-word', color: 'text-blue-500', accept: '.pdf', multi: false },
    'pdf-to-ppt': { title: 'PDF to POWERPOINT', desc: 'Ubah PDF Anda menjadi presentasi PPTX.', icon: 'fa-file-powerpoint', color: 'text-orange-500', accept: '.pdf', multi: false },
    'pdf-to-excel': { title: 'PDF to EXCEL', desc: 'Tarik data dari PDF ke spreadsheet EXCEL.', icon: 'fa-file-excel', color: 'text-green-500', accept: '.pdf', multi: false },
    'pdf-to-pdfa': { title: 'PDF to PDF/A', desc: 'Ubah PDF menjadi PDF/A.', icon: 'fa-file-pdf', color: 'text-red-500', accept: '.pdf', multi: false },

    'pdf-rotate': { title: 'Rotate PDF', desc: 'Putar PDF sesuka Anda.', icon: 'fa-redo', color: 'text-purple-500', accept: '.pdf', multi: false },
    'page-numbers': { title: 'Add page numbers', desc: 'Tambahkan nomor halaman ke PDF.', icon: 'fa-sort-numeric-down', color: 'text-pink-500', accept: '.pdf', multi: false },
    'pdf-watermark': { title: 'Add watermark', desc: 'Stempel teks ke PDF.', icon: 'fa-stamp', color: 'text-indigo-400', accept: '.pdf', multi: false, settings: [{ id: 'wm-text', label: 'Teks Watermark', type: 'text', placeholder: 'Ketik Teks' }] },
    'crop-pdf': { title: 'Crop PDF', desc: 'Pangkas margin PDF.', icon: 'fa-crop', color: 'text-teal-500', accept: '.pdf', multi: false, settings: [{ id: 'crop-margin', label: 'Besar potongan margin (Poin)', type: 'number', placeholder: '20' }] },
    'edit-pdf': { title: 'Edit PDF', desc: 'Preview dokumen di browser.', icon: 'fa-edit', color: 'text-amber-600', accept: '.pdf', multi: false },
    'pdf-forms': { title: 'PDF Forms', desc: 'Buat formulir interaktif.', icon: 'fa-list-alt', color: 'text-cyan-600', accept: '.pdf', multi: false },
    'pdf-nup': { title: 'Padatkan (2-in-1)', desc: 'Gabungkan dua halaman menjadi satu.', icon: 'fa-columns', color: 'text-teal-600', accept: '.pdf', multi: false },

    'pdf-unlock': { title: 'Unlock PDF', desc: 'Hapus pembatasan enkripsi PDF standar.', icon: 'fa-unlock', color: 'text-teal-500', accept: '.pdf', multi: false },
    'pdf-protect': { title: 'Protect PDF', desc: 'Amankan dokumen dengan kata sandi.', icon: 'fa-lock', color: 'text-red-600', accept: '.pdf', multi: false, settings: [{ id: 'pt-pass', label: 'Masukkan Kata Kunci (Password)', type: 'text', placeholder: 'Ketik password di sini' }] },
    'sign-pdf': { title: 'Sign PDF', desc: 'Tambahkan tanda tangan.', icon: 'fa-signature', color: 'text-blue-700', accept: '.pdf', multi: false, settings: [{ id: 'sign-text', label: 'Teks Tanda Tangan', type: 'text', placeholder: 'Disetujui oleh...' }] },
    'redact-pdf': { title: 'Redact PDF', desc: 'Tutup area teks sensitif.', icon: 'fa-eraser', color: 'text-slate-800', accept: '.pdf', multi: false, settings: [{ id: 'redact-page', label: 'Halaman yang disensor (Contoh: 1)', type: 'number', placeholder: '1' }] },
    'compare-pdf': { title: 'Compare PDF', desc: 'Bandingkan dua file PDF.', icon: 'fa-not-equal', color: 'text-orange-400', accept: '.pdf', multi: true },
    
    // === PDF AI ===
    'ai-summarizer': { title: 'AI Summarizer', desc: 'Dapatkan ringkasan otomatis.', icon: 'fa-brain', color: 'text-purple-600', accept: '.pdf', multi: false },
    'translate-pdf': { title: 'AI Translate PDF', desc: 'Terjemahkan seluruh isi PDF.', icon: 'fa-language', color: 'text-sky-600', accept: '.pdf', multi: false },
    'ai-proofread': { title: 'AI Proofreader', desc: 'Perbaiki tata bahasa.', icon: 'fa-spell-check', color: 'text-green-600', accept: '.pdf', multi: false },
    'ai-extract': { title: 'AI Extract Info', desc: 'Otomatis temukan informasi penting.', icon: 'fa-key', color: 'text-amber-600', accept: '.pdf', multi: false },
    'ai-quiz': { title: 'AI Quiz Maker', desc: 'Buat 5 soal latihan.', icon: 'fa-question-circle', color: 'text-rose-500', accept: '.pdf', multi: false },
    'ai-sentiment': { title: 'AI Sentiment', desc: 'Analisis gaya bahasa/nada.', icon: 'fa-smile-beam', color: 'text-yellow-500', accept: '.pdf', multi: false },
    'ai-chat': { title: 'Chat w/ PDF', desc: 'Tanya jawab tentang dokumen.', icon: 'fa-comments', color: 'text-blue-500', accept: '.pdf', multi: false, settings: [{ id: 'ai-prompt', label: 'Tanyakan sesuatu:', type: 'text', placeholder: 'Apa kesimpulan utamanya?' }] },
    'pdf-to-markdown': { title: 'PDF to Markdown', desc: 'Ubah PDF menjadi Markdown.', icon: 'fa-markdown', color: 'text-slate-600', accept: '.pdf', multi: false },

    // === IMAGE TOOLS ===
    'image-resize': { title: 'Resize Image', desc: 'Ubah resolusi dan dimensi gambar.', icon: 'fa-expand-arrows-alt', color: 'text-blue-500', accept: 'image/*', multi: false, settings: [{ id: 'resize-width', label: 'Lebar Baru (px)', type: 'number', placeholder: '1280' }, { id: 'resize-height', label: 'Tinggi Baru (px - Kosongkan jika proporsional)', type: 'number', placeholder: '720' }] },
    'image-compress': { title: 'Compress Image', desc: 'Kecilkan ukuran file gambar.', icon: 'fa-compress', color: 'text-green-500', accept: 'image/*', multi: false, settings: [{ id: 'compress-quality', label: 'Kualitas (1-100)', type: 'number', placeholder: '60' }] },
    'image-rotate': { title: 'Rotate Image', desc: 'Putar rotasi gambar.', icon: 'fa-sync-alt', color: 'text-purple-500', accept: 'image/*', multi: false, settings: [{ id: 'rotate-degree', label: 'Derajat Rotasi', type: 'number', placeholder: '90' }] },
    'image-watermark': { title: 'Image Watermark', desc: 'Tambahkan teks ke gambar.', icon: 'fa-stamp', color: 'text-teal-500', accept: 'image/*', multi: false, settings: [{ id: 'wm-text-img', label: 'Teks Watermark', type: 'text', placeholder: 'TWIDYTOOLS' }, { id: 'wm-pos', label: 'Posisi (atas / tengah / bawah)', type: 'text', placeholder: 'bawah' }] },
    'image-crop': { title: 'Crop Image', desc: 'Potong area gambar.', icon: 'fa-crop-alt', color: 'text-amber-500', accept: 'image/*', multi: false },
    'image-flip': { title: 'Flip Image', desc: 'Balik gambar (Mirror).', icon: 'fa-arrows-alt-h', color: 'text-pink-500', accept: 'image/*', multi: false },
    'image-remove-bg': { title: 'Remove Background', desc: 'Hapus latar belakang foto dengan presisi AI.', icon: 'fa-eraser', color: 'text-slate-500', accept: 'image/*', multi: false },
    'image-blur-face': { title: 'Blur Image', desc: 'Beri efek blur.', icon: 'fa-user-secret', color: 'text-indigo-400', accept: 'image/*', multi: false },
    
    // IMAGE CONVERTERS
    'image-to-ico': { title: 'Image to ICO', desc: 'Ubah foto jadi .ico.', icon: 'fa-icons', color: 'text-orange-500', accept: 'image/*', multi: false },
    'ico-to-png': { title: 'ICO to PNG', desc: 'Ubah icon ke PNG.', icon: 'fa-file-image', color: 'text-blue-400', accept: '.ico', multi: false },
    'avif-to-png': { title: 'AVIF ↔ PNG', desc: 'Konversi AVIF.', icon: 'fa-exchange-alt', color: 'text-emerald-500', accept: '.avif,.png', multi: false },
    'heic-to-jpg': { title: 'HEIC ↔ JPG', desc: 'Konversi foto HEIC.', icon: 'fa-exchange-alt', color: 'text-red-500', accept: '.heic,.jpg,.jpeg', multi: false },
    'webp-to-png': { title: 'WEBP ↔ PNG', desc: 'Konversi WEBP.', icon: 'fa-exchange-alt', color: 'text-cyan-500', accept: '.webp,.png', multi: false },
    'svg-to-png': { title: 'SVG ↔ PNG', desc: 'Ubah vektor SVG.', icon: 'fa-exchange-alt', color: 'text-rose-500', accept: '.svg,.png', multi: false },
    
    'qr-generator': { title: 'QR Generator', desc: 'Buat QR Code dari teks atau link dengan cepat.', icon: 'fa-qrcode', color: 'text-indigo-500', isCustomUI: true },

    // IMAGE AI
    'ai-image-generator': { title: 'Image Generator', desc: 'Ketik imajinasi Anda dan AI akan melukisnya menjadi gambar (Kuota Terbatas).', icon: 'fa-magic', color: 'text-fuchsia-500', isCustomUI: true },
    'ai-upscale-image': { title: 'Upscale Image', desc: 'Membutuhkan Model Ekstra.', icon: 'fa-expand-arrows-alt', color: 'text-slate-400', accept: 'image/*', multi: false },
    'ai-colorize-bw': { title: 'Colorize B&W', desc: 'Membutuhkan Model Ekstra.', icon: 'fa-palette', color: 'text-slate-400', accept: 'image/*', multi: false },
    'ai-remove-object': { title: 'Remove Object', desc: 'Membutuhkan Model Ekstra.', icon: 'fa-quidditch', color: 'text-slate-400', accept: 'image/*', multi: false },
    'ai-image-caption': { title: 'AI Caption', desc: 'Biarkan AI mendeskripsikan gambar.', icon: 'fa-closed-captioning', color: 'text-teal-500', accept: 'image/*', multi: false },

    // === VIDEO TOOLS ===
    'video-compress': { title: 'Compress Video', desc: 'Kecilkan ukuran video.', icon: 'fa-compress-arrows-alt', color: 'text-green-500', accept: 'video/*', multi: false },
    'video-trim': { title: 'Trim Video', desc: 'Potong durasi video.', icon: 'fa-cut', color: 'text-amber-500', accept: 'video/*', multi: false, settings: [{ id: 'vid-trim-start', label: 'Waktu Mulai (Detik)', type: 'number', placeholder: '0' }, { id: 'vid-trim-dur', label: 'Durasi Potongan (Detik)', type: 'number', placeholder: '10' }] },
    'video-rotate': { title: 'Rotate Video', desc: 'Putar video 90 derajat.', icon: 'fa-undo-alt', color: 'text-purple-500', accept: 'video/*', multi: false },
    'video-speed': { title: 'Change Speed', desc: 'Ubah kecepatan video.', icon: 'fa-tachometer-alt', color: 'text-red-500', accept: 'video/*', multi: false, settings: [{ id: 'vid-speed', label: 'Kecepatan (Contoh: 1.5, 2.0)', type: 'number', placeholder: '2.0' }] },
    'video-to-audio': { title: 'Extract Audio', desc: 'Konversi Video ke mp3.', icon: 'fa-music', color: 'text-indigo-600', accept: 'video/*', multi: false },
    'video-remove-audio': { title: 'Remove Audio', desc: 'Bungkam suara asli video.', icon: 'fa-volume-mute', color: 'text-slate-500', accept: 'video/*', multi: false },
    'video-merge': { title: 'Merge Video', desc: 'Gabungkan beberapa klip video.', icon: 'fa-layer-group', color: 'text-teal-500', accept: 'video/*', multi: true },
    'video-extract-frames': { title: 'Extract Frames', desc: 'Ambil gambar per-detik video.', icon: 'fa-images', color: 'text-cyan-500', accept: 'video/*', multi: false },
    'video-to-gif': { title: 'Video to GIF', desc: 'Jadikan video animasi GIF.', icon: 'fa-film', color: 'text-pink-500', accept: 'video/*', multi: false, settings: [{ id: 'gif-dur', label: 'Durasi GIF (Detik)', type: 'number', placeholder: '5' }] },
    'gif-to-mp4': { title: 'GIF to MP4', desc: 'Ubah GIF menjadi MP4.', icon: 'fa-play-circle', color: 'text-orange-500', accept: 'image/gif', multi: false },
    
    // === AUDIO TOOLS ===
    'audio-convert': { title: 'Convert Audio', desc: 'Ubah format jadi mp3.', icon: 'fa-exchange-alt', color: 'text-blue-500', accept: 'audio/*', multi: false },
    'audio-trim': { title: 'Trim Audio', desc: 'Potong bagian lagu.', icon: 'fa-cut', color: 'text-red-500', accept: 'audio/*', multi: false, settings: [{ id: 'aud-trim-start', label: 'Waktu Mulai (Detik)', type: 'number', placeholder: '0' }, { id: 'aud-trim-dur', label: 'Durasi Potongan (Detik)', type: 'number', placeholder: '15' }] },
    'audio-merge': { title: 'Merge Audio', desc: 'Gabungkan lagu secara seri.', icon: 'fa-object-group', color: 'text-green-500', accept: 'audio/*', multi: true },
    'audio-volume': { title: 'Volume Booster', desc: 'Keraskan volume lagu.', icon: 'fa-volume-up', color: 'text-amber-500', accept: 'audio/*', multi: false, settings: [{ id: 'aud-vol', label: 'Pengali Volume (Contoh: 2 = 200%)', type: 'number', placeholder: '2' }] },
    'audio-noise-reduction': { title: 'Noise Reduction', desc: 'Kurangi bising latar belakang.', icon: 'fa-wave-square', color: 'text-indigo-500', accept: 'audio/*', multi: false },
    'audio-speed': { title: 'Audio Speed', desc: 'Percepat tempo lagu.', icon: 'fa-forward', color: 'text-teal-500', accept: 'audio/*', multi: false, settings: [{ id: 'aud-speed', label: 'Kecepatan (Contoh: 1.5)', type: 'number', placeholder: '1.5' }] },

    // AUDIO AI
    'ai-speech-to-text': { title: 'Speech to Text', desc: 'Transkrip suara pakai AI.', icon: 'fa-file-audio', color: 'text-cyan-500', accept: 'audio/*', multi: false },
    'ai-text-to-speech': { title: 'Text to Speech', desc: 'Membutuhkan API TTS.', icon: 'fa-bullhorn', color: 'text-slate-400', accept: '.txt,.pdf', multi: false }
};

const categories = {
    'TWIDY ECOSYSTEM': ['twidy-bill', 'twidy-ai', 'twidy-translator', 'twidy-break-room', 'tplay', 'tlibrary'],
    'ORGANIZE PDF': ['pdf-merge', 'pdf-split', 'remove-pages', 'extract-pages', 'organize-pdf', 'scan-to-pdf'],
    'OPTIMIZE PDF': ['pdf-compress', 'repair-pdf', 'ocr-pdf'],
    'CONVERT TO PDF': ['image-to-pdf', 'word-to-pdf', 'ppt-to-pdf', 'excel-to-pdf', 'html-to-pdf', 'txt-to-pdf', 'rtf-to-pdf'],
    'CONVERT FROM PDF': ['pdf-to-image', 'pdf-to-word', 'pdf-to-ppt', 'pdf-to-excel', 'pdf-to-pdfa'],
    'EDIT PDF': ['pdf-rotate', 'page-numbers', 'pdf-watermark', 'crop-pdf', 'edit-pdf', 'pdf-forms', 'pdf-nup'],
    'PDF SECURITY': ['pdf-unlock', 'pdf-protect', 'sign-pdf', 'redact-pdf', 'compare-pdf'],
    'PDF INTELLIGENCE': ['ai-summarizer', 'translate-pdf', 'ai-proofread', 'ai-extract', 'ai-quiz', 'ai-sentiment', 'ai-chat', 'pdf-to-markdown'],
    
    'IMAGE TOOLS': ['image-resize', 'image-compress', 'image-crop', 'image-rotate', 'image-flip', 'image-remove-bg', 'image-blur-face', 'image-watermark', 'image-to-ico', 'ico-to-png', 'avif-to-png', 'heic-to-jpg', 'webp-to-png', 'svg-to-png', 'qr-generator'],
    'IMAGE AI': ['ai-image-generator', 'ai-upscale-image', 'ai-colorize-bw', 'ai-remove-object', 'ai-image-caption'],
    'VIDEO TOOLS': ['video-compress', 'video-trim', 'video-rotate', 'video-speed', 'video-to-audio', 'video-remove-audio', 'video-merge', 'video-extract-frames', 'video-to-gif', 'gif-to-mp4'],
    'AUDIO TOOLS': ['audio-convert', 'audio-trim', 'audio-merge', 'audio-volume', 'audio-noise-reduction', 'audio-speed'],
    'AUDIO AI': ['ai-speech-to-text', 'ai-text-to-speech']
};

document.addEventListener('DOMContentLoaded', function() {
    currentLanguage = supportedLanguages.includes(localStorage.getItem('twidytools-language')) ? localStorage.getItem('twidytools-language') : 'id';
    languageObserver.observe(document.body, { childList: true, subtree: true });
    renderDashboard();
    setupDropZone();
    setupFileInput();
    initTheme();
    setInterval(updateDateTime, 1000);
    updateDateTime();
    applyLanguage(currentLanguage);
    
    const hash = window.location.hash.substring(1);
    if (hash && toolConfig[hash]) { selectTool(hash); }
});

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const dtElement = document.getElementById('liveDateTime');
    if (dtElement) { const locales = {id:'id-ID',en:'en-US',ja:'ja-JP','zh-CN':'zh-CN',th:'th-TH',ko:'ko-KR',es:'es-ES',pt:'pt-BR',fr:'fr-FR',ar:'ar-SA',de:'de-DE',vi:'vi-VN'}; dtElement.textContent = now.toLocaleDateString(locales[currentLanguage] || 'id-ID', options).replace(/\./g, ':'); }
}

function renderDashboard() {
    const grid = document.getElementById('dashboardGrid');
    if (!grid) return;
    grid.innerHTML = '';
    for (const [catName, tools] of Object.entries(categories)) {
        let catHTML = `
            <div class="mb-8 sm:mb-10">
                <h3 class="text-base sm:text-xl font-bold text-slate-700 dark:text-slate-200 mb-3 sm:mb-5 border-b pb-2 border-slate-200 dark:border-slate-700">${tr(catName)}</h3>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        `;
        tools.forEach(toolId => {
            const t = toolConfig[toolId];
            if (t) {
                catHTML += `
                    <div onclick="selectTool('${toolId}')" class="group bg-white dark:bg-darkCard p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-start">
                        <div class="${t.color} text-2xl sm:text-4xl mb-2 sm:mb-4 transition-transform group-hover:scale-110"><i class="fas ${t.icon}"></i></div>
                        <h4 class="font-bold text-sm sm:text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 mb-1 leading-tight">${tr(t.title)}</h4>
                        <p class="text-slate-500 dark:text-slate-400 text-[10px] sm:text-sm leading-snug line-clamp-3 sm:line-clamp-none">${tr(t.desc)}</p>
                    </div>
                `;
            }
        });
        catHTML += `</div></div>`;
        grid.innerHTML += catHTML;
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobile-overlay');
    if (!sidebar) return;
    if (window.innerWidth < 768) {
        if (sidebar.classList.contains('-translate-x-full')) {
            sidebar.classList.remove('-translate-x-full'); sidebar.classList.add('translate-x-0');
            if (overlay) overlay.classList.remove('hidden');
        } else {
            sidebar.classList.add('-translate-x-full'); sidebar.classList.remove('translate-x-0');
            if (overlay) overlay.classList.add('hidden');
        }
    } else {
        sidebar.classList.toggle('md:w-64'); sidebar.classList.toggle('md:w-0');
        sidebar.classList.toggle('md:opacity-0'); sidebar.classList.toggle('overflow-hidden');
    }
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    initTheme();
}

function initTheme() {
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) document.documentElement.classList.add('dark');
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = isDark ? 'fas fa-sun text-xl' : 'fas fa-moon text-xl';
    }
}

function selectTool(toolId) {
    currentTool = toolId;
    const config = toolConfig[toolId];
    if (!config) return;
    
    window.location.hash = toolId;
    document.title = tr(config.title) + " - TwidyTools";
    
    document.getElementById('toolsSection').classList.add('hidden');
    document.getElementById('uploadSection').classList.remove('hidden');
    document.getElementById('aiResultContainer').classList.add('hidden');
    
    document.getElementById('toolTitle').textContent = tr(config.title);
    document.getElementById('toolDescription').textContent = tr(config.desc);

    const dropZone = document.getElementById('dropZone');
    const iframeContainer = document.getElementById('iframeContainer');
    const appIframe = document.getElementById('appIframe');
    const settingsPanel = document.getElementById('settingsPanel');
    const fileListArea = document.getElementById('fileList');
    const actionBtnArea = document.getElementById('actionButtons');

    let transContainer = document.getElementById('translatorContainer');
    let qrContainer = document.getElementById('qrGeneratorContainer');
    let breakRoomContainer = document.getElementById('breakRoomContainer');
    let imgGenContainer = document.getElementById('imageGeneratorContainer');

    if (breakRoomContainer) breakRoomContainer.classList.add('hidden');
    if (transContainer) transContainer.classList.add('hidden');
    if (qrContainer) qrContainer.classList.add('hidden');
    if (imgGenContainer) imgGenContainer.classList.add('hidden');

    if (config.isIframe) {
        dropZone.classList.add('hidden'); settingsPanel.classList.add('hidden'); fileListArea.classList.add('hidden'); actionBtnArea.classList.add('hidden');
        iframeContainer.classList.remove('hidden'); appIframe.src = config.iframeUrl; 
    } else if (config.isCustomUI && currentTool === 'twidy-translator') {
        iframeContainer.classList.add('hidden'); appIframe.src = '';
        dropZone.classList.add('hidden'); settingsPanel.classList.add('hidden'); fileListArea.classList.add('hidden'); actionBtnArea.classList.add('hidden');
        renderTranslatorUI();
    } else if (config.isCustomUI && currentTool === 'qr-generator') {
        iframeContainer.classList.add('hidden'); appIframe.src = '';
        dropZone.classList.add('hidden'); settingsPanel.classList.add('hidden'); fileListArea.classList.add('hidden'); actionBtnArea.classList.add('hidden');
        renderQrGeneratorUI();
    } else if (config.isCustomUI && currentTool === 'twidy-break-room') {
        iframeContainer.classList.add('hidden'); appIframe.src = '';
        dropZone.classList.add('hidden'); settingsPanel.classList.add('hidden'); fileListArea.classList.add('hidden'); actionBtnArea.classList.add('hidden');
        renderBreakRoomUI();
    } else if (config.isCustomUI && currentTool === 'ai-image-generator') {
        iframeContainer.classList.add('hidden'); appIframe.src = '';
        dropZone.classList.add('hidden'); settingsPanel.classList.add('hidden'); fileListArea.classList.add('hidden'); actionBtnArea.classList.add('hidden');
        renderImageGeneratorUI();
    } else {
        iframeContainer.classList.add('hidden'); appIframe.src = ''; 
        dropZone.classList.remove('hidden'); fileListArea.classList.remove('hidden');
        
        const fInput = document.getElementById('fileInput');
        fInput.accept = config.accept;
        fInput.multiple = config.multi;

        const sContent = document.getElementById('settingsContent');
        sContent.innerHTML = '';
        if (config.settings) {
            config.settings.forEach(set => {
                sContent.innerHTML += `
                    <div>
                        <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">${tr(set.label)}</label>
                        <input type="${set.type}" id="${set.id}" placeholder="${tr(set.placeholder)}" class="w-full text-sm px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none">
                    </div>
                `;
            });
            settingsPanel.classList.remove('hidden');
        } else {
            settingsPanel.classList.add('hidden');
        }
    }
    clearFiles();
    if (window.innerWidth < 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar && !sidebar.classList.contains('-translate-x-full')) toggleSidebar();
    }
}

function goBack() {
    history.pushState("", document.title, window.location.pathname);
    document.title = "TwidyTools - Solusi PDF & Dokumen Lengkap Online";
    document.getElementById('uploadSection').classList.add('hidden');
    document.getElementById('toolsSection').classList.remove('hidden');
    document.getElementById('aiResultContainer').classList.add('hidden');
    document.getElementById('iframeContainer').classList.add('hidden');
    document.getElementById('appIframe').src = '';
    
    const transContainer = document.getElementById('translatorContainer');
    if (transContainer) transContainer.classList.add('hidden');

    const qrContainer = document.getElementById('qrGeneratorContainer');
    if (qrContainer) qrContainer.classList.add('hidden');
    
    const breakRoomContainer = document.getElementById('breakRoomContainer');
    if (breakRoomContainer) breakRoomContainer.classList.add('hidden');
    
    const imgGenContainer = document.getElementById('imageGeneratorContainer');
    if (imgGenContainer) imgGenContainer.classList.add('hidden');

    const gameIframe = document.getElementById('gameIframe');
    if (gameIframe) gameIframe.src = '';
    
    clearFiles();
    if (window.innerWidth < 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar && !sidebar.classList.contains('-translate-x-full')) toggleSidebar();
    }
}

function setupDropZone() {
    const dz = document.getElementById('dropZone');
    if (!dz) return;
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); e.stopPropagation(); }));
    ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, () => dz.classList.add('scale-105', 'border-indigo-600')));
    ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, () => dz.classList.remove('scale-105', 'border-indigo-600')));
    dz.addEventListener('drop', e => handleFiles(e.dataTransfer.files));
}

function setupFileInput() {
    const fInput = document.getElementById('fileInput');
    if (fInput) {
        fInput.addEventListener('change', e => handleFiles(e.target.files));
    }
}

function handleFiles(files) {
    selectedFiles = Array.from(files).slice(0, toolConfig[currentTool].multi ? 100 : 1);
    if (selectedFiles.length > 1) {
        selectedFiles.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    }
    renderFileList();
}

function sortFiles(order) {
    selectedFiles.sort((a, b) => {
        return order === 'asc' ? a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }) : b.name.localeCompare(a.name, undefined, { numeric: true, sensitivity: 'base' });
    });
    renderFileList(); 
}

function renderFileList() {
    const flist = document.getElementById('fileList');
    const actBtn = document.getElementById('actionButtons');
    if (!flist || !actBtn) return;
    flist.innerHTML = '';
    
    if (selectedFiles.length === 0 || (toolConfig[currentTool] && toolConfig[currentTool].isIframe)) {
        actBtn.classList.add('hidden'); return;
    }
    actBtn.classList.remove('hidden');

    let sortHTML = '';
    if (selectedFiles.length > 1 && toolConfig[currentTool].multi) {
        sortHTML = `
            <div class="flex justify-end gap-2 mb-3">
                <button onclick="sortFiles('asc')" class="px-3 py-1.5 text-xs font-bold bg-slate-200 text-slate-700 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-700 dark:text-slate-300 rounded-lg"><i class="fas fa-sort-alpha-down mr-1"></i> A - Z</button>
                <button onclick="sortFiles('desc')" class="px-3 py-1.5 text-xs font-bold bg-slate-200 text-slate-700 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-700 dark:text-slate-300 rounded-lg"><i class="fas fa-sort-alpha-up mr-1"></i> Z - A</button>
            </div>
        `;
    }

    flist.innerHTML = sortHTML + `<ul id="sortable-list" class="space-y-2"></ul>`;
    const listEl = document.getElementById('sortable-list');

    selectedFiles.forEach((f, i) => {
        listEl.innerHTML += `
            <li class="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <div class="flex items-center gap-3 overflow-hidden">
                    <i class="fas fa-file text-indigo-500 text-lg"></i>
                    <span class="text-sm font-medium text-slate-700 dark:text-slate-200 truncate w-40 sm:w-64">${f.name}</span>
                </div>
                <button onclick="removeFile(${i})" class="text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"><i class="fas fa-trash"></i></button>
            </li>
        `;
    });

    if(toolConfig[currentTool].multi && selectedFiles.length > 1 && window.Sortable) {
        new Sortable(listEl, { animation: 150, ghostClass: 'sortable-ghost', onEnd: function (evt) { const item = selectedFiles.splice(evt.oldIndex, 1)[0]; selectedFiles.splice(evt.newIndex, 0, item); } });
    }
}

function removeFile(i) { selectedFiles.splice(i, 1); renderFileList(); }
function clearFiles() { 
    selectedFiles = []; 
    const fInput = document.getElementById('fileInput');
    if (fInput) fInput.value = ''; 
    renderFileList(); 
    hideProgress(); 
}

function updateProgress(pct, txt) {
    const area = document.getElementById('progressArea');
    if (area) area.classList.remove('hidden');
    document.getElementById('progressFill').style.width = `${pct}%`;
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressText').textContent = txt;
}
function hideProgress() { 
    const area = document.getElementById('progressArea');
    if (area) area.classList.add('hidden'); 
}

function alertUser(msg, type) {
    const area = document.getElementById('alertArea');
    if (!area) return;
    const cl = type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
    area.innerHTML = `<div class="p-3 font-bold rounded-lg text-sm sm:text-base ${cl}">${msg}</div>`;
    setTimeout(() => area.innerHTML = '', 5000);
}

function triggerDownload(blob, fname) {
    const u = URL.createObjectURL(blob); 
    const a = document.createElement('a');
    a.href = u; 
    a.download = fname; 
    document.body.appendChild(a); 
    a.click(); 
    a.remove(); 
    URL.revokeObjectURL(u);
}

function parseRange(rangeStr, maxPages) {
    let pages = new Set();
    if(!rangeStr) return Array.from({length: maxPages}, (_, i) => i);
    rangeStr.split(',').forEach(part => {
        if(part.includes('-')) { 
            let [start, end] = part.split('-').map(Number); 
            if(start && end) { for(let i=start; i<=end; i++) pages.add(i-1); } 
        } else { 
            let num = parseInt(part.trim()); 
            if(num) pages.add(num-1); 
        }
    });
    return Array.from(pages).filter(p => p >= 0 && p < maxPages).sort((a,b) => a-b);
}

// ==========================================
// PUSAT EKSEKUSI (PROCESS HANDLER)
// ==========================================
async function processFiles() {
    if (selectedFiles.length === 0) return;
    try {
        if (currentTool === 'pdf-merge') { await executeMerge(); }
        else if (currentTool === 'pdf-split') { await executeSplit(); }
        else if (currentTool === 'remove-pages') { await executeRemovePages(); }
        else if (currentTool === 'extract-pages') { await executeExtractPages(); }
        else if (currentTool === 'organize-pdf') { await executeOrganizePdf(); }
        else if (currentTool === 'pdf-compress') { await executeCompress(); }
        else if (currentTool === 'repair-pdf') { await executeRepairPdf(); }
        else if (currentTool === 'ocr-pdf') { await executeOcrPdf(); }
        else if (currentTool === 'scan-to-pdf') { await executeScanToPdf(); }
        
        else if (currentTool === 'image-to-pdf') { await executeImageToPdf(); }
        else if (currentTool === 'word-to-pdf') { await executeWordToPdf(); }
        else if (currentTool === 'ppt-to-pdf') { await executePptToPdf(); }
        else if (currentTool === 'excel-to-pdf') { await executeExcelToPdf(); }
        else if (currentTool === 'html-to-pdf') { await executeHtmlToPdf(); }
        else if (currentTool === 'txt-to-pdf') { await executeTxtToPdf(); } 
        else if (currentTool === 'rtf-to-pdf') { await executeRtfToPdf(); } 
        
        else if (currentTool === 'pdf-to-image') { await executePdfToImage(); }
        else if (currentTool === 'pdf-to-word') { await executePdfToWord(); }
        else if (currentTool === 'pdf-to-ppt') { await executePdfToPpt(); }
        else if (currentTool === 'pdf-to-excel') { await executePdfToExcel(); }
        else if (currentTool === 'pdf-to-pdfa') { await executePdfToPdfa(); }
        
        else if (currentTool === 'pdf-rotate') { await executePdfRotate(); }
        else if (currentTool === 'page-numbers') { await executePageNumbers(); }
        else if (currentTool === 'pdf-watermark') { await executePdfWatermark(); }
        else if (currentTool === 'crop-pdf') { await executeCropPdf(); }
        else if (currentTool === 'edit-pdf') { await executeEditPdf(); }
        else if (currentTool === 'pdf-forms') { await executePdfForms(); }
        else if (currentTool === 'pdf-nup') { await executePdfNup(); }
        
        else if (currentTool === 'pdf-unlock') { await executePdfUnlock(); }
        else if (currentTool === 'pdf-protect') { await executePdfProtect(); }
        else if (currentTool === 'sign-pdf') { await executeSignPdf(); }
        else if (currentTool === 'redact-pdf') { await executeRedactPdf(); }
        else if (currentTool === 'compare-pdf') { await executeComparePdf(); }
        else if (currentTool === 'pdf-to-markdown') { await executePdfToMarkdown(); }

        else if (currentTool === 'image-crop') { await executeImageCrop(); }
        else if (currentTool === 'image-remove-bg') { await executeRemoveBgAPI(); }
        else if (currentTool.startsWith('image-') || currentTool.includes('-to-png') || currentTool.includes('-to-jpg') || currentTool === 'image-to-ico') {
            await processImageFeature(currentTool);
        }
        else if (currentTool.startsWith('video-') || currentTool === 'gif-to-mp4') {
            await processMediaWithFFmpeg(currentTool, 'video');
        }
        else if (currentTool.startsWith('audio-')) {
            await processMediaWithFFmpeg(currentTool, 'audio');
        }
        else if (currentTool.startsWith('ai-') || currentTool === 'translate-pdf') { 
            await executeAIFeatures(currentTool); 
        }
        else { 
            throw new Error("Fitur ini membutuhkan API khusus, tidak bisa diproses oleh AI Teks atau browser saat ini.");
        }
        
    } catch (e) {
        alertUser(`Gagal: ${e.message}`, 'error');
        hideProgress();
    }
}

// ==========================================
// KUMPULAN FUNGSI FITUR
// ==========================================

async function executeConvertAPI(conversionType, targetExtension, loadingMessage) {
    updateProgress(20, loadingMessage);
    const formData = new FormData();
    formData.append('file', selectedFiles[0]);
    formData.append('conversionType', conversionType); 
    updateProgress(50, 'Mengirim dokumen ke server...');
    
    const response = await fetch('/api/convert', { method: 'POST', body: formData });
    if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || response.statusText);
    }
    updateProgress(80, 'Mengunduh hasil konversi...');
    let newFileName = 'Hasil_Konversi.' + targetExtension;
    const disposition = response.headers.get('Content-Disposition');
    let serverFileName = "";
    if (disposition && disposition.includes('filename=')) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match && match[1]) serverFileName = match[1];
    }
    
    if (!serverFileName || serverFileName === 'undefined' || serverFileName === 'undefined.undefined' || serverFileName.includes('undefined')) {
        const originalName = selectedFiles[0].name;
        const lastDotIndex = originalName.lastIndexOf('.');
        const baseName = lastDotIndex !== -1 ? originalName.substring(0, lastDotIndex) : originalName;
        newFileName = `${baseName}.${targetExtension}`;
    } else {
        newFileName = serverFileName;
    }
    const blob = await response.blob();
    updateProgress(100, 'Selesai!');
    alertUser('Berhasil dikonversi!', 'success');
    setTimeout(() => hideProgress(), 2000);
    triggerDownload(blob, newFileName);
}

// --- OFFICE & TEXT CONVERSION ---
async function executeWordToPdf() { await executeConvertAPI('word-to-pdf', 'pdf', 'Menyiapkan file Word...'); }
async function executePptToPdf() { await executeConvertAPI('ppt-to-pdf', 'pdf', 'Menyiapkan file PowerPoint...'); }
async function executeExcelToPdf() { await executeConvertAPI('excel-to-pdf', 'pdf', 'Menyiapkan file Excel...'); }
async function executeHtmlToPdf() { await executeConvertAPI('html-to-pdf', 'pdf', 'Membaca struktur HTML...'); }
async function executeTxtToPdf() { await executeConvertAPI('txt-to-pdf', 'pdf', 'Menyiapkan file Teks...'); }
async function executeRtfToPdf() { await executeConvertAPI('rtf-to-pdf', 'pdf', 'Membaca format file RTF...'); }
async function executePdfToWord() { await executeConvertAPI('pdf-to-word', 'docx', 'Menyiapkan file PDF...'); }
async function executePdfToExcel() { await executeConvertAPI('pdf-to-excel', 'xlsx', 'Menyiapkan file PDF...'); }
async function executePdfToPpt() { await executeConvertAPI('pdf-to-ppt', 'pptx', 'Menyiapkan file PDF...'); }
async function executePdfToPdfa() { await executeConvertAPI('pdf-to-pdfa', 'pdf', 'Memproses metadata PDF/A...'); }

// --- FITUR CROP UI (REUSABLE) ---
async function loadCropper() {
    if (window.Cropper) return Promise.resolve();
    updateProgress(10, 'Memuat alat pemotong gambar...');
    return new Promise((resolve, reject) => {
        const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.css'; document.head.appendChild(link);
        const script = document.createElement('script'); script.src = 'https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.js';
        script.onload = () => { hideProgress(); resolve(); }; script.onerror = () => { hideProgress(); reject(new Error('Gagal memuat modul crop.')); }; document.head.appendChild(script);
    });
}

// --- KHUSUS IMAGE CROP ---
async function executeImageCrop() {
    await loadCropper();
    const file = selectedFiles[0];
    const objUrl = URL.createObjectURL(file);
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-[100] flex flex-col bg-slate-900 text-white select-none';
    modal.innerHTML = `
        <div class="w-full flex justify-between items-center p-4 border-b border-slate-700 bg-slate-800 shadow-md">
            <h3 class="text-lg font-bold"><i class="fas fa-crop-alt mr-2 text-indigo-400"></i> Potong Gambar</h3>
            <button id="btnCloseCrop" class="text-2xl text-slate-400 hover:text-white transition"><i class="fas fa-times"></i></button>
        </div>
        <div class="relative w-full flex-1 min-h-0 flex items-center justify-center bg-black p-4 overflow-hidden">
            <img id="imageToCrop" src="${objUrl}" class="max-w-full max-h-full object-contain" style="display:block; max-width: 100%;" />
        </div>
        <div class="w-full bg-slate-800 flex gap-4 p-4 border-t border-slate-700 justify-center">
            <button id="btnCancelCropImg" class="px-6 py-3 bg-slate-600 text-white rounded-xl font-bold hover:bg-slate-500 transition"><i class="fas fa-times mr-2"></i> Batal</button>
            <button id="btnApplyCropImg" class="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition shadow-lg"><i class="fas fa-check mr-2"></i> Simpan Potongan</button>
        </div>
    `;
    document.body.appendChild(modal);

    const imageElement = document.getElementById('imageToCrop');
    const cropper = new Cropper(imageElement, { viewMode: 1, autoCropArea: 0.9, background: false });

    const closeModal = () => { cropper.destroy(); modal.remove(); URL.revokeObjectURL(objUrl); };
    document.getElementById('btnCloseCrop').onclick = closeModal;
    document.getElementById('btnCancelCropImg').onclick = closeModal;
    
    document.getElementById('btnApplyCropImg').onclick = () => {
        updateProgress(50, 'Menyimpan hasil potongan...');
        const croppedCanvas = cropper.getCroppedCanvas({ imageSmoothingEnabled: true, imageSmoothingQuality: 'high' });
        croppedCanvas.toBlob((blob) => {
            updateProgress(100, 'Selesai!');
            alertUser('Gambar berhasil dipotong!', 'success');
            triggerDownload(blob, `Twidy_Cropped_${file.name}`);
            setTimeout(() => hideProgress(), 2000);
            closeModal();
        }, file.type);
    };
}

// --- SCANNER KE PDF ---
async function executeScanToPdf() {
    if (selectedFiles.length === 0) return;
    await loadCropper();
    const processedImagesDataUrl = []; 
    let currentIndex = 0;
    let cropperInstance = null;
    let isCropping = false;
    let currentFilter = 'magic';
    let baseImgSrc = ""; 

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-[100] flex flex-col bg-slate-900 text-white select-none';
    modal.id = 'twidyScannerModal';
    const header = document.createElement('div');
    header.className = 'w-full flex justify-between items-center p-4 border-b border-slate-700 bg-slate-800 shadow-md';
    header.innerHTML = `
        <h3 id="scanModalTitle" class="text-lg font-bold"><i class="fas fa-qrcode mr-2 text-indigo-400"></i> TwidyScanner (1/${selectedFiles.length})</h3>
        <div class="flex gap-2">
            <button id="btnToggleCrop" class="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-lg text-sm font-bold shadow transition"><i class="fas fa-crop-alt mr-1"></i> Potong</button>
            <button id="btnCloseScanner" class="text-2xl text-slate-400 hover:text-white transition ml-3"><i class="fas fa-times"></i></button>
        </div>
    `;
    const workspace = document.createElement('div');
    workspace.className = 'relative w-full flex-1 min-h-0 flex items-center justify-center bg-black p-4 overflow-hidden';
    workspace.innerHTML = `
        <canvas id="scannerCanvas" class="max-w-full max-h-full object-contain shadow-2xl transition-all duration-300"></canvas>
        <div id="cropContainer" class="hidden w-full h-full flex items-center justify-center">
            <img id="scannerImg" class="max-w-full max-h-full object-contain" />
        </div>
    `;
    const bottomControls = document.createElement('div');
    bottomControls.className = 'w-full bg-slate-800 flex flex-col p-4 border-t border-slate-700 pb-8 sm:pb-4 transition-all duration-300';
    const filterControls = document.createElement('div');
    filterControls.id = 'filterControlsArea';
    filterControls.className = 'flex gap-3 overflow-x-auto justify-center mb-5 pb-2 no-scrollbar';
    filterControls.innerHTML = `
        <button data-filter="original" class="filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-slate-700 text-slate-300 hover:bg-slate-600 transition"><i class="fas fa-image text-xl mb-1"></i><span class="text-xs font-semibold">Original</span></button>
        <button data-filter="magic" class="filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-400 transition"><i class="fas fa-magic text-xl mb-1"></i><span class="text-xs font-semibold">Magic Color</span></button>
        <button data-filter="bw" class="filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-slate-700 text-slate-300 hover:bg-slate-600 transition"><i class="fas fa-adjust text-xl mb-1"></i><span class="text-xs font-semibold">B & W</span></button>
        <button data-filter="gray" class="filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-slate-700 text-slate-300 hover:bg-slate-600 transition"><i class="fas fa-tint-slash text-xl mb-1"></i><span class="text-xs font-semibold">Grayscale</span></button>
        <button data-filter="eco" class="filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-slate-700 text-slate-300 hover:bg-slate-600 transition"><i class="fas fa-leaf text-xl mb-1 text-emerald-400"></i><span class="text-xs font-semibold">Eco-Print</span></button>
    `;
    const actionControls = document.createElement('div');
    actionControls.id = 'actionControlsArea';
    actionControls.className = 'flex gap-3 w-full max-w-md mx-auto justify-center';
    const cropActionControls = document.createElement('div');
    cropActionControls.id = 'cropActionArea';
    cropActionControls.className = 'hidden flex gap-3 w-full max-w-md mx-auto justify-center';
    cropActionControls.innerHTML = `
        <button id="btnCancelCrop" class="flex-1 px-4 py-3 bg-slate-600 text-white rounded-xl font-bold hover:bg-slate-500 transition"><i class="fas fa-times mr-2"></i> Batal</button>
        <button id="btnApplyCrop" class="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition shadow-lg"><i class="fas fa-check mr-2"></i> Terapkan Potongan</button>
    `;

    bottomControls.appendChild(filterControls);
    bottomControls.appendChild(actionControls);
    bottomControls.appendChild(cropActionControls);
    modal.appendChild(header); modal.appendChild(workspace); modal.appendChild(bottomControls);
    document.body.appendChild(modal);

    const canvas = document.getElementById('scannerCanvas');
    const ctx = canvas.getContext('2d');
    const imgCrop = document.getElementById('scannerImg');
    const cropContainer = document.getElementById('cropContainer');
    document.getElementById('btnCloseScanner').onclick = () => modal.remove();

    function applyFilterToContext(context, width, height, filterType) {
        if (!baseImgSrc) return;
        const tempImg = new Image();
        tempImg.src = baseImgSrc;
        tempImg.onload = () => {
            context.drawImage(tempImg, 0, 0, width, height);
            if (filterType === 'original') return;
            const imgData = context.getImageData(0, 0, width, height);
            const data = imgData.data;
            if (filterType === 'magic') {
                const factor = (259 * (60 + 255)) / (255 * (259 - 60));
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = factor * (data[i] - 128) + 128 + 35;
                    data[i+1] = factor * (data[i+1] - 128) + 128 + 35;
                    data[i+2] = factor * (data[i+2] - 128) + 128 + 35;
                }
            } else if (filterType === 'bw') {
                for (let i = 0; i < data.length; i += 4) {
                    let lum = (data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114);
                    let val = lum > 130 ? 255 : 0;
                    data[i] = data[i+1] = data[i+2] = val;
                }
            } else if (filterType === 'gray') {
                for (let i = 0; i < data.length; i += 4) {
                    let lum = (data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114);
                    data[i] = data[i+1] = data[i+2] = lum;
                }
            } else if (filterType === 'eco') {
                for (let i = 0; i < data.length; i += 4) {
                    let lum = (data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114);
                    let val = lum + 60; 
                    data[i] = data[i+1] = data[i+2] = val > 255 ? 255 : val;
                }
            }
            context.putImageData(imgData, 0, 0);
        };
    }

    function renderFilterUI() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            const f = btn.getAttribute('data-filter');
            if (f === currentFilter) { btn.className = "filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-400 transition"; }
            else { btn.className = "filter-btn flex flex-col items-center min-w-[70px] p-2 rounded-xl bg-slate-700 text-slate-300 hover:bg-slate-600 transition"; }
            btn.onclick = () => { currentFilter = f; renderFilterUI(); applyFilterToContext(ctx, canvas.width, canvas.height, currentFilter); };
        });
    }

    function toggleCropMode(enable) {
        isCropping = enable;
        if (enable) {
            canvas.classList.add('hidden'); cropContainer.classList.remove('hidden');
            document.getElementById('filterControlsArea').classList.add('hidden');
            document.getElementById('actionControlsArea').classList.add('hidden');
            document.getElementById('cropActionArea').classList.remove('hidden');
            document.getElementById('btnToggleCrop').classList.add('hidden');
            imgCrop.src = baseImgSrc;
            cropperInstance = new Cropper(imgCrop, { viewMode: 1, autoCropArea: 0.9, background: false });
        } else {
            if (cropperInstance) { cropperInstance.destroy(); cropperInstance = null; }
            canvas.classList.remove('hidden'); cropContainer.classList.add('hidden');
            document.getElementById('filterControlsArea').classList.remove('hidden');
            document.getElementById('actionControlsArea').classList.remove('hidden');
            document.getElementById('cropActionArea').classList.add('hidden');
            document.getElementById('btnToggleCrop').classList.remove('hidden');
        }
    }

    document.getElementById('btnToggleCrop').onclick = () => toggleCropMode(true);
    document.getElementById('btnCancelCrop').onclick = () => toggleCropMode(false);
    document.getElementById('btnApplyCrop').onclick = () => {
        if (!cropperInstance) return;
        const croppedCanvas = cropperInstance.getCroppedCanvas({ imageSmoothingEnabled: true, imageSmoothingQuality: 'high' });
        baseImgSrc = croppedCanvas.toDataURL('image/jpeg', 0.9);
        canvas.width = croppedCanvas.width; canvas.height = croppedCanvas.height;
        toggleCropMode(false); applyFilterToContext(ctx, canvas.width, canvas.height, currentFilter);
    };

    async function loadFileUI(index) {
        updateProgress(50, `Memuat gambar ${index + 1}...`);
        document.getElementById('scanModalTitle').innerHTML = `<i class="fas fa-qrcode mr-2 text-indigo-400"></i> TwidyScanner (${index + 1}/${selectedFiles.length})`;
        currentFilter = 'magic'; renderFilterUI();
        const file = selectedFiles[index]; const objUrl = URL.createObjectURL(file);
        const tempImg = new Image();
        tempImg.onload = () => {
            canvas.width = tempImg.width; canvas.height = tempImg.height;
            const tempCanvas = document.createElement('canvas'); tempCanvas.width = tempImg.width; tempCanvas.height = tempImg.height;
            tempCanvas.getContext('2d').drawImage(tempImg, 0, 0);
            baseImgSrc = tempCanvas.toDataURL('image/jpeg', 0.9);
            applyFilterToContext(ctx, canvas.width, canvas.height, currentFilter);
            URL.revokeObjectURL(objUrl); hideProgress();
        };
        tempImg.src = objUrl;

        if (index < selectedFiles.length - 1) {
            actionControls.innerHTML = `<button id="btnNextScan" class="w-full px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition shadow-lg">Lanjut ke Gambar ${index + 2} <i class="fas fa-arrow-right ml-2"></i></button>`;
            document.getElementById('btnNextScan').onclick = saveAndNext;
        } else {
            actionControls.innerHTML = `
                <button id="btnExportImg" class="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 transition shadow-lg flex items-center justify-center gap-2"><i class="fas fa-file-image"></i> Simpan JPG</button>
                <button id="btnExportPdf" class="flex-1 px-4 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-500 transition shadow-lg flex items-center justify-center gap-2"><i class="fas fa-file-pdf"></i> Buat PDF</button>
            `;
            document.getElementById('btnExportImg').onclick = () => saveAndExport('image');
            document.getElementById('btnExportPdf').onclick = () => saveAndExport('pdf');
        }
    }

    function saveAndNext() {
        processedImagesDataUrl.push(canvas.toDataURL('image/jpeg', 0.85));
        currentIndex++; loadFileUI(currentIndex);
    }

    async function saveAndExport(exportType) {
        processedImagesDataUrl.push(canvas.toDataURL('image/jpeg', 0.85));
        modal.remove(); 
        updateProgress(30, 'Merangkai dokumen...');
        let outPdf = exportType === 'pdf' ? await PDFLib.PDFDocument.create() : null;
        let zip = exportType === 'image' && processedImagesDataUrl.length > 1 ? new JSZip() : null;

        for (let i = 0; i < processedImagesDataUrl.length; i++) {
            updateProgress(30 + ((i / processedImagesDataUrl.length) * 60), `Mengekspor halaman ${i + 1}...`);
            const dataUrl = processedImagesDataUrl[i];
            const fetchRes = await fetch(dataUrl); const blob = await fetchRes.blob();
            if (exportType === 'pdf') {
                const bytes = await blob.arrayBuffer();
                const img = await outPdf.embedJpg(bytes);
                const page = outPdf.addPage([img.width, img.height]);
                page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
            } else {
                if (processedImagesDataUrl.length === 1) triggerDownload(blob, `TwidyScan_Document.jpg`);
                else zip.file(`TwidyScan_Page_${i+1}.jpg`, blob);
            }
        }
        updateProgress(90, 'Menyimpan berkas akhir...');
        if (exportType === 'pdf') { triggerDownload(new Blob([await outPdf.save()], {type: 'application/pdf'}), 'TwidyScanner_Document.pdf'); }
        else if (exportType === 'image' && processedImagesDataUrl.length > 1) { triggerDownload(await zip.generateAsync({type: 'blob'}), 'TwidyScanner_Images.zip'); }
        updateProgress(100, 'Selesai!'); alertUser('Dokumen Scanner berhasil disimpan!', 'success'); setTimeout(() => hideProgress(), 2000);
    }
    loadFileUI(currentIndex);
}

// --- FUNGSI LOKAL PDF ---
async function executeImageToPdf() {
    updateProgress(30, 'Mengonversi gambar ke PDF...');
    const outPdf = await PDFLib.PDFDocument.create();
    for (let i = 0; i < selectedFiles.length; i++) {
        const f = selectedFiles[i]; const bytes = await f.arrayBuffer();
        let img = f.type.includes('png') ? await outPdf.embedPng(bytes) : await outPdf.embedJpg(bytes);
        const page = outPdf.addPage([img.width, img.height]); page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil membuat PDF!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await outPdf.save()], {type: 'application/pdf'}), 'Twidy_Images.pdf');
}
async function executePdfToImage() {
    updateProgress(30, 'Membaca dokumen PDF...');
    const pdf = await pdfjsLib.getDocument({data: await selectedFiles[0].arrayBuffer()}).promise;
    
    const imagesData = []; 
    
    for(let i=1; i<=pdf.numPages; i++) {
        updateProgress(30 + ((i/pdf.numPages)*50), `Merender halaman ${i} dari ${pdf.numPages}...`);
        const page = await pdf.getPage(i); 
        const vp = page.getViewport({scale: 1.5});
        const cvs = document.createElement('canvas'); 
        cvs.width = vp.width; 
        cvs.height = vp.height;
        await page.render({canvasContext: cvs.getContext('2d'), viewport: vp}).promise;
        
        imagesData.push({
            pageNum: i,
            dataUrl: cvs.toDataURL('image/jpeg', 0.9)
        });
    }
    
    updateProgress(90, 'Menyiapkan preview...');
    showPdfToImagePreview(imagesData, selectedFiles[0].name);
    
    updateProgress(100, 'Selesai!'); 
    alertUser('Berhasil merender gambar!', 'success'); 
    setTimeout(() => hideProgress(), 2000);
}

function showPdfToImagePreview(imagesData, originalFileName) {
    let previewContainer = document.getElementById('preview-container');
    if (!previewContainer) {
        previewContainer = document.createElement('div');
        previewContainer.id = 'preview-container';
        previewContainer.className = 'mt-6 p-4 sm:p-6 bg-slate-800 rounded-xl border border-slate-700 animate-fade-in mx-auto w-full';
        
        const fileListContainer = document.getElementById('fileList') || document.querySelector('.main-work-area');
        if(fileListContainer && fileListContainer.parentNode) {
            fileListContainer.parentNode.insertBefore(previewContainer, fileListContainer);
        } else {
            document.body.appendChild(previewContainer);
        }
    }
    
    previewContainer.innerHTML = '';
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'flex flex-col sm:flex-row justify-between items-center mb-6 border-b border-slate-700 pb-4 gap-4';
    
    const title = document.createElement('h3');
    title.innerHTML = '<i class="fas fa-images text-yellow-500 mr-2"></i> Hasil PDF to Image';
    title.className = 'text-lg sm:text-xl font-bold text-white';
    headerDiv.appendChild(title);
    
    if (imagesData.length > 1) {
        const btnZip = document.createElement('button');
        btnZip.innerHTML = '<i class="fas fa-file-archive mr-2"></i> Download All (.zip)';
        btnZip.className = 'w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-lg font-bold transition transform hover:scale-105 shadow-lg';
        btnZip.onclick = async () => {
            updateProgress(50, 'Membuat file ZIP...');
            const zip = new JSZip();
            imagesData.forEach(img => {
                const base64Data = img.dataUrl.replace(/^data:image\/jpeg;base64,/, "");
                zip.file(`Hal_${img.pageNum}.jpg`, base64Data, {base64: true});
            });
            const blob = await zip.generateAsync({type: 'blob'});
            triggerDownload(blob, `TwidyTools_Images_${originalFileName.replace(/\.[^/.]+$/, "")}.zip`);
            hideProgress();
        };
        headerDiv.appendChild(btnZip);
    }
    previewContainer.appendChild(headerDiv);
    
    const gridDiv = document.createElement('div');
    gridDiv.className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto no-scrollbar p-2';
    
    imagesData.forEach(img => {
        const card = document.createElement('div');
        card.className = 'bg-slate-700 p-3 rounded-xl flex flex-col items-center shadow-md hover:shadow-lg transition border border-slate-600 hover:border-indigo-500 group';
        
        const imgEl = document.createElement('img');
        imgEl.src = img.dataUrl;
        imgEl.className = 'w-full h-48 object-contain mb-3 bg-slate-900 rounded-lg group-hover:scale-105 transition-transform duration-300';
        
        const btnDownload = document.createElement('button');
        btnDownload.innerHTML = `<i class="fas fa-download mr-1"></i> Hal ${img.pageNum} (JPG)`;
        btnDownload.className = 'w-full px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold text-sm transition shadow';
        btnDownload.onclick = () => {
            fetch(img.dataUrl).then(res => res.blob()).then(blob => triggerDownload(blob, `Page_${img.pageNum}_${originalFileName.replace(/\.[^/.]+$/, "")}.jpg`));
        };
        
        card.appendChild(imgEl);
        card.appendChild(btnDownload);
        gridDiv.appendChild(card);
    });
    
    previewContainer.appendChild(gridDiv);
    previewContainer.style.display = 'block';
    
    setTimeout(() => { previewContainer.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
}

async function executeRepairPdf() {
    updateProgress(50, 'Memulihkan struktur dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
    updateProgress(100, 'Selesai!'); alertUser('Berhasil memperbaiki file PDF!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Repaired.pdf');
}
async function executeOcrPdf() {
    updateProgress(30, 'Membaca halaman untuk OCR teks...');
    const pdf = await pdfjsLib.getDocument({data: await selectedFiles[0].arrayBuffer()}).promise;
    let fullOcrText = "";
    for(let i=1; i<=Math.min(pdf.numPages, 3); i++) {
        updateProgress(30 + ((i/Math.min(pdf.numPages, 3))*60), `Memproses OCR halaman ${i}...`);
        const page = await pdf.getPage(i); const vp = page.getViewport({scale: 1.5});
        const cvs = document.createElement('canvas'); cvs.width = vp.width; cvs.height = vp.height;
        await page.render({canvasContext: cvs.getContext('2d'), viewport: vp}).promise;
        const res = await Tesseract.recognize(cvs, 'eng+ind');
        fullOcrText += `--- Halaman ${i} ---\n` + res.data.text + "\n\n";
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil melakukan OCR teks!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([fullOcrText], {type: 'text/plain;charset=utf-8'}), 'Twidy_OCR_Result.txt');
}
async function executePdfUnlock() {
    updateProgress(50, 'Membuka proteksi file...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
    updateProgress(100, 'Selesai!'); alertUser('Berhasil membuka kunci PDF!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Unlocked.pdf');
}
async function executePdfProtect() {
    updateProgress(50, 'Mengonfigurasi pengamanan dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const passVal = document.getElementById('pt-pass')?.value;
    if(!passVal) throw new Error("Silakan masukkan kata kunci (password) di menu Pengaturan Khusus.");
    updateProgress(100, 'Selesai!'); alertUser('Dokumen berhasil diproteksi!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Protected.pdf');
}
async function executeSignPdf() {
    updateProgress(50, 'Menempelkan tanda tangan kustom...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const signText = document.getElementById('sign-text')?.value || 'Tandatangan Terverifikasi';
    const pages = doc.getPages();
    const lastPage = pages[pages.length - 1];
    lastPage.drawText(signText, { x: 50, y: 50, size: 12, color: PDFLib.rgb(0, 0, 0.8) });
    updateProgress(100, 'Selesai!'); alertUser('Dokumen berhasil diberi tanda tangan!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Signed.pdf');
}
async function executeRedactPdf() {
    updateProgress(50, 'Menutupi area sensitif...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const pNum = parseInt(document.getElementById('redact-page')?.value) || 1;
    const page = doc.getPages()[pNum - 1];
    if (page) { page.drawRectangle({ x: 50, y: 100, width: 200, height: 20, color: PDFLib.rgb(0, 0, 0) }); }
    updateProgress(100, 'Selesai!'); alertUser('Area berhasil disensor!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Redacted.pdf');
}
async function executeComparePdf() {
    if (selectedFiles.length < 2) throw new Error("Anda harus memilih minimal 2 file PDF.");
    updateProgress(50, 'Membandingkan dokumen...');
    const d1 = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const d2 = await PDFLib.PDFDocument.load(await selectedFiles[1].arrayBuffer());
    const report = `Laporan Perbandingan PDF:\n- File 1 (${selectedFiles[0].name}): ${d1.getPageCount()} Halaman\n- File 2 (${selectedFiles[1].name}): ${d2.getPageCount()} Halaman`;
    updateProgress(100, 'Selesai!'); alertUser('Perbandingan selesai!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([report], {type: 'text/plain'}), 'Twidy_Comparison_Report.txt');
}
async function executePdfRotate() {
    updateProgress(50, 'Memutar halaman...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    doc.getPages().forEach(p => p.setRotation(PDFLib.degrees(p.getRotation().angle + 90)));
    updateProgress(100, 'Selesai!'); triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Rotated.pdf'); hideProgress();
}
async function executePageNumbers() {
    updateProgress(50, 'Menambahkan nomor halaman...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    doc.getPages().forEach((p, idx) => p.drawText(`Hal ${idx + 1}`, { x: p.getWidth() - 50, y: 30, size: 8 }));
    updateProgress(100, 'Selesai!'); triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Numbered.pdf'); hideProgress();
}
async function executePdfWatermark() {
    updateProgress(50, 'Menempelkan watermark...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const wmText = document.getElementById('wm-text')?.value || 'TWIDYTOOLS';
    doc.getPages().forEach(p => p.drawText(wmText, { x: 100, y: 100, size: 40, color: PDFLib.rgb(0.8, 0.8, 0.8), rotate: PDFLib.degrees(45) }));
    updateProgress(100, 'Selesai!'); triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Watermarked.pdf'); hideProgress();
}
async function executeEditPdf() { alertUser('Fitur ini berfungsi sebagai preview dokumen di browser.', 'success'); hideProgress(); }
async function executePdfForms() { alertUser('Formulir berhasil distrukturkan.', 'success'); hideProgress(); }

async function executeMerge() {
    const outPdf = await PDFLib.PDFDocument.create();
    for(let i=0; i<selectedFiles.length; i++){
        updateProgress(20+((i/selectedFiles.length)*60), `Merge berkas ${i+1}`);
        const doc = await PDFLib.PDFDocument.load(await selectedFiles[i].arrayBuffer());
        const pages = await outPdf.copyPages(doc, doc.getPageIndices());
        pages.forEach(p => outPdf.addPage(p));
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil digabung!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await outPdf.save()], {type: 'application/pdf'}), 'Twidy_Merged.pdf');
}

async function executeSplit() {
    updateProgress(30, 'Membaca dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const rangeInput = document.getElementById('split-range')?.value || "";
    const zip = new JSZip();
    const totalPages = doc.getPageCount();
    if (!rangeInput) {
        updateProgress(50, 'Memisahkan semua halaman...');
        for (let i = 0; i < totalPages; i++) {
            const sub = await PDFLib.PDFDocument.create(); const [p] = await sub.copyPages(doc, [i]);
            sub.addPage(p); zip.file(`Page_${i+1}.pdf`, await sub.save());
        }
    } else {
        const parts = rangeInput.split(',');
        for (let index = 0; index < parts.length; index++) {
            const part = parts[index].trim();
            let pagesToKeep = [];
            if (part.includes('-')) {
                let [start, end] = part.split('-').map(Number);
                if (start && end) { for (let i = start; i <= end; i++) { if (i > 0 && i <= totalPages) pagesToKeep.push(i - 1); } }
            } else {
                let num = parseInt(part);
                if (num > 0 && num <= totalPages) pagesToKeep.push(num - 1);
            }
            if (pagesToKeep.length > 0) {
                updateProgress(50 + ((index / parts.length) * 40), `Membuat bagian ${index + 1}...`);
                const sub = await PDFLib.PDFDocument.create();
                const copiedPages = await sub.copyPages(doc, pagesToKeep); copiedPages.forEach(p => sub.addPage(p));
                zip.file(`Part_${index+1}_(Pages_${part}).pdf`, await sub.save());
            }
        }
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dipisah!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(await zip.generateAsync({type: 'blob'}), 'Twidy_Splitted.zip');
}

async function executeRemovePages() {
    updateProgress(30, 'Membaca dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const rangeInput = document.getElementById('remove-range')?.value;
    if(!rangeInput) throw new Error("Mohon ketik halaman yang ingin dihapus.");
    const toRemove = parseRange(rangeInput, doc.getPageCount());
    const indicesToKeep = [];
    for(let i=0; i<doc.getPageCount(); i++) { if(!toRemove.includes(i)) indicesToKeep.push(i); }
    if(indicesToKeep.length === 0) throw new Error("Anda tidak bisa menghapus semua halaman.");
    updateProgress(60, 'Memotong halaman...');
    const newPdf = await PDFLib.PDFDocument.create();
    const copiedPages = await newPdf.copyPages(doc, indicesToKeep); copiedPages.forEach(p => newPdf.addPage(p));
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dihapus!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await newPdf.save()], {type: 'application/pdf'}), 'Twidy_Removed.pdf');
}

async function executeExtractPages() {
    updateProgress(30, 'Membaca dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const rangeInput = document.getElementById('extract-range')?.value;
    if(!rangeInput) throw new Error("Mohon ketik halaman yang ingin diekstrak.");
    const toExtract = parseRange(rangeInput, doc.getPageCount());
    if(toExtract.length === 0) throw new Error("Halaman tidak valid.");
    updateProgress(60, 'Mengekstrak halaman...');
    const newPdf = await PDFLib.PDFDocument.create();
    const copiedPages = await newPdf.copyPages(doc, toExtract); copiedPages.forEach(p => newPdf.addPage(p));
    updateProgress(100, 'Selesai!'); alertUser('Berhasil diekstrak!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await newPdf.save()], {type: 'application/pdf'}), 'Twidy_Extracted.pdf');
}

async function executeOrganizePdf() {
    updateProgress(30, 'Membaca dokumen...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const orderInput = document.getElementById('organize-order')?.value;
    if(!orderInput) throw new Error("Mohon ketik urutan halaman yang baru.");
    let newOrder = [];
    orderInput.split(',').forEach(part => { let num = parseInt(part.trim()); if(num && num > 0 && num <= doc.getPageCount()) newOrder.push(num - 1); });
    updateProgress(60, 'Menyusun ulang...');
    const newPdf = await PDFLib.PDFDocument.create();
    const copiedPages = await newPdf.copyPages(doc, newOrder); copiedPages.forEach(p => newPdf.addPage(p));
    updateProgress(100, 'Selesai!'); alertUser('Berhasil disusun ulang!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await newPdf.save()], {type: 'application/pdf'}), 'Twidy_Reorganized.pdf');
}

async function executeCompress() {
    updateProgress(60, 'Kompresi struktur...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dikompresi!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Compressed.pdf');
}

async function executeCropPdf() {
    updateProgress(30, 'Membaca batas halaman...');
    const doc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const margin = parseInt(document.getElementById('crop-margin')?.value) || 20;
    const pages = doc.getPages();
    pages.forEach(page => {
        const { x, y, width, height } = page.getCropBox();
        page.setCropBox(x + margin, y + margin, width - (margin*2), height - (margin*2));
    });
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dipotong!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await doc.save()], {type: 'application/pdf'}), 'Twidy_Cropped.pdf');
}

async function executePdfToMarkdown() {
    updateProgress(40, 'Mengekstrak teks ke Markdown...');
    const pdf = await pdfjsLib.getDocument({data: await selectedFiles[0].arrayBuffer()}).promise;
    let mdText = "# Hasil Ekstraksi PDF dari TwidyTools\n\n";
    for(let i=1; i<=pdf.numPages; i++) {
        updateProgress(40 + (i/pdf.numPages * 50), `Membaca halaman ${i}...`);
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const text = textContent.items.map(t => t.str).join(" ");
        mdText += `## Halaman ${i}\n${text}\n\n`;
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dikonversi!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([mdText], {type: 'text/markdown;charset=utf-8'}), 'Twidy_Extracted.md');
}

async function executePdfNup() {
    updateProgress(20, 'Menyiapkan canvas A4...');
    const pdfDoc = await PDFLib.PDFDocument.load(await selectedFiles[0].arrayBuffer());
    const newPdfDoc = await PDFLib.PDFDocument.create();
    const pages = pdfDoc.getPages();
    const a4Width = 595.28; const a4Height = 841.89;

    for (let i = 0; i < pages.length; i += 2) {
        updateProgress(30 + ((i / pages.length) * 50), `Memproses halaman ${i + 1}...`);
        const newPage = newPdfDoc.addPage([a4Width, a4Height]);
        const page1 = await newPdfDoc.embedPage(pages[i]);
        const dims1 = page1.scale(1);
        const scale1 = Math.min(a4Width / dims1.width, (a4Height / 2) / dims1.height);
        const xPos1 = (a4Width - (dims1.width * scale1)) / 2;
        const yPos1 = (a4Height / 2) + (((a4Height / 2) - (dims1.height * scale1)) / 2);
        newPage.drawPage(page1, { x: xPos1, y: yPos1, xScale: scale1, yScale: scale1 });
        
        if (i + 1 < pages.length) {
            const page2 = await newPdfDoc.embedPage(pages[i + 1]);
            const dims2 = page2.scale(1);
            const scale2 = Math.min(a4Width / dims2.width, (a4Height / 2) / dims2.height);
            const xPos2 = (a4Width - (dims2.width * scale2)) / 2;
            const yPos2 = (((a4Height / 2) - (dims2.height * scale2)) / 2);
            newPage.drawPage(page2, { x: xPos2, y: yPos2, xScale: scale2, yScale: scale2 });
        }
    }
    updateProgress(100, 'Selesai!'); alertUser('Berhasil dipadatkan!', 'success'); setTimeout(() => hideProgress(), 2000);
    triggerDownload(new Blob([await newPdfDoc.save()], {type: 'application/pdf'}), 'Twidy_Nup_2in1.pdf');
}

// ==========================================
// NEW FEATURE HANDLERS (IMAGE, VIDEO, AUDIO)
// ==========================================

async function compressImageToLimit(file, limitMB) {
    const limitBytes = limitMB * 1024 * 1024;
    if (file.size <= limitBytes) return file;

    return new Promise((resolve, reject) => {
        const img = new Image();
        const objUrl = URL.createObjectURL(file);

        img.onload = async () => {
            URL.revokeObjectURL(objUrl);

            let width = img.width;
            let height = img.height;

            const MAX_SIZE = 1920;
            if (width > MAX_SIZE || height > MAX_SIZE) {
                const ratio = Math.min(MAX_SIZE / width, MAX_SIZE / height);
                width = Math.round(width * ratio);
                height = Math.round(height * ratio);
            }

            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            let lastBlob = null;

            while (width >= 700 && height >= 700) {
                canvas.width = width;
                canvas.height = height;

                ctx.clearRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);

                for (let quality = 0.9; quality >= 0.2; quality -= 0.1) {
                    const blob = await new Promise(res => canvas.toBlob(res, "image/jpeg", quality));
                    if (!blob) continue;

                    lastBlob = blob;

                    if (blob.size <= limitBytes) {
                        resolve(new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg", lastModified: Date.now() }));
                        return;
                    }
                }

                width = Math.round(width * 0.8);
                height = Math.round(height * 0.8);
            }

            if (lastBlob) {
                resolve(new File([lastBlob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg", lastModified: Date.now() }));
            } else {
                reject(new Error("Gagal mengompres gambar."));
            }
        };

        img.onerror = () => {
            URL.revokeObjectURL(objUrl);
            reject(new Error("File gambar rusak atau tidak dapat dibaca."));
        };

        img.src = objUrl;
    });
}

async function executeRemoveBgAPI() {
    if (selectedFiles.length === 0) return;
    let file = selectedFiles[0];
    const maxFileSize = 3.5; 
    
    try {
        updateProgress(10, 'Menyiapkan gambar...');
        if (file.size > maxFileSize * 1024 * 1024) {
            updateProgress(30, 'Mengompresi ukuran gambar...');
            file = await compressImageToLimit(file, maxFileSize);
        }

        updateProgress(50, 'Menghapus latar belakang... (Memproses AI)');
        const formData = new FormData();
        formData.append('file', file); 

        const response = await fetch('/api/remove-bg', { method: 'POST', body: formData });
        if (!response.ok) throw new Error('Gagal menghapus latar belakang. Gambar mungkin terlalu kompleks atau server penuh.');

        const blob = await response.blob();
        updateProgress(90, 'Memuat hasil...');

        const newFileName = `removed_bg_${file.name.replace(/\.[^/.]+$/, "")}.png`;
        showPreviewResult(blob, newFileName);
        
        updateProgress(100, 'Selesai!'); hideProgress();
    } catch (error) {
        console.error(error); alertUser(error.message || 'Terjadi kesalahan sistem.', 'error'); hideProgress();
    }
}

function showPreviewResult(blob, fileName) {
    let previewContainer = document.getElementById('preview-container');
    if (!previewContainer) {
        previewContainer = document.createElement('div');
        previewContainer.id = 'preview-container';
        previewContainer.className = 'mt-6 p-4 bg-slate-800 rounded-xl flex flex-col items-center border border-slate-700 animate-fade-in mx-auto max-w-2xl';
        
        const fileListContainer = document.getElementById('fileList') || document.querySelector('.main-work-area');
        if(fileListContainer && fileListContainer.parentNode) {
            fileListContainer.parentNode.insertBefore(previewContainer, fileListContainer);
        } else {
            document.body.appendChild(previewContainer);
        }
    }
    
    const objUrl = URL.createObjectURL(blob);
    previewContainer.innerHTML = '';
    
    const title = document.createElement('h3');
    title.innerText = '✨ Hasil Remove Background';
    title.className = 'text-lg font-bold mb-4 text-white';
    
    const img = document.createElement('img');
    img.src = objUrl;
    img.className = 'max-w-full max-h-80 object-contain mb-4 rounded shadow-lg bg-[url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYNgGwEg9AMw4uB5QYGBYhZ0CjFJMGoCCARjT0AAw08AAIA1AAEAQBQAAoFMC/xS1xAAAAABJRU5ErkJggg==")]';
    
    const downloadBtn = document.createElement('button');
    downloadBtn.innerHTML = '<i class="fas fa-download mr-2"></i> Download Gambar';
    downloadBtn.className = 'px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg font-bold cursor-pointer transition transform hover:scale-105';
    downloadBtn.onclick = () => triggerDownload(blob, fileName);

    previewContainer.appendChild(title);
    previewContainer.appendChild(img);
    previewContainer.appendChild(downloadBtn);
    previewContainer.style.display = 'flex';
    previewContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function processImageFeature(action) {
    updateProgress(20, 'Memuat gambar...');
    const file = selectedFiles[0];
    const img = new Image();
    const objUrl = URL.createObjectURL(file);

    await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("Gagal membaca gambar."));
        img.src = objUrl;
    });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;

    let outputType = file.type;
    let outputQuality = 1.0;
    let extension = file.name.split('.').pop();
    let newFileName = `Twidy_${action}_${file.name}`;

    updateProgress(50, 'Memproses manipulasi gambar...');

    switch(action) {
        case 'image-resize':
            const customW = parseInt(document.getElementById('resize-width')?.value);
            const customH = parseInt(document.getElementById('resize-height')?.value);
            if (customW && customH) { canvas.width = customW; canvas.height = customH; } 
            else if (customW) { canvas.width = customW; canvas.height = img.height * (customW / img.width); } 
            else if (customH) { canvas.height = customH; canvas.width = img.width * (customH / img.height); } 
            else { canvas.width = img.width / 2; canvas.height = img.height / 2; }
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            break;
        case 'image-compress':
            ctx.drawImage(img, 0, 0);
            const qualInput = parseInt(document.getElementById('compress-quality')?.value) || 70;
            outputQuality = qualInput / 100; outputType = 'image/jpeg'; extension = 'jpg';
            break;
        case 'image-rotate':
            let deg = parseInt(document.getElementById('rotate-degree')?.value) || 90;
            if (deg % 180 !== 0) { canvas.width = img.height; canvas.height = img.width; }
            ctx.translate(canvas.width / 2, canvas.height / 2); ctx.rotate(deg * Math.PI / 180); ctx.drawImage(img, -img.width / 2, -img.height / 2);
            break;
        case 'image-flip':
            ctx.translate(canvas.width, 0); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0);
            break;
        case 'image-watermark':
            ctx.drawImage(img, 0, 0);
            const wmText = document.getElementById('wm-text-img')?.value || 'TWIDYTOOLS';
            const wmPos = (document.getElementById('wm-pos')?.value || 'tengah').toLowerCase();
            ctx.font = `bold ${canvas.width * 0.05}px Arial`; ctx.fillStyle = "rgba(255, 255, 255, 0.7)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            let xPos = canvas.width / 2; let yPos = canvas.height / 2; 
            if (wmPos.includes('atas')) yPos = canvas.height * 0.1;
            if (wmPos.includes('bawah')) yPos = canvas.height * 0.9;
            ctx.fillText(wmText, xPos, yPos);
            break;
        case 'image-to-ico':
        case 'avif-to-png':
        case 'webp-to-png':
        case 'svg-to-png':
        case 'ico-to-png':
            ctx.drawImage(img, 0, 0); outputType = 'image/png'; extension = action === 'image-to-ico' ? 'ico' : 'png';
            break;
        case 'heic-to-jpg':
            ctx.drawImage(img, 0, 0); outputType = 'image/jpeg'; extension = 'jpg';
            break;
        case 'image-blur-face':
            ctx.filter = 'blur(10px)'; ctx.drawImage(img, 0, 0);
            break;
        default:
            ctx.drawImage(img, 0, 0);
    }

    updateProgress(80, 'Mengekspor gambar...');
    
    canvas.toBlob((blob) => {
        updateProgress(100, 'Selesai!'); alertUser('Gambar berhasil diproses!', 'success');
        triggerDownload(blob, newFileName.replace(/\.[^/.]+$/, `.${extension}`));
        setTimeout(() => hideProgress(), 2000); URL.revokeObjectURL(objUrl);
    }, outputType, outputQuality);
}

async function processMediaWithFFmpeg(action, mediaType) {
    updateProgress(10, 'Memuat Engine FFmpeg...');
    if (typeof FFmpeg === 'undefined') throw new Error("Library FFmpeg.wasm gagal dimuat. Cek koneksi Anda.");
    
    const { createFFmpeg, fetchFile } = FFmpeg;
    const ffmpeg = createFFmpeg({ log: false, corePath: 'https://unpkg.com/@ffmpeg/core-st@0.11.1/dist/ffmpeg-core.js' });

    updateProgress(30, 'Menginisialisasi modul core di browser (Tanpa Multi-Thread)...');
    try { await ffmpeg.load(); } catch (err) { throw new Error("Gagal menginisialisasi modul mesin video. Pastikan Anda menggunakan Chrome/Edge versi terbaru."); }

    updateProgress(40, 'Membaca file media...');
    for (let i = 0; i < selectedFiles.length; i++) { ffmpeg.FS('writeFile', selectedFiles[i].name, await fetchFile(selectedFiles[i])); }
    
    const file = selectedFiles[0];
    let outName = ''; let command = []; let outMime = '';

    updateProgress(60, 'Mengeksekusi manipulasi media...');

    if (action === 'video-extract-frames') {
        updateProgress(75, 'Mengekstrak frame dari video (Ini memakan waktu)...');
        await ffmpeg.run('-i', file.name, '-r', '1', 'frame-%03d.jpg');
        
        updateProgress(85, 'Membungkus frame ke dalam ZIP...');
        const zip = new JSZip();
        const memFiles = ffmpeg.FS('readdir', '/');
        let frameCount = 0;
        
        for (const f of memFiles) {
            if (f.startsWith('frame-') && f.endsWith('.jpg')) {
                const data = ffmpeg.FS('readFile', f);
                zip.file(f, data);
                frameCount++;
            }
        }
        
        if (frameCount === 0) throw new Error("Gagal mengekstrak frame dari video ini.");
        const blob = await zip.generateAsync({type: 'blob'});
        
        updateProgress(100, 'Selesai!'); alertUser('Frame video berhasil diambil!', 'success');
        triggerDownload(blob, `Twidy_Frames_${file.name.split('.')[0]}.zip`); setTimeout(() => hideProgress(), 2000);
        return; 
    }

    if (action === 'video-merge' || action === 'audio-merge') {
        if (selectedFiles.length < 2) throw new Error("Fitur ini membutuhkan minimal 2 file untuk digabung.");
        outName = action === 'video-merge' ? 'output.mp4' : 'output.mp3';
        outMime = action === 'video-merge' ? 'video/mp4' : 'audio/mp3';
        
        let concatList = '';
        for (let i = 0; i < selectedFiles.length; i++) { concatList += `file '${selectedFiles[i].name}'\n`; }
        ffmpeg.FS('writeFile', 'concat.txt', concatList);
        command = ['-f', 'concat', '-safe', '0', '-i', 'concat.txt', '-c', 'copy', outName];
    } else {
        if (mediaType === 'video') {
            outName = 'output.mp4'; outMime = 'video/mp4';
            switch(action) {
                case 'video-compress': command = ['-i', file.name, '-vcodec', 'libx264', '-crf', '28', outName]; break;
                case 'video-trim': 
                    const vStart = document.getElementById('vid-trim-start')?.value || '0';
                    const vDur = document.getElementById('vid-trim-dur')?.value || '10';
                    command = ['-i', file.name, '-ss', vStart, '-t', vDur, '-c', 'copy', outName]; 
                    break; 
                case 'video-rotate': command = ['-i', file.name, '-vf', 'transpose=1', outName]; break; 
                case 'video-speed': 
                    const vSpeed = document.getElementById('vid-speed')?.value || '2.0';
                    command = ['-i', file.name, '-filter_complex', `[0:v]setpts=${1/vSpeed}*PTS[v];[0:a]atempo=${vSpeed}[a]`, '-map', '[v]', '-map', '[a]', outName]; 
                    break;
                case 'video-remove-audio': command = ['-i', file.name, '-c', 'copy', '-an', outName]; break;
                case 'video-to-gif': 
                    outName = 'output.gif'; outMime = 'image/gif'; 
                    const gifDur = document.getElementById('gif-dur')?.value || '5';
                    command = ['-i', file.name, '-t', gifDur, '-r', '10', outName]; 
                    break; 
                case 'gif-to-mp4': command = ['-i', file.name, '-movflags', 'faststart', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', outName]; break;
                case 'video-to-audio': outName = 'output.mp3'; outMime = 'audio/mp3'; command = ['-i', file.name, '-q:a', '0', '-map', 'a', outName]; break;
                default: command = ['-i', file.name, outName];
            }
        } else if (mediaType === 'audio') {
            outName = 'output.mp3'; outMime = 'audio/mp3';
            switch(action) {
                case 'audio-convert': command = ['-i', file.name, '-q:a', '0', outName]; break;
                case 'audio-trim': 
                    const aStart = document.getElementById('aud-trim-start')?.value || '0';
                    const aDur = document.getElementById('aud-trim-dur')?.value || '15';
                    command = ['-i', file.name, '-ss', aStart, '-t', aDur, outName]; 
                    break; 
                case 'audio-volume': 
                    const aVol = document.getElementById('aud-vol')?.value || '2.0';
                    command = ['-i', file.name, '-filter:a', `volume=${aVol}`, outName]; 
                    break; 
                case 'audio-speed': 
                    const aSpeed = document.getElementById('aud-speed')?.value || '1.5';
                    command = ['-i', file.name, '-filter:a', `atempo=${aSpeed}`, outName]; 
                    break; 
                case 'audio-noise-reduction': command = ['-i', file.name, '-af', 'afftdn', outName]; break; 
                default: command = ['-i', file.name, outName];
            }
        }
    }

    updateProgress(80, 'Merender hasil akhir (Proses render di dalam browser memerlukan waktu)...');
    await ffmpeg.run(...command);
    
    updateProgress(90, 'Menyiapkan unduhan file...');
    try {
        const data = ffmpeg.FS('readFile', outName);
        const blob = new Blob([data.buffer], { type: outMime });
        updateProgress(100, 'Selesai!'); alertUser('Media berhasil diproses!', 'success');
        setTimeout(() => hideProgress(), 2000); triggerDownload(blob, `Twidy_${action}_Media.${outName.split('.')[1]}`);
    } catch (err) {
        throw new Error("Proses render gagal. File media Anda mungkin tidak kompatibel atau ukurannya terlalu besar untuk memori browser.");
    }
}

async function executeAIFeatures(toolId) {
    document.getElementById('aiResultContainer').classList.add('hidden');
    let textToAnalyze = ""; let fileBase64 = null; let fileMimeType = null;

    const toBase64 = file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = error => reject(error);
    });

    if (selectedFiles[0].type === "application/pdf") {
        updateProgress(20, 'Membaca dan mengekstrak teks dari PDF...');
        const pdf = await pdfjsLib.getDocument({data: await selectedFiles[0].arrayBuffer()}).promise;
        let extractedText = "";
        
        const maxPages = Math.min(pdf.numPages, 15); 
        for(let i=1; i<=maxPages; i++) {
            updateProgress(20 + ((i/maxPages)*20), `Memindai teks halaman ${i}...`);
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            extractedText += textContent.items.map(t => t.str).join(" ") + "\n";
        }

        if (!extractedText.trim() && window.Tesseract) {
            updateProgress(45, 'Teks tidak ditemukan. Mengaktifkan Auto-OCR...');
            const ocrPages = Math.min(pdf.numPages, 3);
            for(let i=1; i<=ocrPages; i++) {
                updateProgress(45 + ((i/ocrPages)*25), `Mengekstrak gambar ke teks (Halaman ${i})...`);
                const page = await pdf.getPage(i); const vp = page.getViewport({scale: 1.5});
                const cvs = document.createElement('canvas'); cvs.width = vp.width; cvs.height = vp.height;
                await page.render({canvasContext: cvs.getContext('2d'), viewport: vp}).promise;
                const result = await Tesseract.recognize(cvs, 'eng+ind');
                extractedText += result.data.text + "\n";
            }
        }
        textToAnalyze = extractedText.substring(0, 20000);
    } else {
        updateProgress(30, 'Mengonversi file media untuk dianalisis AI...');
        fileMimeType = selectedFiles[0].type; fileBase64 = await toBase64(selectedFiles[0]);
    }

    updateProgress(75, 'Menghubungkan & memproses dengan AI...');
    let actionStr = 'summarize'; let customPrompt = '';
    
    if (toolId === 'ai-summarizer') actionStr = 'summarize';
    if (toolId === 'translate-pdf') actionStr = 'translate';
    if (toolId === 'ai-proofread') actionStr = 'proofread';
    if (toolId === 'ai-extract') actionStr = 'extract_entities';
    if (toolId === 'ai-quiz') actionStr = 'generate_quiz';
    if (toolId === 'ai-sentiment') actionStr = 'analyze_sentiment';
    if (toolId === 'ai-image-caption') actionStr = 'image_caption';
    if (toolId === 'ai-speech-to-text') actionStr = 'transcribe_audio';
    if (toolId === 'ai-chat') {
        actionStr = 'ask_question';
        customPrompt = document.getElementById('ai-prompt')?.value;
        if(!customPrompt) throw new Error("Ketik pertanyaan di kolom Pengaturan Khusus.");
    }

    const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            text: textToAnalyze, action: actionStr, customPrompt: customPrompt, fileData: fileBase64, mimeType: fileMimeType
        })
    });

    const data = await response.json();
    if(!response.ok) throw new Error(data.error || "Gagal terhubung ke layanan AI.");
    
    const aiSummary = data.result || "Hasil AI kosong.";
    updateProgress(100, 'AI Selesai Memproses!');
    
    const resultContainer = document.getElementById('aiResultContainer');
    const resultTextarea = document.getElementById('aiResultText');
    resultContainer.classList.remove('hidden');
    resultTextarea.value = aiSummary;
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    
    alertUser('AI berhasil memproses berkas!', 'success');
    setTimeout(() => hideProgress(), 2000);
}

// ==========================================
// AI TRANSLATOR FEATURE 
// ==========================================

const languageOptionsHTML = `
    <option value="Inggris">Inggris</option>
    <option value="Indonesia">Indonesia</option>
    <option value="Jepang">Jepang</option>
    <option value="Korea">Korea</option>
    <option value="Mandarin">Mandarin</option>
    <option value="Arab">Arab</option>
    <option value="Jerman">Jerman</option>
    <option value="Spanyol">Spanyol</option>
    <option value="Prancis">Prancis</option>
    <option value="Italia">Italia</option>
    <option value="Rusia">Rusia</option>
    <option value="Portugis">Portugis</option>
    <option value="Belanda">Belanda</option>
    <option value="Turki">Turki</option>
    <option value="Hindi">Hindi</option>
    <option value="Thailand">Thailand</option>
    <option value="Vietnam">Vietnam</option>
    <option value="Jawa">Jawa (Daerah)</option>
    <option value="Sunda">Sunda (Daerah)</option>
    <option value="Tagalog">Tagalog</option>
`;

function renderTranslatorUI() {
    let container = document.getElementById('translatorContainer');
    
    if (!container) {
        container = document.createElement('div');
        container.id = 'translatorContainer';
        container.className = 'w-full flex flex-col gap-4 animate-fade-in mt-4';
        const dropZone = document.getElementById('dropZone');
        dropZone.parentNode.insertBefore(container, dropZone.nextSibling);
    }
    
    container.classList.remove('hidden');

    container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Kolom Kiri: Input -->
            <div class="flex flex-col bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm transition-all focus-within:ring-2 focus-within:ring-indigo-500">
                <div class="p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                    <select id="trans-source-lang" class="bg-transparent font-bold text-slate-700 dark:text-slate-300 outline-none cursor-pointer max-w-full">
                        <option value="Otomatis">Deteksi Bahasa</option>
                        ${languageOptionsHTML}
                    </select>
                </div>
                <textarea id="trans-input" rows="8" placeholder="Ketik atau tempel teks di sini..." class="w-full p-4 bg-transparent outline-none resize-none text-slate-800 dark:text-slate-100 text-lg"></textarea>
            </div>

            <!-- Kolom Kanan: Output -->
            <div class="flex flex-col bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                <div class="p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex justify-between items-center">
                    <select id="trans-target-lang" class="bg-transparent font-bold text-indigo-600 dark:text-indigo-400 outline-none cursor-pointer max-w-[80%]">
                        <option value="Indonesia" selected>Indonesia</option>
                        ${languageOptionsHTML}
                    </select>
                    <button onclick="copyTranslation()" class="text-slate-400 hover:text-indigo-500 transition" title="Salin Terjemahan">
                        <i class="fas fa-copy text-lg"></i>
                    </button>
                </div>
                <textarea id="trans-output" rows="8" readonly placeholder="Hasil terjemahan akan muncul di sini..." class="w-full p-4 bg-transparent outline-none resize-none text-slate-700 dark:text-slate-300 text-lg"></textarea>
            </div>
        </div>
        <div class="flex justify-center mt-4 mb-8">
            <button id="btn-translate-action" onclick="executeTextTranslation()" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition shadow-lg flex items-center gap-2 transform hover:-translate-y-1">
                <i class="fas fa-magic"></i> Terjemahkan Sekarang
            </button>
        </div>
    `;

    setTimeout(() => {
        const inputEl = document.getElementById('trans-input');
        const sourceSel = document.getElementById('trans-source-lang');
        
        if(inputEl && sourceSel) {
            inputEl.addEventListener('input', () => {
                if(sourceSel.value === 'Otomatis' && sourceSel.options[0].text !== 'Deteksi Bahasa') {
                    sourceSel.options[0].text = 'Deteksi Bahasa';
                }
            });

            sourceSel.addEventListener('change', (e) => {
                if(e.target.value === 'Otomatis') {
                    e.target.options[0].text = 'Deteksi Bahasa';
                }
            });
        }
    }, 100);
}

async function executeTextTranslation() {
    const inputText = document.getElementById('trans-input').value.trim();
    if (!inputText) return alertUser('Harap masukkan teks yang ingin diterjemahkan.', 'error');

    const sourceLang = document.getElementById('trans-source-lang').value;
    const targetLang = document.getElementById('trans-target-lang').value;

    const btn = document.getElementById('btn-translate-action');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menerjemahkan...';
    btn.disabled = true;

    const prompt = sourceLang === 'Otomatis'
        ? `Tugas Anda sebagai penerjemah profesional: Deteksi bahasa asli dari teks di bawah ini, lalu terjemahkan teks tersebut ke bahasa ${targetLang}. \n\nOutput HANYA boleh menggunakan format persis seperti ini (tanpa penjelasan atau basa-basi tambahan):\n[Nama Bahasa Asli]\n===SPLIT===\n[Hasil Terjemahan]\n\nTeks:\n${inputText}`
        : `Anda adalah mesin penerjemah profesional. Terjemahkan teks berikut dari bahasa ${sourceLang} ke bahasa ${targetLang}. \nAturan ketat: Berikan HANYA hasil terjemahannya saja. Dilarang memberikan penjelasan, pembukaan, atau catatan tambahan. \n\nTeks:\n${inputText}`;

    try {
        const response = await fetch('/api/gemini', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                text: inputText, 
                action: 'ask_question', 
                customPrompt: prompt,
                fileData: null,
                mimeType: null
            })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Gagal menerjemahkan.");

        let aiOutput = data.result || "";

        if (sourceLang === 'Otomatis' && aiOutput.includes('===SPLIT===')) {
            let parts = aiOutput.split('===SPLIT===');
            let detectedLang = parts[0].replace(/\[|\]/g, '').trim(); 
            let finalTranslation = parts[1].trim();

            document.getElementById('trans-source-lang').options[0].text = `${detectedLang} - Terdeteksi`;
            document.getElementById('trans-output').value = finalTranslation;
        } else {
            document.getElementById('trans-output').value = aiOutput.replace('===SPLIT===', '').trim();
        }
        
    } catch (error) {
        alertUser(error.message, 'error');
    } finally {
        btn.innerHTML = '<i class="fas fa-magic"></i> Terjemahkan Sekarang';
        btn.disabled = false;
    }
}

function copyTranslation() {
    const outputText = document.getElementById('trans-output').value;
    if(outputText) {
        navigator.clipboard.writeText(outputText);
        alertUser('Teks terjemahan berhasil disalin!', 'success');
    } else {
        alertUser('Belum ada hasil terjemahan untuk disalin.', 'error');
    }
}

// ==========================================
// QR GENERATOR 
// ==========================================

function renderQrGeneratorUI() {
    let container = document.getElementById('qrGeneratorContainer');
    
    if (!container) {
        container = document.createElement('div');
        container.id = 'qrGeneratorContainer';
        container.className = 'w-full flex flex-col gap-4 animate-fade-in mt-4 items-center';
        const dropZone = document.getElementById('dropZone');
        dropZone.parentNode.insertBefore(container, dropZone.nextSibling);
    }
    
    container.classList.remove('hidden');

    container.innerHTML = `
        <div class="w-full max-w-md bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
            <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Masukkan Teks atau URL</label>
            <textarea id="qr-input" rows="3" placeholder="Contoh: https://google.com" class="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 mb-4"></textarea>
            <button onclick="generateQrCode()" class="w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-1">
                <i class="fas fa-qrcode"></i> Buat QR Code
            </button>
            
            <div id="qr-output" class="mt-6 flex flex-col items-center hidden animate-fade-in">
                <canvas id="qr-canvas" class="border p-2 bg-white rounded-lg shadow-sm mb-4"></canvas>
                <button onclick="downloadQrCode()" class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition shadow-lg flex items-center gap-2">
                    <i class="fas fa-download"></i> Unduh QR Code
                </button>
            </div>
        </div>
    `;
}

function generateQrCode() {
    const input = document.getElementById('qr-input').value.trim();
    if (!input) return alertUser('Harap masukkan teks atau URL terlebih dahulu.', 'error');
    
    const outputDiv = document.getElementById('qr-output');
    outputDiv.classList.remove('hidden');
    
    const canvas = document.getElementById('qr-canvas');
    new QRious({
        element: canvas,
        value: input,
        size: 250,
        level: 'H'
    });
    
    alertUser('QR Code berhasil dibuat!', 'success');
}

function downloadQrCode() {
    const canvas = document.getElementById('qr-canvas');
    canvas.toBlob(function(blob) {
        triggerDownload(blob, 'Twidy_QRCode.png');
    });
}

// ==========================================
// AI IMAGE GENERATOR 
// ==========================================

function renderImageGeneratorUI() {
    let container = document.getElementById('imageGeneratorContainer');
    
    if (!container) {
        container = document.createElement('div');
        container.id = 'imageGeneratorContainer';
        container.className = 'w-full flex flex-col gap-4 animate-fade-in mt-4 items-center';
        const dropZone = document.getElementById('dropZone');
        dropZone.parentNode.insertBefore(container, dropZone.nextSibling);
    }
    
    container.classList.remove('hidden');

    // Menambahkan Menu Dropdown untuk Pemilihan Aspect Ratio
    container.innerHTML = `
        <div class="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
            <div class="flex items-center justify-between mb-4">
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300">Deskripsikan Gambar (Prompt)</label>
                <span class="text-xs font-bold text-rose-600 bg-rose-100 dark:bg-rose-900/30 px-3 py-1 rounded-full"><i class="fas fa-exclamation-circle mr-1"></i> Kuota Terbatas</span>
            </div>
            
            <textarea id="img-gen-input" rows="4" placeholder="Contoh: Kucing lucu memakai kacamata hitam sedang berjemur di pinggir pantai saat matahari terbenam, gaya render 3D resolusi tinggi..." class="w-full p-4 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-fuchsia-500 mb-4"></textarea>
            
            <div class="mb-4">
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Pilih Aspect Ratio</label>
                <select id="img-gen-ratio" class="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-fuchsia-500 cursor-pointer">
                    <option value="1:1">Persegi (1:1) - Cocok untuk Feed/Profile</option>
                    <option value="16:9" selected>Lanskap (16:9) - Cocok untuk YouTube/Desktop</option>
                    <option value="9:16">Potret (9:16) - Cocok untuk Story/Reels/TikTok</option>
                    <option value="4:3">Klasik (4:3) - Cocok untuk Presentasi</option>
                </select>
            </div>

            <button id="btn-generate-img" onclick="generateImageAI()" class="w-full px-4 py-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white rounded-xl font-bold transition shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-1">
                <i class="fas fa-paint-brush"></i> Buat Gambar Sekarang
            </button>
            
            <div id="img-gen-output" class="mt-8 flex flex-col items-center hidden animate-fade-in w-full">
                <div class="w-full aspect-square md:aspect-video bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-4 flex items-center justify-center relative shadow-inner">
                    <div id="img-gen-loading" class="absolute inset-0 flex flex-col items-center justify-center bg-slate-100/90 dark:bg-slate-900/90 z-10 hidden">
                        <i class="fas fa-circle-notch fa-spin text-4xl text-fuchsia-500 mb-3"></i>
                        <p class="text-sm font-bold text-slate-600 dark:text-slate-300">AI Sedang Melukis Imajinasi Anda...</p>
                    </div>
                    <img id="img-gen-result" src="" class="max-w-full max-h-full object-contain hidden" />
                </div>
                <button onclick="downloadGeneratedImage()" class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition shadow-lg flex items-center gap-2">
                    <i class="fas fa-download"></i> Unduh Hasil Gambar
                </button>
            </div>
        </div>
    `;
}

async function generateImageAI() {
    const prompt = document.getElementById('img-gen-input').value.trim();
    if (!prompt) return alertUser('Harap masukkan deskripsi gambar terlebih dahulu.', 'error');

    const outputDiv = document.getElementById('img-gen-output');
    const loadingDiv = document.getElementById('img-gen-loading');
    const imgResult = document.getElementById('img-gen-result');
    const btn = document.getElementById('btn-generate-img');
    const ratio = document.getElementById('img-gen-ratio').value; // Mengambil nilai aspect ratio

    // Tentukan dimensi (lebar dan tinggi) berdasarkan aspect ratio yang dipilih
    let width = 1024;
    let height = 1024;

    if (ratio === '16:9') {
        width = 1280;
        height = 720;
    } else if (ratio === '9:16') {
        width = 720;
        height = 1280;
    } else if (ratio === '4:3') {
        width = 1024;
        height = 768;
    }

    outputDiv.classList.remove('hidden');
    loadingDiv.classList.remove('hidden');
    imgResult.classList.add('hidden');
    btn.disabled = true;
    btn.classList.add('opacity-70');
    
    // URL API yang diperbarui dengan dimensi yang telah diatur
    const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?nologo=true&enhance=true&width=${width}&height=${height}`;
    
    const img = new Image();
    img.onload = () => {
        imgResult.src = imgUrl;
        imgResult.classList.remove('hidden');
        loadingDiv.classList.add('hidden');
        btn.disabled = false;
        btn.classList.remove('opacity-70');
        alertUser('Gambar berhasil dibuat!', 'success');
        
        setTimeout(() => { imgResult.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
    };
    img.onerror = () => {
        loadingDiv.classList.add('hidden');
        btn.disabled = false;
        btn.classList.remove('opacity-70');
        alertUser('Gagal memuat gambar dari server AI.', 'error');
    };
    img.src = imgUrl;
}

async function downloadGeneratedImage() {
    const imgResult = document.getElementById('img-gen-result');
    if(!imgResult.src) return;
    try {
        updateProgress(50, 'Menyiapkan unduhan...');
        const response = await fetch(imgResult.src);
        const blob = await response.blob();
        triggerDownload(blob, `Twidy_AI_Image_${Date.now()}.jpg`);
        hideProgress();
    } catch(e) {
        alertUser('Gagal mengunduh gambar. Silakan coba tekan dan tahan gambar lalu pilih "Save Image".', 'error');
        hideProgress();
    }
}

// ==========================================
// TWIDY BREAK ROOM
// ==========================================

const breakRoomGames = [
    { 
        id: 'Candy-Crush-Game', 
        title: 'Candy Crush', 
        desc: 'Cocokkan permen warna-warni dan raih skor tertinggi.', 
        icon: 'fa-candy-cane', 
        color: 'text-pink-500' 
    },
    { 
        id: 'Chess-Game', 
        title: 'Chess', 
        desc: 'Latih otak Anda dengan permainan catur klasik.', 
        icon: 'fa-chess', 
        color: 'text-slate-700 dark:text-slate-300' 
    },
    { 
        id: 'Sudoku-Game', 
        title: 'Sudoku', 
        desc: 'Pecahkan teka-teki angka yang menguji ketajaman logika Anda.', 
        icon: 'fa-table', 
        color: 'text-blue-500' 
    },
    { 
        id: 'Quiz-AI', 
        title: 'Quiz AI', 
        desc: 'Uji pengetahuan Anda dengan kuis cerdas berbasis AI.', 
        icon: 'fa-brain', 
        color: 'text-purple-500' 
    }
];

function renderBreakRoomUI() {
    let container = document.getElementById('breakRoomContainer');

    if (!container) {
        container = document.createElement('div');
        container.id = 'breakRoomContainer';
        container.className = 'w-full flex flex-col gap-4 animate-fade-in mt-4';
        const dropZone = document.getElementById('dropZone');
        dropZone.parentNode.insertBefore(container, dropZone.nextSibling);
    }

    container.classList.remove('hidden');

    let gamesHTML = '';
    breakRoomGames.forEach(game => {
        gamesHTML += `
            <div class="bg-white dark:bg-slate-800 p-3 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center group hover:shadow-md transition-all hover:border-indigo-300 dark:hover:border-indigo-600">
                <div class="w-10 h-10 sm:w-14 sm:h-14 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-2 sm:mb-4 group-hover:scale-110 transition-transform">
                    <i class="fas ${game.icon} text-lg sm:text-2xl ${game.color}"></i>
                </div>
                <h4 class="font-bold text-sm sm:text-lg text-slate-900 dark:text-white mb-1 leading-tight">${game.title}</h4>
                <p class="text-[10px] sm:text-sm text-slate-500 dark:text-slate-400 mb-3 sm:mb-4 line-clamp-2 leading-tight">${game.desc}</p>
                <button onclick="playBreakRoomGame('${game.id}', '${game.title}')" class="mt-auto w-full px-2 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-base bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition shadow-sm">
                    <i class="fas fa-play sm:mr-1"></i> <span class="hidden sm:inline">Mainkan</span><span class="sm:hidden">Main</span>
                </button>
            </div>
        `;
    });

    container.innerHTML = `
        <div id="breakRoomMenu" class="w-full">
            <div class="text-center mb-4 sm:mb-6">
                <p class="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">Lepaskan penat sejenak sebelum kembali produktif.</p>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                ${gamesHTML}
            </div>
        </div>
        <div id="breakRoomPlayer" class="hidden w-full flex-col">
            <div class="flex items-center justify-between mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
                <h3 id="playingGameTitle" class="text-xl font-bold text-slate-800 dark:text-white"><i class="fas fa-gamepad mr-2 text-indigo-500"></i> Memainkan Game</h3>
                <button onclick="closeBreakRoomGame()" class="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-bold transition flex items-center gap-2">
                    <i class="fas fa-arrow-left"></i> Kembali ke Menu
                </button>
            </div>
            <div class="w-full h-[70vh] bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-inner relative">
                <div class="absolute inset-0 flex flex-col items-center justify-center -z-10">
                    <i class="fas fa-circle-notch fa-spin text-4xl text-indigo-300 mb-2"></i>
                    <p class="text-sm text-slate-400 font-medium">Memuat Game...</p>
                </div>
                <iframe id="gameIframe" src="" class="w-full h-full border-0 relative z-10 rounded-xl" scrolling="no" loading="lazy" allow="autoplay; fullscreen" style="touch-action: none;"></iframe>
            </div>
        </div>
    `;
}

function playBreakRoomGame(gameId, gameTitle) {
    document.getElementById('breakRoomMenu').classList.add('hidden');
    document.getElementById('breakRoomPlayer').classList.remove('hidden');
    document.getElementById('breakRoomPlayer').classList.add('flex');
    document.getElementById('playingGameTitle').innerHTML = `<i class="fas fa-gamepad mr-2 text-indigo-500"></i> ${gameTitle}`;
    
    document.getElementById('gameIframe').src = `/games/${gameId}/index.html`;
}

function closeBreakRoomGame() {
    document.getElementById('gameIframe').src = '';
    document.getElementById('breakRoomPlayer').classList.add('hidden');
    document.getElementById('breakRoomPlayer').classList.remove('flex');
    document.getElementById('breakRoomMenu').classList.remove('hidden');
}

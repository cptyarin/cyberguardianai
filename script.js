const questions = [
  { category:"Sumber Tautan", text:"Apakah tautan dikirim oleh orang atau akun yang tidak dikenal?", example:"Contohnya, Anda menerima tautan dari akun baru yang belum pernah berkomunikasi dengan Anda.", weight:10, key:"unknownSender" },
  { category:"Sumber Tautan", text:"Apakah tautan dikirim melalui pesan yang tidak Anda minta?", example:"Contohnya, tautan datang tiba-tiba melalui SMS atau WhatsApp tanpa hubungan sebelumnya.", weight:5, key:"unsolicited" },
  { category:"Sumber Tautan", text:"Apakah pengirim meminta tautan segera dibuka atau ditindaklanjuti?", example:"Contohnya, kalimatnya: 'Buka sekarang sebelum tautannya habis' atau 'Selesaikan dalam 5 menit'.", weight:10, key:"urgency" },
  { category:"Sumber Tautan", text:"Apakah pengirim mengaku sebagai bank, marketplace, kurir, atau lembaga tertentu?", example:"Contohnya, pesan mengatasnamakan polisi, BCA, Shopee, J&T, atau perusahaan pemerintah.", weight:10, key:"officialClaim" },
  { category:"Sumber Tautan", text:"Apakah Anda sudah memastikan identitas pengirim melalui nomor atau aplikasi resmi?", example:"Contohnya, Anda membuka aplikasi bank secara langsung atau menelepon nomor yang tercantum di website resmi.", weight:-5, key:"officialVerified" },

  { category:"Permintaan Data", text:"Apakah website meminta username atau password layanan lain?", example:"Contohnya, halaman bernama 'Verifikasi Akun' meminta email dan kata sandi yang biasa Anda gunakan.", weight:15, key:"credentials" },
  { category:"Permintaan Data", text:"Apakah website meminta kode OTP yang baru dikirim ke handphone?", example:"Contohnya, Anda diminta mengetik 6 digit OTP yang seharusnya tidak dibagikan kepada pihak mana pun.", weight:30, key:"otp" },
  { category:"Permintaan Data", text:"Apakah website meminta PIN kartu atau PIN transaksi?", example:"Contohnya, formulir menanyakan PIN ATM, PIN mobile banking, atau PIN pembayaran.", weight:30, key:"pin" },
  { category:"Permintaan Data", text:"Apakah website meminta nomor kartu dan masa berlaku kartu?", example:"Contohnya, halaman mengharuskan Anda mengisi nomor kartu 16 digit dan tanggal kedaluwarsa.", weight:20, key:"cardNumber" },
  { category:"Permintaan Data", text:"Apakah website meminta kode CVV dari belakang kartu?", example:"Contohnya, situs meminta tiga angka CVV meskipun pembayaran seharusnya dilakukan di toko resmi.", weight:30, key:"cvv" },
  { category:"Permintaan Data", text:"Apakah website meminta foto KTP atau dokumen identitas?", example:"Contohnya, halaman meminta unggah KTP untuk klaim hadiah atau verifikasi hadiah undian.", weight:20, key:"idPhoto" },
  { category:"Permintaan Data", text:"Apakah website meminta foto wajah bersama KTP?", example:"Contohnya, Anda diminta memegang KTP lalu mengambil foto selfie sebagai syarat pencairan dana.", weight:20, key:"selfieId" },
  { category:"Permintaan Data", text:"Apakah website meminta data yang tidak berhubungan dengan layanannya?", example:"Contohnya, situs undangan pernikahan meminta password email atau informasi kartu kredit.", weight:15, key:"unrelatedData" },

  { category:"Transaksi", text:"Apakah pembayaran diminta untuk dilakukan di luar marketplace?", example:"Contohnya, penjual meminta transfer bank setelah transaksi semula dilakukan di platform marketplace.", weight:25, key:"outsidePayment" },
  { category:"Transaksi", text:"Apakah pembayaran diarahkan ke rekening atas nama pribadi?", example:"Contohnya, rekening berbeda dari nama perusahaan dan mengatasnamakan individu yang tidak dikenal.", weight:15, key:"personalAccount" },
  { category:"Transaksi", text:"Apakah Anda diminta membayar biaya admin sebelum hadiah atau dana dicairkan?", example:"Contohnya, Anda dinyatakan menang Rp10 juta tetapi harus membayar biaya pajak atau administrasi terlebih dahulu.", weight:20, key:"feeBeforeReward" },
  { category:"Transaksi", text:"Apakah harga produk jauh lebih murah dari harga normal?", example:"Contohnya, ponsel seharga Rp15 juta ditawarkan hanya Rp3 juta kepada pembeli baru.", weight:10, key:"tooCheap" },
  { category:"Transaksi", text:"Apakah penjual menolak menggunakan metode pembayaran resmi?", example:"Contohnya, penjual meminta transfer manual dan tidak menerima e-wallet atau bayar di tempat.", weight:15, key:"rejectOfficialPayment" },
  { category:"Transaksi", text:"Apakah Anda diminta mengirim bukti transfer melalui kontak pribadi?", example:"Contohnya, bukti pembayaran harus dikirim ke WhatsApp pribadi, bukan halaman pesanan resmi.", weight:10, key:"privateProof" },

  { category:"Tekanan Psikologis", text:"Apakah tersedia batas waktu yang sangat singkat?", example:"Contohnya, pesan menyatakan akun akan ditutup dalam 10 menit jika Anda tidak bertindak.", weight:10, key:"shortDeadline" },
  { category:"Tekanan Psikologis", text:"Apakah pesan mengatakan akun atau layanan Anda akan diblokir?", example:"Contohnya, 'Akun Anda akan dibekukan jika tidak melakukan verifikasi sekarang'.", weight:15, key:"accountBlocked" },
  { category:"Tekanan Psikologis", text:"Apakah pengguna ditakut-takuti dengan denda atau tuntutan?", example:"Contohnya, pesan mengancam akan mengenakan denda jika tautan tidak dibuka segera.", weight:15, key:"fineThreat" },
  { category:"Tekanan Psikologis", text:"Apakah terdapat kalimat 'segera', 'terakhir', atau 'hanya hari ini'?", example:"Contohnya, promosi memakai kalimat 'Kesempatan terakhir' atau 'Tutup dalam 3 menit'.", weight:10, key:"pressureWords" },
  { category:"Tekanan Psikologis", text:"Apakah Anda diminta merahasiakan transaksi kepada orang lain?", example:"Contohnya, pengirim berkata 'Jangan ceritakan kepada siapa pun' atau 'Rahasiakan kode ini'.", weight:15, key:"secrecy" },
  { category:"Tekanan Psikologis", text:"Apakah Anda dijanjikan hadiah yang tidak pernah Anda ikuti?", example:"Contohnya, Anda menerima kabar menang undian dari acara yang belum pernah Anda ikuti.", weight:15, key:"unexpectedReward" },

  { category:"Tampilan Website", text:"Apakah logo, ikon, atau identitas merek terlihat buram atau berbeda?", example:"Contohnya, logo layanan resmi tampil pecah, miring, atau memiliki tulisan yang berbeda.", weight:5, key:"badLogo" },
  { category:"Tampilan Website", text:"Apakah halaman memiliki banyak kesalahan ejaan atau tata bahasa?", example:"Contohnya, terdapat kata 'vverifikasi', 'silahkn', atau kalimat yang tidak natural.", weight:5, key:"badSpelling" },
  { category:"Tampilan Website", text:"Apakah tombol, kolom, atau tata letak terlihat tidak rapi?", example:"Contohnya, tombol bertumpuk, kolom keluar dari bingkai, atau teks tidak sejajar.", weight:5, key:"badLayout" },
  { category:"Tampilan Website", text:"Apakah alamat website berbeda dari nama layanan yang ditampilkan?", example:"Contohnya, halaman bertuliskan Shopee atau BCA tetapi alamatnya menggunakan domain acak.", weight:20, key:"domainMismatch" },
  { category:"Tampilan Website", text:"Apakah website membuka banyak iklan atau jendela pop-up?", example:"Contohnya, satu halaman secara berulang membuka tab baru atau meminta beberapa konfirmasi.", weight:5, key:"manyPopups" },
  { category:"Tampilan Website", text:"Apakah website memaksa izin notifikasi atau unduhan aplikasi?", example:"Contohnya, halaman meminta 'Izinkan' notifikasi sebelum bisa melihat isi atau mengirim berkas.", weight:10, key:"forcedPermission" },
  { category:"Tampilan Website", text:"Apakah halaman meniru halaman login layanan yang terkenal?", example:"Contohnya, tampilan email atau perbankan sangat mirip tetapi terdapat alamat dan formulir mencurigakan.", weight:20, key:"fakeLogin" }
];

let currentQuestion = 0;
let answers = {};
let initialUrlScore = 0;
let initialUrlFindings = [];
let currentFileName = "";
let currentAnalysisType = "Website";
let authMode = "login";
let ocrText = "";

const urlForm = document.getElementById("urlForm");
const urlInput = document.getElementById("urlInput");
const questionModal = document.getElementById("questionModal");
const resultModal = document.getElementById("resultModal");
const historyModal = document.getElementById("historyModal");

function openModal(modal) { modal.hidden = false; document.body.style.overflow = "hidden"; }
function closeModal(modal) { modal.hidden = true; document.body.style.overflow = ""; }

document.querySelector(".nav-toggle").addEventListener("click", (event) => {
  const menu = document.querySelector(".nav-links");
  menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", menu.classList.contains("open"));
});

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const raw = urlInput.value.trim();
  if (!raw) {
    showToast("Masukkan alamat website terlebih dahulu.");
    urlInput.focus();
    return;
  }

  const analysis = analyzeUrl(raw);
  if (!analysis.valid) {
    showToast("Masukkan alamat website yang valid, misalnya example.com.");
    urlInput.focus();
    return;
  }
  initialUrlScore = analysis.score;
  initialUrlFindings = analysis.findings;
  currentFileName = raw;
  currentAnalysisType = "Website";
  answers = {};
  currentQuestion = 0;
  renderQuestion();
  openModal(questionModal);
});

function analyzeUrl(raw) {
  let score = 0;
  const findings = [];
  let value = raw.trim();
  if (!/^https?:\/\//i.test(value)) value = "https://" + value;

  let parsed;
  try { parsed = new URL(value); } catch (_) {
    return { valid: false, score: 25, findings: [{ title: "Format alamat perlu diperiksa", detail: "Alamat yang dimasukkan tidak dapat dibaca sebagai URL." }] };
  }

  if (!parsed.hostname || parsed.hostname === "localhost" || (!parsed.hostname.includes(".") && parsed.protocol === "https:")) {
    return { valid: false, score: 25, findings: [{ title: "Format alamat perlu diperiksa", detail: "Masukkan nama domain lengkap, misalnya example.com." }] };
  }
  parsed.hostname = parsed.hostname.toLowerCase();

  if (parsed.protocol !== "https:") {
    score += 10;
    findings.push({ title: "Tidak menggunakan HTTPS", detail: "Koneksi tidak memiliki perlindungan yang memadai." });
  }
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname)) {
    score += 15;
    findings.push({ title: "Menggunakan alamat IP", detail: "Website memakai alamat IP, bukan nama domain yang biasa dikenali." });
  }
  if (/login|verify|account|secure|update|hadiah|bonus|claim|winner|refund|confirm|suspend/i.test(parsed.hostname)) {
    score += 10;
    findings.push({ title: "Kata mencurigakan pada alamat", detail: "Alamat mengandung istilah yang sering dipakai halaman penipuan." });
  }
  if (parsed.hostname.split(".").length - 1 > 3) {
    score += 10;
    findings.push({ title: "Jumlah subdomain tidak biasa", detail: "Alamat memiliki lapisan domain yang berlebihan." });
  }
  if ((parsed.hostname.match(/-/g) || []).length >= 3) {
    score += 10;
    findings.push({ title: "Karakter domain mencurigakan", detail: "Domain menggunakan banyak tanda hubung." });
  }
  if (/bit\.ly|tinyurl|t\.co|s\.id|rebrand\.ly/i.test(parsed.hostname)) {
    score += 5;
    findings.push({ title: "Menggunakan pemendek URL", detail: "Tujuan sebenarnya dari tautan disembunyikan oleh pemendek." });
  }
  if (parsed.hostname.includes("@")) {
    score += 15;
    findings.push({ title: "Alamat mengandung karakter @", detail: "Karakter tersebut dapat digunakan untuk menyembunyikan tujuan tautan." });
  }
  if (/(bank|dana|ovo|gopay|shopee|tokopedia|blibli|bca|bri|mandiri|lazada)/i.test(parsed.hostname) &&
      !/(bank|dana|ovo|gopay|shopee|tokopedia|blibli|bca|bri|mandiri|lazada)\.(com|co\.id|id)$/.test(parsed.hostname)) {
    score += 20;
    findings.push({ title: "Domain menyerupai layanan resmi", detail: "Nama domain berpotensi meniru layanan yang dikenal." });
  }
  return { valid: true, score: Math.min(score, 100), findings };
}

function getQuestionIllustration(question) {
  const caseView = (icon, title, detail, tag, style = "") =>
    `<div class="illustration-case"><div class="case-icon ${style}">${icon}</div><div class="case-mock"><strong>${title}</strong><span>${detail}</span><b class="${style === "safe" ? "safe-tag" : style === "danger" ? "danger-tag" : ""}">${tag}</b></div></div>`;

  switch (question.key) {
    case "unknownSender":
      return caseView("?", "Pengirim Baru", "Akun belum pernah berkomunikasi dengan Anda.", "Tidak dikenal", "danger");
    case "unsolicited":
      return caseView("✉", "Pesan Masuk Tanpa Permintaan", "Tautan datang tiba-tiba melalui SMS atau chat.", "Pesan tidak diminta", "warning");
    case "urgency":
      return caseView("⏱", "Hitungan Mundur", "Pesan meminta tindakan dalam waktu sangat singkat.", "Segera / batas waktu", "danger");
    case "officialClaim":
      return caseView("◆", "Pengakuan Identitas Resmi", "Pengirim mengaku sebagai bank, kurir, atau lembaga.", "Belum diverifikasi", "warning");
    case "officialVerified":
      return caseView("✓", "Verifikasi Saluran Resmi", "Identitas dicek melalui aplikasi atau nomor resmi.", "Saluran resmi", "safe");
    case "credentials":
      return caseView("🔑", "Formulir Masuk", "Email dan password diminta di halaman tidak biasa.", "Jangan masukkan", "danger");
    case "otp":
      return caseView("······", "Kode OTP", "Enam digit OTP diminta pihak lain.", "Rahasia OTP", "danger");
    case "pin":
      return caseView("PİN", "PIN Transaksi", "PIN kartu atau mobile banking diminta website.", "Rahasia PIN", "danger");
    case "cardNumber":
      return caseView("▭", "Nomor Kartu", "Nomor kartu dan tanggal kedaluwarsa diminta.", "Data kartu", "danger");
    case "cvv":
      return caseView("123", "Kode CVV", "Tiga angka di belakang kartu diminta.", "Jangan dibagikan", "danger");
    case "idPhoto":
      return caseView("🪪", "Unggah KTP", "Dokumen identitas diminta untuk klaim atau verifikasi.", "Unggah dokumen", "danger");
    case "selfieId":
      return caseView("◉", "Foto Wajah + KTP", "Pengguna diminta memegang KTP saat selfie.", "Verifikasi mencurigakan", "danger");
    case "unrelatedData":
      return caseView("?", "Data Tidak Relevan", "Website meminta data yang tidak sesuai layanannya.", "Pertanyakan tujuan", "warning");
    case "outsidePayment":
      return caseView("⇄", "Luar Marketplace", "Pembayaran dipindahkan dari platform ke pihak lain.", "Pindah luar platform", "danger");
    case "personalAccount":
      return caseView("人", "Rekening Pribadi", "Tujuan transfer atas nama individu, bukan perusahaan.", "Nama penerima", "warning");
    case "feeBeforeReward":
      return caseView("Rp", "Biaya Sebelum Hadiah", "Biaya admin diminta agar dana atau hadiah dicairkan.", "Bayar dulu", "danger");
    case "tooCheap":
      return caseView("↓", "Harga Tidak Wajar", "Harga jauh di bawah harga pasar normal.", "Terlalu murah", "warning");
    case "rejectOfficialPayment":
      return caseView("×", "Metode Pembayaran Ditolak", "Penjual menolak metode pembayaran aman dan resmi.", "Tanpa perlindungan", "danger");
    case "privateProof":
      return caseView("📎", "Bukti Lewat Chat Pribadi", "Bukti transfer dikirim ke WhatsApp pribadi penjual.", "Kontak tidak resmi", "warning");
    case "shortDeadline":
      return caseView("10", "Batas Waktu 10 Menit", "Pesan menciptakan kepanikan agar segera bertindak.", "Hitungan mundur", "danger");
    case "accountBlocked":
      return caseView("▣", "Ancaman Akun Diblokir", "Akun diklaim akan dibekukan jika tidak verifikasi.", "Ancaman", "danger");
    case "fineThreat":
      return caseView("!", "Ancaman Denda", "Pengguna ditakut-takuti dengan denda atau tuntutan.", "Tekanan", "danger");
    case "pressureWords":
      return caseView("!", "Kalimat Mendesak", "Terdapat kata segera, terakhir, atau hanya hari ini.", "Urgensi buatan", "warning");
    case "secrecy":
      return caseView("◈", "Permintaan Rahasia", "Pengguna diminta merahasiakan transaksi atau kode.", "Jangan dirahasiakan", "danger");
    case "unexpectedReward":
      return caseView("★", "Hadiah Tak Terduga", "Pengguna mendapat kabar menang undian yang tidak diikuti.", "Hadiah tidak masuk akal", "danger");
    case "badLogo":
      return caseView("▧", "Logo Tidak Konsisten", "Logo buram, terpotong, atau berbeda dari layanan resmi.", "Cek identitas", "warning");
    case "badSpelling":
      return caseView("Aa", "Ejaan Tidak Rapi", "Terdapat banyak salah ketik atau kalimat tidak alami.", "Banyak kesalahan", "warning");
    case "badLayout":
      return caseView("▦", "Tata Letak Tidak Rapi", "Tombol dan kolom terlihat melenceng atau bertumpuk.", "Halaman tidak biasa", "warning");
    case "domainMismatch":
      return caseView("www", "Alamat Tidak Sesuai", "Nama layanan tampak resmi tetapi alamat domain berbeda.", "Cek alamat", "danger");
    case "manyPopups":
      return caseView("□□", "Banyak Pop-up", "Halaman membuka beberapa iklan atau jendela tambahan.", "Interaksi berulang", "warning");
    case "forcedPermission":
      return caseView("🔔", "Izin Dipaksa", "Notifikasi atau unduhan diminta sebelum pengguna lanjut.", "Izin tidak wajar", "danger");
    case "fakeLogin":
      return caseView("LOG", "Tampilan Login Tiruan", "Halaman meniru login layanan terkenal dengan domain lain.", "Kemungkinan phishing", "danger");
    default:
      return caseView("i", "Pertanyaan Pemeriksaan", "Periksa apakah indikator berikut terlihat pada kejadian Anda.", "Tinjau contoh", "");
  }
}

function renderQuestion() {
  const question = questions[currentQuestion];
  document.getElementById("questionTitle").textContent = `Pertanyaan ${currentQuestion + 1} dari ${questions.length}`;
  document.getElementById("questionCategory").textContent = question.category;
  document.getElementById("questionText").textContent = question.text;
  document.getElementById("exampleText").textContent = question.example;
  document.getElementById("questionIllustration").innerHTML = getQuestionIllustration(question);
  document.getElementById("questionProgress").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.querySelectorAll("#answerGrid button").forEach(button => {
    button.classList.toggle("selected", answers[question.key] === button.dataset.answer);
  });
  document.getElementById("nextQuestion").disabled = !answers[question.key];
  document.getElementById("prevQuestion").disabled = currentQuestion === 0;
}

document.querySelectorAll("#answerGrid button").forEach(button => {
  button.addEventListener("click", () => {
    const question = questions[currentQuestion];
    answers[question.key] = button.dataset.answer;
    document.querySelectorAll("#answerGrid button").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    document.getElementById("nextQuestion").disabled = false;
  });
});

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    closeModal(questionModal);
    showResult();
  }
});

document.getElementById("prevQuestion").addEventListener("click", () => {
  if (currentQuestion > 0) { currentQuestion--; renderQuestion(); }
});
document.getElementById("closeModal").addEventListener("click", () => closeModal(questionModal));
document.getElementById("closeResult").addEventListener("click", () => closeModal(resultModal));
document.getElementById("checkAgain").addEventListener("click", () => {
  closeModal(resultModal);
  urlInput.focus();
  document.getElementById("beranda").scrollIntoView({ behavior: "smooth" });
});

function showResult(extraScore = 0, extraFindings = []) {
  let score = initialUrlScore + extraScore;
  const findings = [...initialUrlFindings, ...extraFindings];

  questions.forEach(question => {
    if (answers[question.key] === "yes") {
      score += question.weight;
      findings.push({ title: question.text.replace(/^Apakah\s*/i, "").replace(/\?$/, ""), detail: "Indikasi ini menambah bobot risiko pada hasil pemeriksaan." });
      if (question.key === "officialVerified") {
        findings[findings.length - 1].detail = "Pengirim sudah diverifikasi melalui saluran resmi.";
      }
    } else if (answers[question.key] === "unknown") {
      score += 3;
    } else if (answers[question.key] === "no" && question.key === "officialVerified") {
      score += 10;
      findings.push({ title: "Identitas pengirim belum diverifikasi", detail: "Pemeriksaan melalui kanal resmi membantu membedakan layanan asli dan palsu." });
    }
  });

  const critical = answers.otp === "yes" || answers.pin === "yes" || answers.cvv === "yes" ||
    answers.credentials === "yes" && answers.threat === "yes" ||
    answers.domainMismatch === "yes" && answers.credentials === "yes" ||
    answers.fakeLogin === "yes" && answers.credentials === "yes" ||
    answers.outsidePayment === "yes" && answers.urgency === "yes";
  if (critical) score = Math.max(score, 61);
  score = Math.min(Math.max(score, 0), 100);

  const result = getResultCategory(score);
  document.getElementById("resultScore").textContent = score;
  document.getElementById("resultRing").style.setProperty("--score", score);
  document.getElementById("resultRing").style.setProperty("--ring-color", result.color);
  document.getElementById("resultBadge").textContent = result.label;
  document.getElementById("resultBadge").className = `status-badge ${result.className}`;
  document.getElementById("resultMainTitle").textContent = result.title;
  document.getElementById("resultSummary").textContent = result.summary;
  document.getElementById("resultRecommendation").textContent = result.recommendation;

  const uniqueFindings = [];
  findings.forEach(finding => {
    if (!uniqueFindings.some(item => item.title === finding.title)) uniqueFindings.push(finding);
  });
  document.getElementById("resultFindings").innerHTML = uniqueFindings.length
    ? uniqueFindings.slice(0, 4).map(item => `<div class="result-finding"><strong>${escapeHtml(item.title)}</strong><br><span>${escapeHtml(item.detail)}</span></div>`).join("")
    : `<div class="result-finding"><strong>Tidak ada indikator kuat</strong><br><span>Namun tetap lakukan pemeriksaan tambahan sebelum membagikan data.</span></div>`;

  const record = { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: currentFileName || "Screenshot", score, label: result.label, date: new Date().toLocaleString("id-ID"), type: currentAnalysisType };
  saveHistory(record);
  openModal(resultModal);
}

function getResultCategory(score) {
  if (score <= 20) return { label: "Risiko Rendah", className: "low", color: "#2cae72", title: "Indikasi risiko masih rendah", summary: "Tidak ditemukan banyak indikator mencurigakan. Tetap periksa alamat dan tujuan website sebelum melanjutkan.", recommendation: "Gunakan layanan resmi melalui bookmark atau alamat yang sudah Anda kenali." };
  if (score <= 40) return { label: "Perlu Diperiksa", className: "notice", color: "#3a86f5", title: "Ada beberapa hal yang perlu diperiksa", summary: "Hasil ini belum menunjukkan bahaya pasti, tetapi terdapat indikator yang memerlukan kehati-hatian.", recommendation: "Konfirmasi identitas pengirim dan buka layanan melalui saluran resmi." };
  if (score <= 60) return { label: "Waspada", className: "warning", color: "#d5a514", title: "Website perlu dicurigai", summary: "Beberapa indikator risiko aktif. Hindari memasukkan data sensitif sampai identitasnya dapat dipastikan.", recommendation: "Jangan memasukkan password, data kartu, atau OTP. Verifikasi melalui kanal resmi." };
  if (score <= 80) return { label: "Risiko Tinggi", className: "high", color: "#f59e0b", title: "Indikasi penipuan cukup kuat", summary: "Terdapat kombinasi indikator yang dapat menandakan phishing atau penipuan transaksi.", recommendation: "Hentikan tindakan, jangan lakukan pembayaran, dan laporkan tautan kepada platform terkait." };
  return { label: "Sangat Berbahaya", className: "danger", color: "#dc4c4c", title: "Risiko sangat tinggi", summary: "Terdapat banyak indikator kritis, termasuk permintaan data sensitif atau tekanan psikologis.", recommendation: "Jangan login atau membayar. Tutup halaman dan laporkan melalui saluran resmi." };
}

const screenshotInput = document.getElementById("screenshotInput");
const analyzeScreenshot = document.getElementById("analyzeScreenshot");
const previewImage = document.getElementById("previewImage");
const uploadPreview = document.getElementById("uploadPreview");
const uploadPlaceholder = document.getElementById("uploadPlaceholder");

screenshotInput.addEventListener("change", () => {
  const file = screenshotInput.files[0];
  if (!file) return;
  processScreenshotFile(file);
});

function processScreenshotFile(file) {
  if (!["image/jpeg","image/png"].includes(file.type)) { showToast("Gunakan file JPG atau PNG."); return; }
  if (file.size > 5 * 1024 * 1024) { showToast("Ukuran gambar maksimal 5 MB."); return; }
  const reader = new FileReader();
  reader.onload = event => {
    previewImage.src = event.target.result;
    uploadPreview.hidden = false;
    uploadPlaceholder.hidden = true;
    analyzeScreenshot.disabled = false;
    currentFileName = file.name;
    runScreenshotOCR(file);
  };
  reader.readAsDataURL(file);
}

async function runScreenshotOCR(file) {
  const status = document.getElementById("ocrStatus");
  const result = document.getElementById("ocrResult");
  const title = document.getElementById("ocrStatusTitle");
  const percent = document.getElementById("ocrStatusPercent");
  const progress = document.getElementById("ocrProgress");
  status.hidden = false;
  result.hidden = true;
  title.textContent = "Memindai teks...";
  percent.textContent = "0%";
  progress.style.width = "0%";
  analyzeScreenshot.disabled = true;

  if (typeof Tesseract === "undefined") {
    status.hidden = false;
    title.textContent = "OCR belum dapat dimuat";
    percent.textContent = "MVP";
    progress.style.width = "100%";
    document.getElementById("detectedText").value = "";
    result.hidden = false;
    analyzeScreenshot.disabled = false;
    showToast("Pembacaan otomatis belum tersedia. Silakan gunakan pemeriksaan konfirmasi.");
    return;
  }

  try {
    const recognition = await Tesseract.recognize(file, "eng+ind", {
      logger: message => {
        if (message.status === "recognizing text") {
          const value = Math.round((message.progress || 0) * 100);
          percent.textContent = `${value}%`;
          progress.style.width = `${value}%`;
        }
      }
    });
    ocrText = (recognition.data.text || "").trim();
    document.getElementById("detectedText").value = ocrText;
    title.textContent = ocrText ? "Teks berhasil dibaca" : "Tidak ada teks terbaca";
    percent.textContent = "Selesai";
    progress.style.width = "100%";
    result.hidden = false;
  } catch (_) {
    title.textContent = "OCR tidak dapat menyelesaikan pembacaan";
    percent.textContent = "Fallback";
    progress.style.width = "100%";
    document.getElementById("detectedText").value = "";
    result.hidden = false;
  } finally {
    analyzeScreenshot.disabled = false;
  }
}

const dropZone = document.getElementById("dropZone");
["dragenter", "dragover"].forEach(eventName => {
  dropZone.addEventListener(eventName, event => {
    event.preventDefault();
    dropZone.classList.add("dragging");
  });
});
["dragleave", "drop"].forEach(eventName => {
  dropZone.addEventListener(eventName, event => {
    event.preventDefault();
    dropZone.classList.remove("dragging");
  });
});
dropZone.addEventListener("drop", event => {
  const file = event.dataTransfer.files[0];
  if (file) processScreenshotFile(file);
});

analyzeScreenshot.addEventListener("click", () => {
  initialUrlScore = 0;
  initialUrlFindings = [];
  currentAnalysisType = "Screenshot";
  answers = {};
  currentQuestion = 0;
  ocrText = document.getElementById("detectedText").value.trim();
  const keywordExtra = /hadiah|menang|otp|pin|cvv|biaya|rekening|bayar|blokir|segera/i.test(`${currentFileName} ${ocrText}`);
  if (keywordExtra) initialUrlFindings.push({ title: "Terdapat kata atau konteks mencurigakan", detail: "Teks pada screenshot mengandung pola yang memerlukan kehati-hatian." });
  renderQuestion();
  openModal(questionModal);
});

function saveHistory(record) {
  const history = JSON.parse(localStorage.getItem("cyberguardianHistory") || "[]");
  history.unshift(record);
  localStorage.setItem("cyberguardianHistory", JSON.stringify(history.slice(0, 20)));
}

function getHistory() {
  return JSON.parse(localStorage.getItem("cyberguardianHistory") || "[]");
}

function renderHistory() {
  const history = getHistory();
  document.getElementById("historyCount").textContent = history.length;
  document.getElementById("historyHigh").textContent = history.filter(item => item.score >= 61).length;
  const list = document.getElementById("historyList");
  if (!history.length) {
    list.innerHTML = `<div class="empty-history">Belum ada pemeriksaan yang tersimpan.</div>`;
    return;
  }
  list.innerHTML = history.map(item => {
    const category = getResultCategory(item.score);
    return `<div class="history-item"><div class="history-score">${item.score}</div><div><strong>${escapeHtml(item.name)}</strong><span>${item.type} · ${escapeHtml(item.date)}</span></div><span class="status-badge ${category.className}">${item.label}</span><button class="history-delete" type="button" data-history-id="${escapeHtml(item.id || "")}" aria-label="Hapus pemeriksaan">×</button></div>`;
  }).join("");
  list.querySelectorAll(".history-delete").forEach(button => {
    button.addEventListener("click", () => {
      const historyId = button.dataset.historyId;
      const remaining = getHistory().filter(item => item.id !== historyId);
      localStorage.setItem("cyberguardianHistory", JSON.stringify(remaining));
      renderHistory();
      showToast("Satu hasil pemeriksaan dihapus.");
    });
  });
}

document.getElementById("historyNavBtn").addEventListener("click", () => { renderHistory(); openModal(historyModal); });
document.getElementById("closeHistory").addEventListener("click", () => closeModal(historyModal));
document.getElementById("clearHistory").addEventListener("click", () => {
  localStorage.removeItem("cyberguardianHistory");
  renderHistory();
  showToast("Riwayat pemeriksaan dihapus.");
});
document.getElementById("deleteResult").addEventListener("click", () => {
  const history = getHistory();
  if (history.length) {
    history.shift();
    localStorage.setItem("cyberguardianHistory", JSON.stringify(history));
  }
  closeModal(resultModal);
  showToast("Hasil pemeriksaan telah dihapus.");
});

const authModal = document.getElementById("authModal");
const authNavBtn = document.getElementById("authNavBtn");

function refreshAuthButton() {
  const session = JSON.parse(localStorage.getItem("cyberguardianSession") || "null");
  authNavBtn.textContent = session ? "Keluar" : "Masuk";
  authNavBtn.classList.toggle("btn-primary", !!session);
  authNavBtn.classList.toggle("btn-outline", !session);
}

authNavBtn.addEventListener("click", () => {
  const session = JSON.parse(localStorage.getItem("cyberguardianSession") || "null");
  if (session) {
    localStorage.removeItem("cyberguardianSession");
    refreshAuthButton();
    showToast("Sesi demo telah keluar.");
    return;
  }
  authMode = "login";
  document.getElementById("authTitle").textContent = "Masuk ke CyberGuardian AI";
  document.getElementById("authSubmit").textContent = "Masuk";
  document.getElementById("authNameLabel").hidden = true;
  document.getElementById("authSwitch").textContent = "Belum punya akun? Daftar";
  openModal(authModal);
});

document.getElementById("closeAuth").addEventListener("click", () => closeModal(authModal));

document.getElementById("authSwitch").addEventListener("click", () => {
  authMode = authMode === "login" ? "register" : "login";
  const registering = authMode === "register";
  document.getElementById("authTitle").textContent = registering ? "Daftar Akun Demo" : "Masuk ke CyberGuardian AI";
  document.getElementById("authSubmit").textContent = registering ? "Daftar" : "Masuk";
  document.getElementById("authNameLabel").hidden = !registering;
  document.getElementById("authPassword").autocomplete = registering ? "new-password" : "current-password";
  document.getElementById("authSwitch").textContent = registering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar";
});

document.getElementById("authForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const name = document.getElementById("authName").value.trim();
  if (!email) return;
  const session = { email, name: name || email.split("@")[0], mode: authMode };
  localStorage.setItem("cyberguardianSession", JSON.stringify(session));
  closeModal(authModal);
  refreshAuthButton();
  showToast(authMode === "register" ? "Akun demo berhasil dibuat." : "Berhasil masuk.");
  document.getElementById("authForm").reset();
});
refreshAuthButton();

document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelectorAll(".modal-backdrop:not([hidden])").forEach(closeModal);
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[character]));
}

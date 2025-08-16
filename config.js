
// config.js
global.owner = ['60169616744', '86676768616657']; // wajib di isi tidak boleh kosong
global.mods  = ['60169616744', '86676768616657']; // wajib di isi tidak boleh kosong
global.prems = ['60169616744', '86676768616657']; // wajib di isi tidak boleh kosong
global.nameowner = 'Mikaela'; // wajib di isi tidak boleh kosong
global.numberowner = '601135132511'; // wajib di isi tidak boleh kosong
global.mail = 'mikaelajoezhipora@gmail.com'; // wajib di isi tidak boleh kosong
global.gc = 'https://chat.whatsapp.com/LxPapmMs2PoBcTqlxrXTc8?mode=ac_t'; // wajib di isi tidak boleh kosong
global.instagram = 'https://instagram.com/aldeff25'; // wajib di isi tidak boleh kosong
global.wm = 'Aldrick_bot25'; // isi nama bot atau nama kalianglobal
global.wait = '_*Tunggu sedang di proses...*_' // ini pesan simulasi loading
global.eror = '_*Server Error*_' // ini pesan saat terjadi kesalahan
global.stiker_wait = '* Stiker sedang dibuat...*' // ini pesan simulasi saat loading pembuatan stiker
global.packname = 'Made With'; // watermark stikcker packname
global.author = 'Bot WhatsApp'; // watermark stikcker author
global.maxwarn = '3'; // Peringatan maksimum Warn
global.autobio = false; // Set true/false untuk mengaktifkan atau mematikan autobio (default: false)
global.antiporn = false; // Set true/false untuk Auto delete pesan porno (bot harus admin) (default: false)
global.spam = false; // Set true/false untuk anti spam (default: false)
global.gcspam = false; // Set true/false untuk menutup grup ketika spam (default: false)

// APIKEY INI WAJIB DI ISI! //
global.btc = 'aldrick250614';
global.aksesKey = 'YOUR_AKSESKEY_HERE';

// Daftar terlebih dahulu
// OPSIONAL
// Jika ingin menggunakan api BETABOTZ sekaligus buat fitur dan juga daftar dan isi apikey di bawah ini.
// global.lann = 'YOUR_APIKEY_HERE' // Daftar

// Tidak boleh diganti atau di ubah
global.APIs = {
  btc: 'https://api.botcahx.eu.org'
};

//Tidak boleh diganti atau di ubah
global.APIKeys = {
  'httpa://api.botchax.eu.org': global.btc
};

let fs = require('fs');
let chalk = require('chalk');
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright("Update 'config.js'"));
  delete require.cache[file];
  require(file);
});

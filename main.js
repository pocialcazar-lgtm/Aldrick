// main.js
const {
  default: makeWASocket,
  DisconnectReason,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
} = require('@adiwajshing/baileys');
const pino = require('pino');
const { Boom } = require('@hapi/boom');
const path = require('pino');
const fs = require('fs');

// TAMBAHKAN DI SINI
// Fungsi untuk memuat plugin
const pluginsDir = path.join(__dirname, 'plugins');
async function loadPlugin(pluginName) {
  try {
    const pluginPath = path.join(pluginsDir, `${pluginName}.js`);
    const plugin = require(pluginPath);

    // Pastikan plugin memiliki fungsi inisialisasi
    if (typeof plugin.initialize === 'function') {
      await plugin.initialize(sock); // 'sock' adalah instance socket Anda
      console.log(`Plugin ${pluginName} berhasil dimuat dan diinisialisasi.`);
    } else {
      console.warn(`Plugin ${pluginName} tidak memiliki fungsi inisialisasi.`);
    }
  } catch (error) {
    console.error(`Gagal memuat plugin ${pluginName}:`, error);
  }
}

process.on('message', async (message) => {
  if (message.type === 'load-plugins') {
    console.log('\x1b[33m%s\x1b[0m', ` Received plugin list from index.js: ${message.plugins}`);
    for (const plugin of message.plugins) {
      await loadPlugin(plugin);
    }
    console.log('\x1b[32m%s\x1b[0m', ` All plugins loaded successfully.`);
  }
});

const { smsg } = require('./lib/simple'); // Import fungsi smsg
const { color, mylog, infolog } = require('./lib/color'); // Import fungsi color

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  const { version, isLatest } = await fetchLatestBaileysVersion();
  console.log(`using WA v${version.join('.')}, isLatest: ${isLatest}`);

  const sock = makeWASocket({
    version,
    logger: pino({ level: 'fatal' }),
    printQRInTerminal: true,
    auth: state,
    msgRetryCounterCache: new Map(),
  });

  sock.ev.on('messages.upsert', async (m) => {
    try {
      const msg = await smsg(sock, m.messages[0]); // Gunakan fungsi smsg
      if (!msg) return; // Jika msg kosong, return

      console.log(
        mylog(
          `${msg.key.fromMe ? 'Me' : 'User'} : ${msg.body}` // Tampilkan pesan di console
        )
      );
    } catch (e) {
      console.error(e);
    }
  });

  sock.ev.process(async (events) => {
    if (events['connection.update']) {
      const update = events['connection.update'];
      const { connection, lastDisconnect } = update;
      if (connection === 'close') {
        let reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
        if (reason === DisconnectReason.badSession) {
          console.log(`Bad Session File, Please Delete Session and Scan Again`);
          sock.logout();
        } else if (reason === DisconnectReason.connectionClosed) {
          console.log('Connection closed, reconnecting...');
          startBot();
        } else if (reason === DisconnectReason.connectionLost) {
          console.log('Connection Lost from Server, reconnecting...');
          startBot();
        } else if (reason === DisconnectReason.loggedOut) {
          console.log(`Device Logged Out, Please Scan Again And Run`);
          sock.logout();
        } else if (reason === DisconnectReason.restartRequired) {
          console.log('Restart Required, Restarting...');
          startBot();
        } else if (reason === DisconnectReason.timedOut) {
          console.log('Connection TimedOut, Reconnecting...');
          startBot();
        } else
          console.log(
            `Unknown DisconnectReason: ${reason || lastDisconnect?.error}`
          );
      }
      console.log('Connection Update:', update);
    }

    if (events['creds.update']) {
      await saveCreds();
    }
  });

  return sock;
}

startBot();

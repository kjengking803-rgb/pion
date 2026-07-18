// ╔══════════════════════════════════════════════════════════════════╗
// ║  firebase_web_amane.js — SATU FILE UNTUK SEMUA CONFIG          ║
// ║  Edit file INI saja — kynasXmarket.html & admin.html           ║
// ║  langsung terhubung ke Firebase & Pakasir yang sama            ║
// ║                                                                  ║
// ║  ⚠️  JANGAN bagikan file ini ke orang lain!                    ║
// ╚══════════════════════════════════════════════════════════════════╝

// ─────────────────────────────────────────────────────────────────
// CARA SETUP:
// 1. Buka https://console.firebase.google.com
// 2. Pilih project → Project Settings → Your Apps → Web App
// 3. Copy nilai apiKey, messagingSenderId, appId → paste di bawah
// 4. Untuk Pakasir: daftar di pakasir.com → copy API key
// ─────────────────────────────────────────────────────────────────

// ══════════════════════════════════════════
//  FIREBASE CONFIG — ISI DI SINI
// ══════════════════════════════════════════
const FIREBASE_CONFIG = {
  apiKey:            "GANTI_API_KEY",
  authDomain:        "vanzzx-market.firebaseapp.com",
  databaseURL:       "https://vanzzx-market-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:         "vanzzx-market",
  storageBucket:     "vanzzx-market.firebasestorage.app",
  messagingSenderId: "GANTI_MESSAGING_SENDER_ID",
  appId:             "GANTI_APP_ID"
};

// ══════════════════════════════════════════
//  PAKASIR PAYMENT GATEWAY — ISI DI SINI
//  Daftar & ambil API key di: pakasir.com
// ══════════════════════════════════════════
const PAKASIR_CONFIG = {
  apiKey:  "GANTI_PAKASIR_API_KEY",
  baseUrl: "https://api.pakasir.com"
};

// ══════════════════════════════════════════
//  ADMIN CONFIG
// ══════════════════════════════════════════
const FIREBASE_URL   = FIREBASE_CONFIG.databaseURL;
const FIREBASE_TOKEN = '';
const DEFAULT_PASS   = '085257';

// ─────────────────────────────────────────────────────────────────
// JANGAN EDIT DI BAWAH INI
// ─────────────────────────────────────────────────────────────────

// Inisialisasi Firebase (satu kali, dipakai kedua HTML)
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}

// Inject Pakasir config ke storeConfig saat ready
// (akan dibaca oleh buatQRIS di kynasXmarket.html)
window._pakasirApiKey  = PAKASIR_CONFIG.apiKey;
window._pakasirBaseUrl = PAKASIR_CONFIG.baseUrl;

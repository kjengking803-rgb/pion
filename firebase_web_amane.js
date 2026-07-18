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
  apiKey:            "AIzaSyD8htvN1ki7m4qzXG41GHcfzoovmEt7kyM",
  authDomain:        "amane-store-ea7ea.firebaseapp.com",
  databaseURL:       "https://amane-store-ea7ea-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:         "amane-store-ea7ea",
  storageBucket:     "amane-store-ea7ea.firebasestorage.app",
  messagingSenderId: "267392548754",
  appId:             "1:267392548754:web:2ef42fa1f3f14488730b4b",
  measurementId: "G-4ZYB4LNQLF"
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
const DEFAULT_PASS   = '101010';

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

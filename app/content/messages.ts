export const messages = {
  contact: {
    title: "Mari terhubung.",
    name: "Nama",
    email: "Email",
    message: "Pesan",
    send: "Kirim Pesan",
    sending: "Mengirim pesan…",
    success:
      "Pesan berhasil diterima layanan. Terima kasih sudah menghubungi saya.",
    unavailable: "Layanan kontak belum tersedia. Silakan kembali lagi nanti.",
    invalid: "Periksa kembali isian yang ditandai.",
    uncertain:
      "Status pengiriman belum dapat dikonfirmasi. Isianmu tetap tersimpan di formulir ini. Jika mencoba lagi, pesan mungkin terkirim dua kali.",
    rejected:
      "Pesan belum dapat diproses. Periksa kembali isian sebelum mencoba lagi.",
    rateLimited:
      "Terlalu banyak permintaan. Tunggu beberapa saat sebelum mencoba lagi.",
    privacy:
      "Nama, email, dan pesan diteruskan ke Formspree agar komunikasi dapat ditanggapi. Hindari menyertakan informasi rahasia.",
    limits: {
      name: "Nama harus berisi 2–100 karakter.",
      email: "Masukkan alamat email yang valid, maksimal 254 karakter.",
      message: "Pesan harus berisi 10–3000 karakter.",
    },
  },
} as const;

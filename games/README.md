# Twidy Games

Folder game untuk halaman **Games** di TwidyTools.

## Struktur folder

Setiap game disimpan di dalam folder kategori masing-masing:

```text
games/
  catalog.json
  fps/
    nama-game/
      index.html
      assets/
  arcade/
    nama-game/
      index.html
  puzzle/
  racing/
  adventure/
  sports/
  strategy/
  casual/
```

## Menambahkan game

1. Upload seluruh project game ke folder kategori yang sesuai.
2. Pastikan file entry game bernama `index.html`.
3. Tambahkan satu objek game ke array `games` di `catalog.json`.

Contoh:

```json
{
  "id": "space-shooter",
  "title": "Space Shooter",
  "category": "arcade",
  "description": "Hindari asteroid dan kalahkan musuh.",
  "icon": "🚀",
  "path": "/games/arcade/space-shooter/index.html",
  "popular": true
}
```

- `id` harus unik.
- `category` harus sama dengan ID kategori yang tersedia.
- `path` harus diawali `/games/` dan mengarah ke file HTML utama.
- `popular: true` akan menampilkan game pada bagian Popular Games (maksimal 8 game).
- `icon` bisa emoji. Opsional `cover` dapat diisi path gambar cover.
- Game HTML mandiri dapat langsung dimainkan. Untuk asset, gunakan path relatif dari file game.

Katalog dibaca langsung oleh halaman Games. Tidak perlu mengubah kode utama TwidyTools saat menambahkan game.

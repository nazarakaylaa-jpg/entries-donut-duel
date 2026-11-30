// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Donat 1 kg Tepung Protein Tinggi

Bahan: 1 kg tepung protein tinggi, 11 g ragi instan, 100 g gula, 2 butir telur, 450 ml susu 35°C, 80 g mentega, 15 g garam, 1 sdt vanila.

1. Campur tepung, ragi, gula, garam, lalu susu dan telur; uleni 8 menit sampai kalis.
2. Masukkan mentega bertahap, uleni 10 menit sampai elastis (windowpane test). Istirahat 10 menit, gluten rileks.
3. Proofing 1: bulatkan, tutup, 60 menit di 28°C sampai 2x lipat.
4. Kempiskan, gilas 1,5 cm, cetak. Proofing 2: 30 menit sampai ringan.
5. Goreng 170-175°C, 60-75 detik/sisi sampai keemasan. Tiriskan di rak.

Topping: (1) Glaze gula: 200 g gula halus + 3 sdm susu, celup hangat-hangat. (2) Coklat: 200 g coklat leleh + 1 sdm minyak + meses.

Tips: (1) Pakai termometer: <170°C donat berminyak, >175°C gosong di luar mentah di dalam. (2) Jangan over-proof: tekan pelan, kembali perlahan berarti siap; kalau kempis, goreng langsung. (3) Tiriskan di rak, bukan tisu, agar uap keluar dan donat renyah.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} characters)`);

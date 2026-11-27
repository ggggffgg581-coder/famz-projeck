export type SetType = 'street' | 'terrace' | 'cafe' | 'out' | 'car';

export interface TalentPoint {
  name: string;
  x: number;
  y: number;
  color: string;
}

export interface CameraSetup {
  x: number;
  y: number;
  tx: number;
  ty: number;
}

export interface ShotItem {
  setupRef: number | string;
  shotSize: string;
  description: string;
  sbRef: string;
}

export interface SceneItem {
  day: 1 | 2 | 3;
  number: string;
  ie: 'INT' | 'EXT';
  dn: 'DAY' | 'NIGHT';
  location: string;
  characters: string;
  note?: string;
  sbNote: string;
  set: SetType;
  talents: TalentPoint[];
  cameras: CameraSetup[];
  shots: ShotItem[];
}

export interface CrewNote {
  lighting: string;
  sound: string;
}

export const PRODUCTION_INFO = {
  title: 'EKSPEKTASI',
  genre: 'Drama romantis',
  duration: '± 15 menit',
  crew: [
    { role: 'Produser', name: 'Fajar Sejahtera' },
    { role: 'Sutradara', name: 'Desi Marlena' },
    { role: 'Astradara', name: 'Lovia Aulia Agustin' },
    { role: 'DOP', name: 'Made Andi Saputra' },
  ],
  publicShareUrl: 'https://ais-pre-abbtgqoquskdp32n7zo4r6-1020163859768.asia-east1.run.app',
};

export const DAYS: Record<1 | 2 | 3, string> = {
  1: 'SHOOT DAY 1 · Jum’at, 18/12/2026',
  2: 'SHOOT DAY 2 · Sabtu, 19/12/2026',
  3: 'SHOOT DAY 3 · Minggu, 20/12/2026',
};

export const DAY_TABS: Array<{ id: 0 | 1 | 2 | 3; label: string }> = [
  { id: 0, label: 'Semua' },
  { id: 1, label: 'Day 1 · 18/12' },
  { id: 2, label: 'Day 2 · 19/12' },
  { id: 3, label: 'Day 3 · 20/12' },
];

export const CREW_NOTES: Record<SetType, CrewNote> = {
  street: {
    lighting: 'Lampu jalan sebagai practical + 1 LED panel 3200K sebagai key tipis.',
    sound: 'Ambience Malioboro, wild track delman & klakson kereta; boom opsional.',
  },
  terrace: {
    lighting: 'Key softbox 45° dengan diffuser (siang), reflektor sebagai fill.',
    sound: 'Boom di atas pasangan, windshield bulu untuk angin.',
  },
  cafe: {
    lighting: 'Lampu gantung hangat sebagai practical, key softbox 3200K, fill redup.',
    sound: 'Boom di atas meja, hindari suara mesin kafe saat take dialog.',
  },
  out: {
    lighting: 'Cahaya jendela kafe sebagai backlight, key LED hangat dari samping.',
    sound: 'Boom + windshield (angin & jalan), ambience direkam terpisah.',
  },
  car: {
    lighting: 'LED tipis dari luar lewat kaca, bounce card di dashboard.',
    sound: 'Lavalier di Naya dan Reza (boom tidak muat di kabin).',
  },
};

const FIGURAN_COLOR = '#64748b';
const NIKO_COLOR = '#c2410c';
const NAYA_COLOR = '#2563eb';
const RANIA_REZA_COLOR = '#16a34a';
const PROP_COLOR = '#78716c';

export const SCENES: SceneItem[] = [
  {
    day: 1,
    number: '1',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Malioboro & Stasiun Tugu',
    characters: 'Figuran',
    set: 'street',
    sbNote:
      'Scene 1 (LS establishing, arah gerak kiri ke kanan; Tugu & kereta di latar). Ditambah shot tracking pasangan & tilt lampu agar sesuai jadwal.',
    talents: [
      { name: 'Pasangan', x: 90, y: 105, color: NIKO_COLOR },
      { name: 'Figuran', x: 140, y: 125, color: FIGURAN_COLOR },
      { name: 'Figuran', x: 60, y: 95, color: FIGURAN_COLOR },
      { name: 'Delman', x: 210, y: 118, color: PROP_COLOR },
    ],
    cameras: [
      { x: 20, y: 175, tx: 150, ty: 100 },
      { x: 40, y: 150, tx: 150, ty: 105 },
      { x: 160, y: 185, tx: 150, ty: 62 },
      { x: 300, y: 150, tx: 275, ty: 40 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'LS (establishing)',
        description:
          'Lampu jalan kuning hangat, pejalan kaki di trotoar Malioboro; delman melintas perlahan kiri ke kanan; Tugu di latar. Audio: derap kuda, ambience kota.',
        sbRef: 'SB 1',
      },
      {
        setupRef: 2,
        shotSize: 'MS (tracking)',
        description:
          'Pasangan berjalan santai bergandengan tangan, kamera mundur mengikuti.',
        sbRef: 'SB 1',
      },
      {
        setupRef: 3,
        shotSize: 'CU (tilt up)',
        description: 'Lampu jalan ke langit, bokeh kuning.',
        sbRef: '',
      },
      {
        setupRef: 4,
        shotSize: 'WS',
        description:
          'Kereta meninggalkan Stasiun Tugu, klakson panjang (audio terpisah).',
        sbRef: 'SB 1',
      },
    ],
  },
  {
    day: 1,
    number: '5A',
    ie: 'INT',
    dn: 'DAY',
    location: 'Teras rumah Naya',
    characters: 'Niko & Naya (muda)',
    note: 'Flashback, tampilan awal 20-an. Jadwal menulis INT, cek posisi teras saat recce.',
    sbNote: 'Tidak ada di storyboard; mengikuti jadwal.',
    set: 'terrace',
    talents: [
      { name: 'Niko', x: 130, y: 105, color: NIKO_COLOR },
      { name: 'Naya', x: 190, y: 105, color: NAYA_COLOR },
    ],
    cameras: [
      { x: 160, y: 185, tx: 160, ty: 110 },
      { x: 160, y: 150, tx: 160, ty: 110 },
      { x: 250, y: 140, tx: 135, ty: 105 },
      { x: 70, y: 140, tx: 185, ty: 105 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'WS',
        description: 'Dua-shot di bangku, duduk berdua.',
        sbRef: '',
      },
      {
        setupRef: 2,
        shotSize: 'ECU',
        description: 'Insert: Niko menggenggam kedua tangan Naya.',
        sbRef: '',
      },
      {
        setupRef: 3,
        shotSize: 'OTS',
        description: 'Over Naya ke Niko, berjanji melewati badai bersama.',
        sbRef: '',
      },
      {
        setupRef: 4,
        shotSize: 'OTS',
        description: 'Over Niko ke reaksi Naya.',
        sbRef: '',
      },
    ],
  },
  {
    day: 2,
    number: '3',
    ie: 'INT',
    dn: 'NIGHT',
    location: 'Kafe (dalam)',
    characters: 'Naya, Rania & Figuran',
    sbNote:
      'Scene 3 seq 1-8, dipakai penuh. Detail tambahan: vas mawar merah di meja, pesan “Kamu udah sampai?”, makanan belum disentuh.',
    set: 'cafe',
    talents: [
      { name: 'Rania', x: 60, y: 125, color: RANIA_REZA_COLOR },
      { name: 'Naya', x: 45, y: 170, color: NAYA_COLOR },
      { name: 'Figuran', x: 110, y: 70, color: FIGURAN_COLOR },
    ],
    cameras: [
      { x: 100, y: 185, tx: 58, ty: 128 },
      { x: 120, y: 165, tx: 200, ty: 105 },
      { x: 150, y: 135, tx: 215, ty: 100 },
      { x: 262, y: 135, tx: 215, ty: 100 },
      { x: 170, y: 55, tx: 215, ty: 102 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'MS',
        description:
          'Rania menyambut Naya di meja reservasi; menanyakan reservasi atas nama Niko.',
        sbRef: 'SB 3.1',
      },
      {
        setupRef: 2,
        shotSize: 'Tracking',
        description: 'Rania mengantar Naya ke meja; suara langkah.',
        sbRef: 'SB 3.2',
      },
      {
        setupRef: 3,
        shotSize: 'MS',
        description: 'Naya duduk; vas kaca berisi mawar merah di meja.',
        sbRef: 'SB 3.3',
      },
      {
        setupRef: 4,
        shotSize: 'CU',
        description:
          '19.17: Naya mengecek ponsel, mengirim pesan ke Niko “Kamu udah sampai?”.',
        sbRef: 'SB 3.4',
      },
      {
        setupRef: 4,
        shotSize: 'MCU',
        description:
          'Naya menerima telepon Mama soal jemputan besok (Mama suara saja).',
        sbRef: 'SB 3.5',
      },
      {
        setupRef: 3,
        shotSize: 'MS',
        description: 'Naya mengakhiri telepon, memasukkan ponsel ke tas.',
        sbRef: 'SB 3.6',
      },
      {
        setupRef: 5,
        shotSize: 'MS',
        description: 'Rania mengantar dua latte dan carbonara.',
        sbRef: 'SB 3.7',
      },
      {
        setupRef: 3,
        shotSize: 'MS',
        description:
          'Naya berterima kasih, memandang jendela; pesanan belum disentuh, kopi dibiarkan dingin.',
        sbRef: 'SB 3.8',
      },
    ],
  },
  {
    day: 2,
    number: '4A',
    ie: 'INT',
    dn: 'NIGHT',
    location: 'Kafe (dalam)',
    characters: 'Naya, Niko, Rania',
    note: 'Pukul 20.55, kafe nyaris kosong.',
    sbNote: 'Scene 4 seq 1-6 (storyboard menyatukan 4A-4C).',
    set: 'cafe',
    talents: [
      { name: 'Niko (masuk)', x: 60, y: 160, color: NIKO_COLOR },
      { name: 'Rania', x: 90, y: 140, color: RANIA_REZA_COLOR },
      { name: 'Naya', x: 215, y: 100, color: NAYA_COLOR },
      { name: 'Niko', x: 185, y: 100, color: NIKO_COLOR },
    ],
    cameras: [
      { x: 190, y: 70, tx: 262, ty: 25 },
      { x: 150, y: 185, tx: 60, ty: 162 },
      { x: 140, y: 110, tx: 78, ty: 148 },
      { x: 150, y: 150, tx: 205, ty: 100 },
      { x: 270, y: 100, tx: 215, ty: 100 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'CU (insert)',
        description: 'Jam 20.55 (tick-tock); Naya mengaduk latte yang sudah dingin.',
        sbRef: 'SB 4.1',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description: 'Niko masuk tergesa, lelah, luka kecil di buku jari.',
        sbRef: 'SB 4.2',
      },
      {
        setupRef: 3,
        shotSize: 'MS',
        description: 'Niko memberi kode ke Rania, lalu menghampiri Naya.',
        sbRef: 'SB 4.3',
      },
      {
        setupRef: 4,
        shotSize: 'Two Shot',
        description: 'Niko minta maaf karena terlambat.',
        sbRef: 'SB 4.4',
      },
      {
        setupRef: 5,
        shotSize: 'CU',
        description: 'Naya menegur Niko, sudah menunggu lama, kesal.',
        sbRef: 'SB 4.5',
      },
      {
        setupRef: 4,
        shotSize: 'Insert',
        description:
          'Niko menyentuh cangkir latte yang dingin; lampu kafe padam tiba-tiba.',
        sbRef: 'SB 4.6',
      },
    ],
  },
  {
    day: 2,
    number: '4B',
    ie: 'INT',
    dn: 'NIGHT',
    location: 'Kafe (dalam)',
    characters: 'Naya & Niko',
    note: 'Rania membawa kue dan buket, tidak tercantum di kolom karakter jadwal.',
    sbNote:
      'Scene 4 seq 7-12. Jadwal: buket mawar merah; ditambah shot meniup lilin bersama.',
    set: 'cafe',
    talents: [
      { name: 'Niko', x: 185, y: 100, color: NIKO_COLOR },
      { name: 'Naya', x: 245, y: 100, color: NAYA_COLOR },
      { name: 'Rania', x: 250, y: 45, color: RANIA_REZA_COLOR },
    ],
    cameras: [
      { x: 30, y: 115, tx: 215, ty: 100 },
      { x: 215, y: 165, tx: 215, ty: 100 },
      { x: 290, y: 150, tx: 245, ty: 100 },
      { x: 150, y: 135, tx: 215, ty: 100 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'WS (fade in)',
        description:
          'Lampu padam; Rania membawa kue coklat berlilin 5 dan buket mawar merah, lilin menyala.',
        sbRef: 'SB 4.7',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description: 'Niko menyerahkan buket: “Happy Anniversary”.',
        sbRef: 'SB 4.8',
      },
      {
        setupRef: 3,
        shotSize: 'CU',
        description: 'Naya melihat lilin kecil, tersenyum ke Niko.',
        sbRef: 'SB 4.9',
      },
      {
        setupRef: 2,
        shotSize: 'Two Shot',
        description:
          'Naya memuji Niko (ingat bunga kesukaannya); mereka meniup lilin bersama.',
        sbRef: 'SB 4.10',
      },
      {
        setupRef: 4,
        shotSize: 'MS',
        description: 'Menikmati makanan, tertawa kecil, saling berpandangan.',
        sbRef: 'SB 4.11',
      },
      {
        setupRef: 4,
        shotSize: 'Two Shot',
        description: 'Niko memotong kue dan menyuapkannya ke Naya.',
        sbRef: 'SB 4.12',
      },
    ],
  },
  {
    day: 2,
    number: '4C',
    ie: 'INT',
    dn: 'NIGHT',
    location: 'Kafe (dalam)',
    characters: 'Naya & Niko',
    sbNote:
      'Scene 4 seq 13-24, dipakai penuh (DP rumah, kotak beludru, Niko mengejar membawa kalung).',
    set: 'cafe',
    talents: [
      { name: 'Niko', x: 185, y: 100, color: NIKO_COLOR },
      { name: 'Naya', x: 245, y: 100, color: NAYA_COLOR },
    ],
    cameras: [
      { x: 275, y: 130, tx: 245, ty: 100 },
      { x: 140, y: 120, tx: 185, ty: 100 },
      { x: 215, y: 165, tx: 215, ty: 100 },
      { x: 215, y: 125, tx: 215, ty: 100 },
      { x: 250, y: 60, tx: 60, ty: 170 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'MCU',
        description: 'Naya: hubungan mereka sudah berjalan lima tahun.',
        sbRef: 'SB 4.13',
      },
      {
        setupRef: 2,
        shotSize: 'MCU',
        description:
          'Niko menjelaskan kesibukan proyek baru dan rencana bonus untuk DP rumah.',
        sbRef: 'SB 4.14',
      },
      {
        setupRef: 1,
        shotSize: 'CU',
        description: 'Naya terkejut mendengar perkataan Niko.',
        sbRef: 'SB 4.15',
      },
      {
        setupRef: 3,
        shotSize: 'Two Shot',
        description:
          'Naya bertanya apakah Niko tidak kelelahan bekerja terlalu keras.',
        sbRef: 'SB 4.16',
      },
      {
        setupRef: 2,
        shotSize: 'MCU',
        description: 'Niko ingin membuktikan diri kepada keluarga Naya.',
        sbRef: 'SB 4.17',
      },
      {
        setupRef: 4,
        shotSize: 'Insert',
        description: 'Naya menunduk, melepas genggaman, meremas ujung dress.',
        sbRef: 'SB 4.18',
      },
      {
        setupRef: 1,
        shotSize: 'CU',
        description: 'Naya: keluarganya tak akan merestui.',
        sbRef: 'SB 4.19',
      },
      {
        setupRef: 2,
        shotSize: 'MCU',
        description: 'Niko tersulut emosi, mempertanyakan penolakan itu.',
        sbRef: 'SB 4.20',
      },
      {
        setupRef: 1,
        shotSize: 'CU',
        description: 'Naya: tidak ingin memaksakan hubungan.',
        sbRef: 'SB 4.21',
      },
      {
        setupRef: 4,
        shotSize: 'Insert',
        description:
          'Niko mengeluarkan kotak beludru merah berisi kalung; tangan kasar Niko.',
        sbRef: 'SB 4.22',
      },
      {
        setupRef: 4,
        shotSize: 'Insert',
        description:
          'Naya menutup kotak dan mengembalikannya; cangkir latte dingin.',
        sbRef: 'SB 4.23',
      },
      {
        setupRef: 5,
        shotSize: 'WS (fade out)',
        description:
          'Naya berdiri, berlari keluar; Niko mengejar membawa kotak kalung.',
        sbRef: 'SB 4.24',
      },
    ],
  },
  {
    day: 3,
    number: '2',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Kafe (depan)',
    characters: 'Figuran',
    sbNote:
      'Scene 2: MWS slow push in, papan “KAFE”, lampu gantung, pengunjung ngobrol; audio musik akustik lembut.',
    set: 'out',
    talents: [{ name: 'Figuran', x: 200, y: 70, color: FIGURAN_COLOR }],
    cameras: [
      { x: 160, y: 185, tx: 95, ty: 30 },
      { x: 110, y: 120, tx: 95, ty: 30 },
    ],
    shots: [
      {
        setupRef: '1→2',
        shotSize: 'MWS (slow push in)',
        description:
          'Establishing: lampu gantung kuning memancar dari balik jendela kaca; pengunjung duduk santai berbincang dan menikmati kopi.',
        sbRef: 'SB 2',
      },
    ],
  },
  {
    day: 3,
    number: '5',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Kafe (depan)',
    characters: 'Naya, Niko & Reza',
    sbNote:
      'Tidak ada di storyboard (Reza); mengikuti jadwal. Kontinuitas dari SB 4.24.',
    set: 'out',
    talents: [
      { name: 'Naya', x: 110, y: 65, color: NAYA_COLOR },
      { name: 'SUV', x: 220, y: 130, color: PROP_COLOR },
      { name: 'Reza', x: 210, y: 115, color: RANIA_REZA_COLOR },
      { name: 'Niko', x: 70, y: 65, color: NIKO_COLOR },
    ],
    cameras: [
      { x: 140, y: 185, tx: 110, ty: 70 },
      { x: 170, y: 140, tx: 215, ty: 120 },
      { x: 20, y: 90, tx: 70, ty: 65 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'WS',
        description:
          'Naya berlari keluar menyeka air mata, Niko menyusul membawa kotak kalung; SUV berhenti di depan Naya.',
        sbRef: 'SB 4.24',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description: 'Reza (27) menurunkan kaca dan menyapa.',
        sbRef: '',
      },
      {
        setupRef: 3,
        shotSize: 'CU',
        description: 'Niko terhenti, lemas mendengar kata “pamitan”.',
        sbRef: '',
      },
    ],
  },
  {
    day: 3,
    number: '5B',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Kafe (depan)',
    characters: 'Naya & Niko',
    sbNote:
      'Scene 5B + 6 storyboard (eksterior). Di jadwal scene 6 adalah kabin SUV, jadi bagian Niko memohon dan Naya masuk mobil digabung di sini.',
    set: 'out',
    talents: [
      { name: 'Naya', x: 140, y: 65, color: NAYA_COLOR },
      { name: 'Niko', x: 120, y: 65, color: NIKO_COLOR },
      { name: 'SUV', x: 225, y: 130, color: PROP_COLOR },
    ],
    cameras: [
      { x: 130, y: 150, tx: 130, ty: 68 },
      { x: 70, y: 110, tx: 130, ty: 65 },
      { x: 210, y: 100, tx: 130, ty: 65 },
      { x: 100, y: 55, tx: 215, ty: 118 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'CU (Niko)',
        description:
          'Niko tersentak, tersadar dari lamunan; Naya memanggil lirih: “Niko... sadar, Nik...”.',
        sbRef: 'SB 5B',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description:
          'Naya memeluk Niko erat, minta maaf, berterima kasih untuk lima tahun; Niko memohon: “Naya, jangan ninggalin aku...”.',
        sbRef: 'SB 6.1',
      },
      {
        setupRef: 3,
        shotSize: 'MCU (Naya)',
        description:
          'Naya memutus pembicaraan: “Maaf, aku nggak bisa.”, melepas pelukan.',
        sbRef: 'SB 6.2',
      },
      {
        setupRef: 4,
        shotSize: 'WS',
        description:
          'Naya membuka pintu SUV hitam dan masuk; Niko membelakangi kamera.',
        sbRef: 'SB 6.3',
      },
    ],
  },
  {
    day: 3,
    number: '6',
    ie: 'INT',
    dn: 'NIGHT',
    location: 'Mobil Reza (di depan kafe)',
    characters: 'Naya & Reza',
    sbNote: 'Tidak ada di storyboard; mengikuti jadwal.',
    set: 'car',
    talents: [
      { name: 'Naya', x: 210, y: 75, color: NAYA_COLOR },
      { name: 'Reza', x: 110, y: 75, color: RANIA_REZA_COLOR },
    ],
    cameras: [
      { x: 160, y: 125, tx: 210, ty: 75 },
      { x: 160, y: 125, tx: 110, ty: 75 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'CU',
        description:
          'Kabin senyap setelah kaca naik; Naya menangis menutup wajah.',
        sbRef: '',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description:
          'Reza mengusap kepala Naya, mengingatkan fitting baju pengantin besok.',
        sbRef: '',
      },
    ],
  },
  {
    day: 3,
    number: '7',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Kafe (depan)',
    characters: 'Niko',
    sbNote: 'Scene 7 seq 1-3, dipakai penuh. Kotak kalung beludru masih dipegang Niko.',
    set: 'out',
    talents: [
      { name: 'Niko', x: 130, y: 68, color: NIKO_COLOR },
      { name: 'SUV', x: 280, y: 130, color: PROP_COLOR },
    ],
    cameras: [
      { x: 60, y: 110, tx: 270, ty: 125 },
      { x: 60, y: 150, tx: 130, ty: 70 },
      { x: 170, y: 110, tx: 130, ty: 68 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'LS (follow)',
        description:
          'SUV hitam meninggalkan Niko di tepi jalan; mesin menjauh, suasana malam.',
        sbRef: 'SB 7.1',
      },
      {
        setupRef: 2,
        shotSize: 'MS',
        description: 'Niko terduduk lemas di trotoar setelah SUV pergi.',
        sbRef: 'SB 7.2',
      },
      {
        setupRef: 3,
        shotSize: 'CU (fade out)',
        description:
          'Niko menangis sambil menggenggam kotak kalung beludru merah.',
        sbRef: 'SB 7.3',
      },
    ],
  },
  {
    day: 3,
    number: '7A',
    ie: 'EXT',
    dn: 'NIGHT',
    location: 'Kafe (depan)',
    characters: 'Niko & Rania',
    sbNote: 'Scene 7A seq 1-3, dipakai penuh.',
    set: 'out',
    talents: [
      { name: 'Niko', x: 130, y: 68, color: NIKO_COLOR },
      { name: 'Rania', x: 90, y: 60, color: RANIA_REZA_COLOR },
    ],
    cameras: [
      { x: 180, y: 100, tx: 110, ty: 64 },
      { x: 165, y: 115, tx: 125, ty: 68 },
      { x: 150, y: 100, tx: 120, ty: 72 },
    ],
    shots: [
      {
        setupRef: 1,
        shotSize: 'MS',
        description: 'Rania datang membawa kopi hangat; langkah kaki, suasana malam.',
        sbRef: 'SB 7A.1',
      },
      {
        setupRef: 2,
        shotSize: 'CU',
        description:
          'Rania memberikan kopi kepada Niko; suara gelas diletakkan.',
        sbRef: 'SB 7A.2',
      },
      {
        setupRef: 3,
        shotSize: 'CU (fade out)',
        description:
          'Gelas kopi bertulisan “Keep Warm-Rania”; langkah Rania menjauh.',
        sbRef: 'SB 7A.3',
      },
    ],
  },
];

export function parseSetupNumbers(setupRef: number | string): number[] {
  const matches = String(setupRef).match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

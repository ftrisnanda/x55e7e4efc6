// Story timeline: narration (Indonesian, Kokoro af_bella 0.9, lang 'id'), bubbles, chapters (seconds)
// VO durations (voices/dur.json): v01 4.16, v02 3.986, v03 4.331, v04 3.864, v05 4.31,
// n1 0.706, n2 0.579, n3 0.591, n4 0.661, n5 0.603, n6 0.613, v07 3.809, v08 3.295, v09 1.745
export const DUR = 60.0;

export const VO = [
  ['v01', 0.6, 'Di tepi sungai yang lebar, hiduplah seekor kancil yang cerdik.'],
  ['v02', 9.0, 'Suatu pagi, Kancil melihat timun segar di seberang sungai.'],
  ['v03', 14.0, 'Tapi sungainya dalam, dan di dalamnya tinggal buaya-buaya besar.'],
  ['v04', 19.0, 'Lalu Kancil mendapat akal, dan memanggil para buaya.'],
  ['v05', 28.0, 'Berbarislah! Aku akan menghitung kalian untuk Raja Hutan.'],
  ['n1', 33.0, 'Satu!'],
  ['n2', 35.2, 'Dua!'],
  ['n3', 37.4, 'Tiga!'],
  ['n4', 39.6, 'Empat!'],
  ['n5', 41.8, 'Lima!'],
  ['n6', 44.0, 'Enam!'],
  ['v07', 46.5, 'Sampai di seberang, Kancil menggigit timunnya. Krek!'],
  ['v08', 51.0, 'Para buaya baru sadar: mereka sudah ditipu!'],
  ['v09', 56.2, 'Akal mengalahkan kekuatan.'],
];

// Character bubbles: [who, start, end, Indonesian text]
export const BUB = [
  ['kancil', 20.6, 23.4, 'Hai, Buaya! Kemarilah!'],
  ['kancil', 51.2, 54.2, 'Terima kasih, Buaya!'],
];

export const CHAPTERS = [
  [8.6, 12.2, 'Bab 1', 'Tepi Sungai'],
  [27.2, 30.6, 'Bab 2', 'Jembatan Buaya'],
];

// Counting hops: [number time, hop start, hop end, from x, to x]
export const HOPS = [
  [33.0, 33.0, 34.1, -0.150, -0.100],
  [35.2, 35.2, 36.3, -0.100, -0.060],
  [37.4, 37.4, 38.5, -0.060, -0.020],
  [39.6, 39.6, 40.7, -0.020, 0.020],
  [41.8, 41.8, 42.9, 0.020, 0.060],
  [44.0, 44.0, 45.1, 0.060, 0.100],
];
export const FINAL_HOP = [45.2, 46.2, 0.100, 0.150];   // croc 6 -> far bank
export const CROC_X = [-0.100, -0.060, -0.020, 0.020, 0.060, 0.100];

export const CREDITS = [
  'Suara: Kokoro TTS (af_bella) · Musik & efek: Pixabay',
  'Cerita rakyat "Kancil dan Buaya" · Buku pop-up: gaya Paper Pop-up Book',
];

// Book mechanism timings
export const OPEN = [5.0, 7.6];                                  // cover opens
export const TURNS = [[24.0, 26.8]];                             // one page turn
export const CLOSE = [55.5, 58.2];                               // book closes

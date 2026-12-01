// Photos live in src/assets/gallery/. Add an entry per file (name must match exactly);
// entries whose file is missing are skipped. The first photo of each tab fills the large tile.
// `stage`: 'lab' (piece on the bench, default) or 'mouth' (installed in the patient).
// Tabs only appear once both stages have at least one photo.
const FILES = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

export const GALLERY_HEADING = {
  title: 'Casos',
};

const GALLERY_ITEMS = [
  { file: 'case-1.jpg', alt: 'Corona de Zirconio', caption: 'Corona de Zirconio', piece: 'Pieza 15' },
  { file: 'case-2.jpg', alt: 'Placa miorrelajante', caption: 'Placa miorrelajante' },
  {
    file: 'case-3.jpg',
    alt: 'Incrustación de Zirconio',
    caption: 'Incrustación de Zirconio',
    piece: 'Pieza 37',
  },
  {
    file: 'case-4.jpg',
    alt: 'Coronas provisorias en PMMA',
    caption: 'Coronas provisorias en PMMA',
  },
  {
    file: 'case-5.jpg',
    alt: 'Corona de Zirconio',
    caption: 'Corona de Zirconio',
    piece: 'Pieza 25',
  },
  {
    file: 'case-6.jpg',
    alt: 'Arañita provisoria',
    caption: 'Arañita provisoria',
    piece: 'Pieza 21',
  },
  {
    file: 'case-7.jpg',
    alt: 'Arañita provisoria',
    caption: 'Arañita provisoria',
    piece: 'Pieza 21',
  },
];

export const GALLERY_TABS = [
  { id: 'lab', label: 'En laboratorio' },
  { id: 'mouth', label: 'En boca' },
];

// Initial photos shown per tab, and how many more each "ver más" click reveals.
// Multiples of 3 keep the desktop grid closed.
export const GALLERY_PAGE = { initial: 6, step: 3 };

export const GALLERY_MORE_LABEL = 'Ver más casos';

export const GALLERY_PHOTOS = GALLERY_ITEMS.map((item) => ({
  stage: 'lab',
  ...item,
  src: FILES[`../assets/gallery/${item.file}`],
})).filter((item) => item.src);

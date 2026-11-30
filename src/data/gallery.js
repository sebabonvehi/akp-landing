// Photos live in src/assets/gallery/. Add an entry per file (name must match exactly);
// entries whose file is missing are skipped. The first photo fills the large bento tile.
const FILES = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

export const GALLERY_HEADING = {
  title: 'Casos',
};

// TODO(client): replace the placeholder alt texts, captions and piece numbers with the real
// description of each photo.
const GALLERY_ITEMS = [
  { file: 'case-1.jpg', alt: 'Caso 1 del laboratorio', caption: 'Caso 1', piece: 'Pieza 1' },
  { file: 'case-2.jpg', alt: 'Caso 2 del laboratorio', caption: 'Caso 2', piece: 'Pieza 2' },
  { file: 'case-3.jpg', alt: 'Caso 3 del laboratorio', caption: 'Caso 3', piece: 'Pieza 3' },
  { file: 'case-4.jpg', alt: 'Caso 4 del laboratorio', caption: 'Caso 4', piece: 'Pieza 4' },
  { file: 'case-5.jpg', alt: 'Caso 5 del laboratorio', caption: 'Caso 5', piece: 'Pieza 5' },
  { file: 'case-6.jpg', alt: 'Caso 6 del laboratorio', caption: 'Caso 6', piece: 'Pieza 6' },
];

export const GALLERY_PHOTOS = GALLERY_ITEMS.map((item) => ({
  ...item,
  src: FILES[`../assets/gallery/${item.file}`],
})).filter((item) => item.src);

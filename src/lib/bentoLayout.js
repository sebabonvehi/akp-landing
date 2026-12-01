// Picks the class for each bento tile so the last row never leaves a gap.
// The first tile is the large one: a full row on sm (2 cols), 2×2 squares on md (3 per row).
export function bentoTileClass(index, count) {
  if (index === 0) return 'bento-tile bento-tile-lg';

  const classes = ['bento-tile'];
  const small = count - 1;
  const fromEnd = count - 1 - index; // 0 = last tile

  // sm: the large tile fills a row and smalls pair up; an odd one out spans the row.
  if (fromEnd === 0 && small % 2 === 1) classes.push('bento-tile-fill-sm');

  // md: two smalls sit beside the large tile, then rows of three.
  const afterLarge = small - 2;
  if (afterLarge > 0) {
    const leftover = afterLarge % 3;
    if (leftover === 2 && fromEnd < 2) {
      // 3 + 2 → the last two split their row in halves.
      classes.push('bento-tile-half-md');
    } else if (leftover === 1 && afterLarge >= 4 && fromEnd < 4) {
      // 3 + 1 → the last four become two rows of halves.
      classes.push('bento-tile-half-md');
    } else if (leftover === 1 && afterLarge === 1 && fromEnd === 0) {
      classes.push('bento-tile-full-md');
    }
  }

  return classes.join(' ');
}

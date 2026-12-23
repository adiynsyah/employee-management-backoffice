/** "ayu.pratama" menjadi "Ayu Pratama", untuk pratinjau nama di kartu ID. */
export function nameFromUsername(username: string): string {
  return username
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

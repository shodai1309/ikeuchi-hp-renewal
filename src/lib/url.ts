/** BASE_URL を前置する。path は先頭スラッシュなしの相対パス（例: "panel/"）。 */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const p = path.replace(/^\/+/, '');
  return `${base}/${p}`;
}

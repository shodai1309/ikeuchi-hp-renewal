import { readFile } from 'node:fs/promises';
import { imageMetadata } from 'astro/assets/utils';

// public 配下の写真は変換せず、ビルド時に元ファイルの寸法を取得する。
export async function photoSize(src) {
  return imageMetadata(await readFile(`public/${src}`), src);
}

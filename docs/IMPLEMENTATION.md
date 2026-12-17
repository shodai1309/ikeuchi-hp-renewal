# 実装メモ（v0.1 プロトタイプ）

## 構成
- Astro 5.18 + Tailwind CSS 4.1 + TypeScript。`npm run build`（astro check 含む）は エラー0・警告0・ヒント0 で通過。
- `astro.config.mjs`: site `https://shodai1309.github.io` / base `/ikeuchi-hp-renewal` / static / trailingSlash always。
- 内部リンク・画像・DLは `src/lib/url.ts` の `withBase()` 経由（ルート相対のハードコードなし）。

## 作成ファイル
- 設定: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `public/.nojekyll`, `public/robots.txt`, `public/favicon.svg`
- 画像: `public/images/placeholders/*.svg`（hero, panel, works, roof, miele, recruit, company, robot）
- データ: `src/data/` の site / navigation / company / history / businesses / production / home / wguard-features / wguard-faq / flow / works / downloads / roof / miele / recruit / contact / news の各 json、`products/`（index, wguard, wall-panel, sgp-panel, metal-panel, mosaic-panel, p-metal-panel, roof-panel）
- ライブラリ: `src/lib/content.ts`（型付き読み込みの集約）, `src/lib/url.ts`
- レイアウト／コンポーネント: `BaseLayout`（noindex meta を全ページに出力）, Header（`<details>` のモバイルメニュー）, Footer（「プレビュー版（非公開）」）, Breadcrumb, CTASection, BusinessDiagram（3事業図解）, ProductGrid, ProductDetail, ProductionBlock, OfficeList, Faq, PageHero, PendingBadge, Img, Icon
- ページ: `/`, `/panel/`, `/panel/[slug]/`（wall-panel, sgp-panel, metal-panel, mosaic-panel, p-metal-panel, roof-panel）, `/panel/wguard/`（+ features, faq）, `/panel/flow/`, `/works/`, `/downloads/`, `/roof/`, `/miele/`, `/company/`, `/recruit/`, `/contact/`, `/privacy/`, `/news/`, 404

## 差し替えポイント
| 対象 | 場所 |
|---|---|
| ブランドカラー | `src/styles/global.css` の `@theme` |
| 画像 | `public/images/placeholders/` を実画像に置換し、各 json の `image` パスを変更 |
| 生産体制（数値・表現） | `src/data/production.json`（`text` を埋めて `pending: false`）。pending 中は旧表現を出さず「準備中」＋バッジ表示 |
| 福島工場の番地 | `company.json`（`addressDetailPending`）|
| 建設業許可の更新状況 | `company.json` の `license.pending` |
| 施工実績 | `works.json`（`sample: false` でサンプル表示を解除） |
| DL資料 | `public/downloads/` にPDFを置き、`downloads.json` の `file` と `ready: true` を設定 |
| 製品仕様・認定・PDF | `products/*.json`（`pending: false` でバッジ解除） |
| 採用 | `recruit.json` |
| フォーム送信先 | `contact.json`（`__PENDING__`） |
| ヒーローコピー | `home.json`（`copyPending`） |

## 既知の未対応・注意
- 製品の認定番号の対応（WALL/SGP/METAL への割り当て）は仮。確認後に `products/*.json` を修正（`pending: true` のためバッジ表示中）。
- 製品仕様の詳細値、K's ROBOT／バキュームリフトの仕様表、プライバシーポリシー本文、採用の原稿は仮。
- お問い合わせは UI のみ（送信不可・action なし）。送信完了ページ、スパム対策、自動返信は未実装。
- `/news/[slug]`、`/miele/products/`、構造化データ、sitemap.xml、OGP は未実装。works の絞り込みは種別のみ（完工年・場所は未対応）。
- 施工実績・DLのPDFは未提供のため「準備中」表示。
- 環境メモ: この環境の Application Control ポリシーが rollup / rolldown のネイティブバイナリ（.node）を拒否したため、`package.json` の `overrides` で rollup を `@rollup/wasm-node` に差し替え、`@tailwindcss/vite` / `tailwindcss` は rolldown を使わない 4.1 系に固定している。通常環境では overrides を外し最新の tailwind 4 に上げてよい。
- `astro check` 実行時に Node 26 由来の `DEP0205` 非推奨警告（`module.register()`）が Node から出る。astro/check の警告（0 warnings）ではなく、依存側の対応待ち。

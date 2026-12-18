# 実装メモ（v0.2 リデザイン）

## 構成
- Astro 5.18 + Tailwind CSS 4.1 + TypeScript。`npm run build`（astro check 含む）は 0 errors / 0 warnings / 0 hints、22ページ生成。
- `astro.config.mjs`: site `https://shodai1309.github.io` / base `/ikeuchi-hp-renewal` / static / trailingSlash always。
- 内部リンク・画像・DLはすべて `src/lib/url.ts` の `withBase()` 経由。全ページ `noindex, nofollow`、`public/robots.txt` 維持。

## v0.2 デザイン仕様（docs/design-direction-v2.md 準拠）
- フォント（`BaseLayout.astro` で Google Fonts 読込）: Shippori Mincho（見出し・tracking-tight）/ Noto Sans JP（本文・leading 1.9・`palt`）/ Plus Jakarta Sans（欧文ラベル・番号）。
- 色: 白 `#FFFFFF` と オフホワイト `#F6F5F0` の交互、ダーク `#12171E`、アクセント `#9A3B26`（番号・細線・ホバーのみ）。文字色は明背景 `#12171E`／暗背景・写真上 `#FFFFFF`（スクリム併用）。グレー系文字・opacity 文字なし（透過は罫線のみ）。
- 角丸カード廃止（直角＋細罫線）。管理バッジ廃止。SVGダミー画像（`public/images/placeholders/`）削除、`public/images/ref/` の実写に置換。
- トップ: フルブリードヒーロー → 01 BUSINESS（立面図風SVG `BusinessDiagram.astro` ＋ 5:7/7:5 交互2カラム）→ 02 WGUARD & PANEL → 03 ENGINEERING（ダーク・施工フロー）→ 04 WORKS → 05 COMPANY & RECRUIT → CTA。
- 下層16種（panel / wguard 3種 / [slug] 6種 / flow / works / downloads / roof / miele / company / recruit / contact / privacy / news / 404）は `PageHeader.astro`（欧文ラベル＋明朝H1＋細アクセント線＋パンくず）で統一。
- 共通部品: `Header`（社名ロゴ＋6リンク＋直角CTA、モバイルは `<details>`）、`Footer`（ダーク4カラム＋プレビュー注記1行）、`PageHeader`、`ProductGrid`、`ProductDetail`、`OfficeList`、`Faq`、`CTASection`、`Img`。

## 画像の差し替え
- 画像パスはすべて `src/data/*.json`（`image` / `images`）に集約。高解像度版は `public/images/ref/` に同名で置換するか、JSON のパスを変更。

## 未確定項目の管理（画面には出さない）
- JSON の `_pending` キーで管理（`production.json` 旧数値、`company.json` 福島工場の番地、建設業許可の更新状況、`works.json` 最新実績、`recruit.json` 募集要項・代表メッセージ）。
- 画面表示は事実ベース（例: 福島工場は「福島県双葉郡富岡町」、生産体制は「国内生産拠点・一貫対応」）。DL資料のPDF未配置分のみ自然な「準備中」表記。
- 製品の認定番号の割当て（WALL/SGP/METAL）、仕様詳細値、K's ROBOT・バキュームリフト仕様表、プライバシーポリシー本文は仮。

## 未対応
- お問い合わせは UI のみ（送信不可）。送信完了ページ・スパム対策・自動返信・構造化データ・sitemap・OGP 画像は未実装。`/news/[slug]`、`/miele/products/` も未実装。
- works の絞り込みは種別のみ。

## 環境メモ
- Application Control 対策として `package.json` の `overrides`（rollup → `@rollup/wasm-node`）と Tailwind 4.1 固定を維持。
- `astro check` 時に Node 由来の `DEP0205` 警告が出るが、astro の警告ではない。

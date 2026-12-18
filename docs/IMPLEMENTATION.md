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

## v0.4 パネルの製造から施工まで（2026-12-18）

### トップと共通部品

- トップは指定の見出し「パネルの製造から、施工まで一貫して。」を採用。PCは濃色の文字面と工場写真を左右に分け、スマホは上下に並べる。下層の `PageHeader` と採用導線も文字と写真を分離し、写真に暗いグラデーションを重ねない。
- 01 BUSINESS は製造ライン、施工図の作成、e-robotによる施工を順に紹介。旧3事業図を撤去し、屋根・瓦・板金とミーレ家電の卸売は「その他の事業」の文字リンクに集約。ミーレはグローバルナビから外し、法人向け卸売に限定した。02 PANEL 以降も耐火パネル Wguard と断熱パネル e-Panel を区別する。
- 創業年は会社概要の創業欄と沿革だけに掲載。採用情報とトップ05は製造・施工の仕事を紹介し、機械は用途に合わせて「専用機械」などと表記。ヒーローや工程説明は `Phrases` で文節をまとめた。

### 写真の対応表

`docs/internal/v04-bundle/photos/` のJPEG 9点を同名で `public/images/ref/` にコピー。表中は拡張子 `.jpg` を省略。ヒーローは2560×1920、ほかの新規写真は2200×1650。`Img.astro` と `src/lib/images.mjs` がビルド時に実寸を読み取り、既存画像を含む全 `img` の幅と高さに反映する。

| 掲載箇所 | 旧 | 新 |
| --- | --- | --- |
| トップヒーロー・サイト設定 | hero-exterior | hero-warehouse |
| 01 BUSINESS | panel-interior-1、roof-kawara-1、miele-kitchen-dark | factory-production-line、Wguardパース図、e-robot-site-lift-03 |
| パネル一覧ヘッダー | panel-factory | panel-interior-wide |
| Wguard 比較・製品ヘッダー | panel-interior-1 | panel-wall-detail |
| Wguard 特長欄・関連情報 | panel-interior-1、wguard-section-1、wguard-section-2 | Wguardパース図、panel-interior-wide |
| Wguard 特長ページのヘッダー | wguard-site | panel-interior-wide |
| 同ページの芯材・間仕切壁・表面材 | wguard-section-1、wguard-section-2、wguard-site | factory-rockwool-line、warehouse-shutter、panel-wall-clean |
| Wguard 生産体制 | 写真なし | factory-production-line |
| WALL PANEL・断熱パネル比較 | panel-interior-2 | panel-wall-clean |
| SGP PANEL | panel-warehouse-1 | panel-interior-wide |
| 会社概要のヘッダー・生産体制 | panel-factory | factory-production-line、factory-rockwool-stack |
| 施工実績ヘッダー | panel-warehouse-2 | panel-interior-wide |
| 施工実績の食品工場・物流倉庫・クリーンルーム | panel-warehouse-1、panel-warehouse-2、wguard-site | panel-wall-detail、warehouse-shutter、panel-wall-clean |
| 施工実績の事務所棟 | hero-exterior | hero-exterior-2（既存の外壁写真） |
| 断熱パネル各製品・屋根・ミーレのヘッダー | 各製品写真、roof-kawara-1、miele-kitchen-dark | 見出しとリードのみ。写真は本文に配置 |

既存のe-robot写真は継続使用。外装・瓦・家電は対応する新素材がないため、既存の専用写真を本文や一覧に限定した。資材置き場の `factory-interior.jpg` はページ未使用。トップの実績3件はパネル壁の写真を優先し、各工事と写真の対応が未確認のため一覧とともに「写真は施工イメージです。」と注記した。実績の工事名・年・地域は従来データを維持。

### Wguard パース図

`public/images/wguard-perspective.svg` を正本とし、`src/components/WguardPerspective.astro` が同じSVGをインラインで展開する。Wguard製品ページの特長欄には引き出し線付きの図、トップ01には簡略表示を配置。小画面の製品ページでは図を拡大し、6つの番号と凡例を対応させる。両方に「図面をもとに作成したイメージ図」と明記。

| 参照した図面（`docs/internal/v04-bundle/drawings/`） | 図に反映した内容 |
| --- | --- |
| `kihonzu-2h-full.png`（`kihonzu-2h.pdf` の全体図） | RC上部・下部の納まりを選択。上部躯体、床とFL、上下のL形パネル固定金物、留付材、上部・下部充填材を描いた。 |
| `kihonzu-panel-sugata.png` | 上部躯体から床まで2枚のパネルを並べ、斜め上から小口も見せる構図。 |
| `kihonzu-joint.png` | パネル～パネル勘合部の位置。表面には縦目地を示した。 |
| `wguard-panel-section.png` | 小口の切断面に両面の表面材（鋼板）と芯材（ロックウール）の層を示した。 |

基本図の「2時間」は製品の認定表示に転記せず、v0.3の1時間耐火構造認定の表記を維持。図には寸法、物件名、認定時間を載せていない。断熱パネルの詳細図は参照対象外。原図のPDF・PNGは公開フォルダに配置していない。

## v0.4 追記（池内さん指示）
- Wguard 仕様表の芯材欄を「ロックウール保温板」に変更（密度 150 kg/m³ の記載を削除）。
- Wguard 仕様表の厚さ欄を「85 mm 以上」に変更。FAQ「パネルの厚さと重量は？」の「厚さは85 mmまたは100 mm以上で」も「厚さは85 mm以上で」に揃えた。
- Safie（安八の現場カメラ）素材は確認したが未使用。広角の歪み・暗さ・不鮮明さがあり、日時表示や作業員・指の写り込みもあるため、SharePoint の工場・現場写真より画質が良いとは判断しなかった。

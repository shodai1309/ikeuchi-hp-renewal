# 株式会社池内商店 HPリニューアル 開発担当者向け引き継ぎ仕様書（v2・完全版）

- 作成：HP制作 設計担当（2026-12-17 JST）
- 対象：Codex（g）／Claude Code（c）
- 前提：v1（\`dev-handoff-spec-v1.md\`）以降にオーナー（池内さん）が回答した確認事項（第1〜3弾）をすべて反映した確定版。
- v1 と矛盾する場合は **本書（v2）を優先** する。
- 本書の範囲は設計・要件定義。リポジトリ作成、ホスティング契約、ドメイン取得、DNS変更、公開は、オーナー承認後に行う。

---

## 1. 確定仕様サマリー（v2・2026-12-17）

| # | 項目 | 確定内容 |
|---|---|---|
| 0 | デザイン方向性 | 3事業（断熱パネル・屋根/瓦・ミーレ）を図解で整理 ＋ トップは e-Panel/Wガードの技術・製品を主役に |
| 0 | メタルエンジニア | 新HPは池内商店単独。\`w-guard.jp\` は相手方と調整後に整理 |
| 1 | 開発体制 | 設計担当ボットが仕様を固め、Codex（g）および Claude Code（c）へ開発を依頼して進める |
| 2 | ドメイン・公開順序 | 最初に決めない。**仮のプレビュー環境**で作り込み、公開直前に新ドメインを確定・紐づける |
| 3 | 技術スタック | Astro / Next.js 等のモダン静的構成。Codex・Claude Code と相性が良く、素材差し替えが容易な**データ分離設計** |
| 4 | 採用ページ | 専用ページをしっかり作成する |
| 5 | 図面・カタログDL | **フォーム入力なしで即ダウンロード** |
| 6 | ミーレ事業 | 一旦**簡潔な紹介構成**。今後の方針次第で商品一覧等を拡張しやすい設計 |
| 7 | 会社情報 | 創業 **明治28年6月** ／ 代表者 **代表取締役 池内 伸介** ／ 拠点呼称 **東京支店・西宮支店** ／ 西宮電話は事業別で両方掲載（パネル系 \`0798-56-9647\`／ミーレ系 \`0798-56-9662\`）／ **福島工場（富岡町）を生産体制の強みとして掲載** |
| 8 | 製品・生産表記 | 表面鋼板化粧パネルの正式名称は **\`SGP PANEL\`** ／「海外メーカーと協力」「国内2拠点・年間約35万㎡」等の生産体制の数値・表現は、最新の数字・表現を確認してから差し替える前提（プレースホルダー／差し替え容易なデータ構造） |
| 9 | 素材・運用 | 最新の施工実績表・写真・ロゴ素材は社内で集めてから提供予定 → **レイアウト先行、差し替えしやすい設計** ／ 問い合わせフォーム通知先は**仮設定**、公開前に確定 |

---

## 2. 開発体制と進め方

- **設計担当**：本ボット。仕様の確定・変更管理、成果物レビュー、オーナー確認の取りまとめ。
- **開発担当**：Codex（g）および Claude Code（c）。実装、テスト、プレビュー反映。
- 開発担当は、仕様にない判断が必要な場合は勝手に確定せず、\`docs/questions.md\` に「要確認」として記録し、仮の値（プレースホルダー）で実装を進める。
- 実装単位の目安：
  1. プロジェクト初期化（Astro、TypeScript、lint、フォーマット）
  2. データ層（\`src/data/\`）とサイト共通設定
  3. 共通レイアウト（ヘッダー、フッター、CTA、SEO）
  4. トップページ
  5. 断熱パネル関連ページ
  6. 施工実績・ダウンロード
  7. 屋根・瓦、ミーレ
  8. 会社概要、採用、お問い合わせ、プライバシーポリシー
  9. プレビュー環境への配置、品質チェック

---

## 3. 技術スタック

### 3.1 採用方針
- **推奨：Astro（静的出力 \`output: 'static'\`）＋ TypeScript**。
  - 更新頻度が低いコーポレートサイトで、静的出力により高速・安全。
  - コンテンツを JSON / Markdown / Content Collections に分離でき、素材差し替えが容易。
  - Codex・Claude Code が扱いやすいファイル構成にしやすい。
- Next.js を使う場合も **静的エクスポート（\`output: 'export'\`）** とし、サーバー実行を前提にしない。
- 採用理由：オーナー確定方針「Astro / Next.js 等のモダン静的構成（素材差し替えが容易なデータ分離設計）」。
- 将来、社内でお知らせ等を更新する必要が出た場合は、ヘッドレス CMS を追加できるよう、データ読み込みを \`src/lib/content.ts\` のような1か所に集約する。

### 3.2 バージョン
- Node.js：LTS（box では v24.22.3 を確認済み）。\`.nvmrc\` または \`package.json\` の \`engines\` に明記。
- Astro：実装開始時点の安定版を使用し、バージョンを固定する。

## 4. ディレクトリ設計（Astro 想定）

\`\`\`
ikeuchi-hp/
├─ AGENTS.md                  # Codex 向け作業ルール（CLAUDE.md と同内容）
├─ CLAUDE.md                  # Claude Code 向け作業ルール
├─ README.md                  # セットアップ・ビルド・差し替え手順
├─ astro.config.mjs
├─ package.json
├─ tsconfig.json
├─ .env.example               # フォーム送信先など（秘密情報は置かない）
├─ docs/
│  ├─ spec-v2.md              # 本仕様書のコピー
│  ├─ questions.md            # 要確認事項と回答の記録
│  ├─ assets-todo.md          # 差し替え待ち素材の一覧
│  └─ redirects.md            # 旧URL→新URL 対応表
├─ public/
│  ├─ images/
│  │  ├─ placeholders/        # 仮画像（差し替え前提）
│  │  ├─ hero/
│  │  ├─ panel/
│  │  ├─ works/
│  │  ├─ roof/
│  │  ├─ miele/
│  │  ├─ recruit/
│  │  └─ company/
│  ├─ downloads/              # 図面・カタログPDF（フォームなしで直接DL）
│  ├─ logo/                   # ロゴ（提供までは仮ロゴ）
│  ├─ favicon.svg
│  └─ robots.txt
├─ src/
│  ├─ data/                   # ★データ分離の中心（本文・数値・リンクをここに集約）
│  │  ├─ site.json            # サイト名、本番URL（未確定時はプレビューURL）、既定OGP
│  │  ├─ company.json         # 会社情報・拠点・電話番号・許認可
│  │  ├─ history.json         # 沿革
│  │  ├─ navigation.json      # グローバルナビ・フッター
│  │  ├─ businesses.json      # 3事業図解のデータ
│  │  ├─ production.json      # 生産体制の数値・表現（差し替え前提・プレースホルダー）
│  │  ├─ products/
│  │  │  ├─ index.json        # 製品一覧（内装／外装）
│  │  │  ├─ wguard.json
│  │  │  ├─ wall-panel.json
│  │  │  ├─ sgp-panel.json
│  │  │  ├─ metal-panel.json
│  │  │  ├─ mosaic-panel.json
│  │  │  ├─ p-metal-panel.json
│  │  │  └─ roof-panel.json
│  │  ├─ wguard-features.json # 特長4本柱
│  │  ├─ wguard-faq.json
│  │  ├─ flow.json            # 施工の流れ・K's ROBOT・バキュームリフト
│  │  ├─ works.json           # 施工実績（暫定データ→最新版に差し替え）
│  │  ├─ downloads.json       # DL資料一覧（ファイルパス・更新日）
│  │  ├─ roof.json            # 屋根・瓦
│  │  ├─ miele.json           # ミーレ紹介（拡張用に products 配列を用意）
│  │  ├─ recruit.json         # 採用（メッセージ・仕事紹介・募集要項・FAQ）
│  │  ├─ news/                # お知らせ（Markdown）
│  │  └─ contact.json         # フォーム項目・種別・通知先（仮）
│  ├─ lib/
│  │  ├─ content.ts           # データ読み込みの集約
│  │  └─ seo.ts
│  ├─ layouts/
│  │  └─ BaseLayout.astro
│  ├─ components/
│  │  ├─ Header.astro
│  │  ├─ Footer.astro
│  │  ├─ Hero.astro
│  │  ├─ BusinessDiagram.astro   # 3事業図解
│  │  ├─ FeatureCards.astro
│  │  ├─ ProductGrid.astro
│  │  ├─ SpecTable.astro
│  │  ├─ WorksTable.astro
│  │  ├─ DownloadList.astro
│  │  ├─ CTASection.astro
│  │  ├─ ContactForm.astro
│  │  ├─ PlaceholderImage.astro  # 画像未提供時の仮表示
│  │  └─ PendingValue.astro      # 「確認中」表示（任意）
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ panel/
│  │  │  ├─ index.astro
│  │  │  ├─ [slug].astro         # 各パネル製品
│  │  │  ├─ wguard/
│  │  │  │  ├─ index.astro
│  │  │  │  ├─ features.astro
│  │  │  │  └─ faq.astro
│  │  │  └─ flow.astro
│  │  ├─ works/index.astro
│  │  ├─ downloads/index.astro
│  │  ├─ roof/index.astro
│  │  ├─ miele/
│  │  │  ├─ index.astro
│  │  │  └─ products/            # 将来拡張用（初期は生成しない or 非公開）
│  │  ├─ company/index.astro
│  │  ├─ news/index.astro
│  │  ├─ news/[slug].astro
│  │  ├─ recruit/index.astro
│  │  ├─ contact/index.astro
│  │  ├─ contact/thanks.astro
│  │  ├─ privacy/index.astro
│  │  └─ 404.astro
│  └─ styles/
│     ├─ tokens.css            # 色・余白・フォントの変数
│     └─ global.css
└─ tests/                      # リンク切れ・ビルド確認（任意）
\`\`\`

---

## 5. データ分離設計

### 5.1 原則
1. **文言・数値・画像パス・リンクはコンポーネントに直接書かず、\`src/data/\` に置く。**
2. 画像は \`src/data\` 内でパスを指定し、未提供のものは \`placeholders/\` を指す。差し替えはファイル置換とパス変更だけで済むようにする。
3. 未確定の値は \`null\` または \`"__PENDING__"\` とし、\`pending: true\` フラグを持たせる。表示側は「確認中」表示または非表示を選べるようにする。
4. 電話番号・住所などは \`company.json\` の1か所で管理し、各ページは参照する。

### 5.2 データ例

\`company.json\`（確定情報）
\`\`\`json
{
  "name": "株式会社池内商店",
  "representative": { "title": "代表取締役", "name": "池内 伸介" },
  "founded": { "label": "創業", "value": "明治28年6月" },
  "established": { "label": "設立", "value": "昭和51年10月" },
  "capital": "1,200万円",
  "offices": [
    { "id": "hq", "name": "本社", "zip": "670-0972", "address": "兵庫県姫路市手柄1-25", "tel": "079-223-0037", "fax": "079-224-0703" },
    { "id": "tokyo", "name": "東京支店", "zip": "108-0074", "address": "東京都港区高輪3-25-20-401", "tel": "03-6432-5735" },
    {
      "id": "nishinomiya", "name": "西宮支店", "zip": "662-0971", "address": "兵庫県西宮市和上町5-7 ホワイエ西宮6階",
      "telByBusiness": [
        { "business": "panel", "label": "パネル・屋根工事", "tel": "0798-56-9647" },
        { "business": "miele", "label": "ミーレ", "tel": "0798-56-9662" }
      ]
    },
    { "id": "fukushima", "name": "福島工場", "address": "福島県双葉郡富岡町", "note": "郵便番号・番地・電話は要確認" }
  ],
  "license": { "label": "建設業許可", "value": "兵庫県知事 般-26 第453165号", "pending": true }
}
\`\`\`
- 福島工場の住所は「福島県双葉郡富岡町」まで確定。**番地は要確認**（プレースホルダー表示）。
- 建設業許可番号は更新状況が未確認のため \`pending: true\`。

\`production.json\`（差し替え前提）
\`\`\`json
{
  "statements": [
    { "id": "overseas", "text": null, "legacyText": "池内商店と海外メーカーが協力し、こだわりぬいて生み出した高機能パネル", "pending": true },
    { "id": "capacity", "text": null, "legacyText": "国内の2拠点で、1年間に約35万㎡の生産が可能", "pending": true },
    { "id": "fukushima", "text": "福島工場（富岡町）", "pending": false, "detail": null, "detailPending": true }
  ]
}
\`\`\`
- \`pending: true\` の項目は旧表現を画面に出さず、プレースホルダー（例：「生産体制の詳細は準備中」）を表示するか非表示にする。最新の数字・表現が届いたら \`text\` を埋めて \`pending: false\` にする。

\`miele.json\`（拡張しやすい構成）
\`\`\`json
{
  "headline": "ドイツのプレミアム家電ブランド ミーレ",
  "summary": "株式会社池内商店はミーレの販売１次代理店として、食器洗い機、調理機器、ランドリー機器を販売しています。",
  "audience": "西宮支店（法人向け商品販売のみ）",
  "instagram": "https://www.instagram.com/miele_ikeuchi/",
  "categories": [
    { "id": "dishwashers", "name": "食器洗い機" },
    { "id": "laundry", "name": "ランドリー機器" },
    { "id": "ovens", "name": "調理機器" }
  ],
  "products": [],
  "showProductList": false
}
\`\`\`
- 初期は \`showProductList: false\` で簡潔な紹介のみ。将来 \`products\` に商品を追加し \`showProductList: true\` にすれば \`/miele/products/\` を有効化できる構成にする。

\`contact.json\`
\`\`\`json
{
  "endpoint": "__PENDING__",
  "notifyTo": "__PENDING__",
  "categories": ["資料請求", "断熱パネル", "屋根・瓦・板金", "ミーレ", "採用", "その他"]
}
\`\`\`

### 5.3 差し替えポイント一覧

| 対象 | 場所 | 現状 | 差し替えタイミング |
|---|---|---|---|
| ロゴ | \`public/logo/\`, \`site.json\` | 仮ロゴ | ロゴ素材の提供後 |
| ヒーロー画像・動画 | \`public/images/hero/\`, トップ用データ | 仮画像 | 写真素材の提供後 |
| 製品写真・断面図 | \`public/images/panel/\`, \`src/data/products/*.json\` | 仮画像 | 写真素材の提供後 |
| 施工実績 | \`src/data/works.json\`, \`public/images/works/\` | 平成30年7月現在の実績表PDFを暫定利用 | 最新の施工実績表の提供後 |
| 生産体制の数値・表現 | \`src/data/production.json\` | プレースホルダー | 最新の数字・表現の確認後 |
| 図面・カタログPDF | \`public/downloads/\`, \`src/data/downloads.json\` | 現行PDF（旧資料 等）を暫定利用 | 最新版の提供後 |
| 採用情報 | \`src/data/recruit.json\`, \`public/images/recruit/\` | 構成のみ・内容は仮 | 募集要項等の提供後 |
| フォーム通知先・送信先 | \`src/data/contact.json\`, 環境変数 | 仮設定 | 公開前に確定 |
| 本番URL・OGP | \`src/data/site.json\`, \`astro.config.mjs\` の \`site\` | プレビューURL | 公開直前に新ドメイン確定後 |
| OGP画像・favicon | \`public/\` | 仮 | ロゴ確定後 |
| 福島工場の番地・連絡先 | \`src/data/company.json\` | 要確認 | 確認後 |

---

## 6. サイトマップ・URL設計

| 新URL | ページ | 内容 | 引き継ぎ元 |
|---|---|---|---|
| \`/\` | トップ | ヒーロー（Wguard/e-Panel）、3事業図解、強み、実績、採用導線、CTA | 旧資料 トップ、ike-gaia トップ |
| \`/panel/\` | 断熱パネル（e-Panel） | e-Panelとは、内装/外装一覧 | ike-gaia \`/\`、w-guard \`/e_panel/\`、旧資料 |
| \`/panel/wguard/\` | Wguard | 特長、仕様、耐火認定 | w-guard \`/wguard/\`、ike-gaia \`/e-panelnaiso/\` |
| \`/panel/wguard/features/\` | Wguard の特長 | 省エネ／安心／高効率／信頼 | 旧資料、w-guard \`/demanded/\` |
| \`/panel/wguard/faq/\` | Wguard Q&A | よくある質問 | 旧資料 |
| \`/panel/wall-panel/\` | WALL PANEL | 高断熱パネル | ike-gaia \`/e-panelnaiso/\`、w-guard \`/wall_panel/\` |
| \`/panel/sgp-panel/\` | **SGP PANEL**（正式名称） | 表面鋼板化粧パネル | ike-gaia \`/e-panelnaiso/\`、w-guard \`/sgp_panel/\` |
| \`/panel/metal-panel/\` | METAL PANEL | 外壁材 | ike-gaia \`/e-panelgaiso/\`、w-guard \`/metal_panel/\` |
| \`/panel/mosaic-panel/\` | MOSAIC PANEL | 外壁材 | w-guard \`/mosaic_panel/\` |
| \`/panel/p-metal-panel/\` | P-METAL PANEL | 外壁材 | w-guard \`/p-metal_panel/\` |
| \`/panel/roof-panel/\` | ROOF PANEL | 屋根材 | w-guard \`/roof_panel/\` |
| \`/panel/flow/\` | 施工までの流れ | 提案〜製作〜施工、K's ROBOT、バキュームリフト | w-guard \`/flow/\`、\`/plant/\`、旧資料 |
| \`/works/\` | 施工実績 | Wguard／内装／外装／瓦工事 | 実績表PDF、ike-gaia |
| \`/downloads/\` | 図面・カタログDL | フォームなしで即DL | w-guard \`/download/\`、旧資料 |
| \`/roof/\` | 屋根・瓦・板金 | 原点事業、見本、工事経歴 | ike-gaia \`/kawara/\` |
| \`/miele/\` | ミーレ（簡潔な紹介） | 代理店紹介、カテゴリ、Instagram、問い合わせ先 | ike-mle |
| \`/miele/products/\` ほか | ミーレ商品一覧 | **将来拡張用**（初期は非公開） | ike-mle \`/products/\` ほか |
| \`/company/\` | 会社概要 | 会社情報・沿革・拠点（福島工場含む）・許認可 | 各サイト会社概要 |
| \`/news/\` | お知らせ | 更新情報 | 旧資料 |
| \`/recruit/\` | **採用（専用ページ）** | メッセージ、仕事紹介、働く環境、募集要項、FAQ、エントリー | 新規 |
| \`/contact/\` | お問い合わせ・資料請求 | 種別選択つきフォーム | 各サイト |
| \`/privacy/\` | プライバシーポリシー | 池内商店単独の内容 | ike-mle \`/privacy_policy/\` |

---

## 7. 各ページ詳細要件

### 7.1 トップ \`/\`
構成は「8. トップページ ワイヤーフレーム」を参照。

### 7.2 断熱パネル \`/panel/\`
- 「高断熱、高気密で地球にやさしい省エネ型金属断熱パネル」「事務所・倉庫・クリーンルーム・冷蔵庫に最適」。
- 内装：Wguard、WALL PANEL、SGP PANEL ／ 外装：METAL PANEL、MOSAIC PANEL、P-METAL PANEL、ROOF PANEL。
- 「海外メーカーと協力」の表現は \`production.json\` の \`overseas\` を参照し、確定までは表示しない。

### 7.3 Wguard \`/panel/wguard/\`・特長・Q&A
- 仕様（w-guard \`/wguard/\`）：厚さ 100/125mm・125mm強度仕様、働き幅1000mm、認定 FP060NP-0204、FP060NP-0204-1、FP060NP-0409。
- Q&A（旧資料）：厚み 85/100/125mm、幅1000mm、長さ最大10m、受注生産。倉庫業法の荷重（2500N/㎡以上）に関する実験、ALC比 約1/3 の軽さ。
- 仕様の数値・認定番号は \`wguard.json\` にまとめ、最新情報に差し替え可能にする。
- 特長4本柱：省エネ（ロックウール芯材）、安心（遮音 約28dB 軽減、クリーンな壁面）、高効率（人員約半分で150%効率UP、塗装不要）、信頼（提案・施工・メンテの一括管理）。
- 「国内2拠点・年間約35万㎡」は \`production.json\` の \`capacity\` を参照し、確定までは表示しない。
- 福島工場を生産体制の強みとして紹介する導線を設ける（詳細文は差し替え前提）。

### 7.4 各パネル製品ページ
- 特徴、製品仕様表、認定（不燃 NM-3065、NM-3495、NM-2784、NM-2785、30分耐火 FR030RF-0840 等）、発注方法・納期（色決定後 約1〜1.5か月）、詳細PDF（フォームなしでDL）。
- 表面鋼板化粧パネルは **SGP PANEL** で統一する（旧資料 の「SPG PANEL」表記は使わない）。

### 7.5 施工までの流れ \`/panel/flow/\`
- 提案→契約→施工図承認、パネル製作工程、施工。
- K's ROBOT（Ks-600 / Ks-1000）、バキュームリフト（RM200C-8-G20）の仕様表。

### 7.6 施工実績 \`/works/\`
- 暫定データ：Wguard・内装・外装パネル施工実績表（平成30年7月現在）、瓦工事経歴書（H19〜H24）。
- 一覧表示＋絞り込み（種別・完工年・施工場所）。PDF も併せて配布（フォームなし）。
- 最新の施工実績表が届いたら \`works.json\` を差し替える。

### 7.7 図面・カタログDL \`/downloads/\`
- **フォーム入力なしで即ダウンロード**（確定）。
- Wguard パンフレット、t100 / t125 基準図、125mm 強度仕様、各パネル詳細PDF。
- ファイル名・形式・サイズを表示。リンク切れがないことをビルド時に確認する。

### 7.8 屋根・瓦・板金 \`/roof/\`
- 「池内商店のもの作り、それは『ないものは作る』事を原点にしています」。和瓦・洋瓦の仕上がり見本、瓦工事経歴書。

### 7.9 ミーレ \`/miele/\`（簡潔な紹介）
- ミーレの販売１次代理店であること、取扱カテゴリ（食器洗い機・ランドリー機器・調理機器）、西宮支店（法人向け商品販売のみ）の連絡先 \`0798-56-9662\`、公式 Instagram（@miele_ikeuchi）。
- 商品一覧・価格は初期表示しない。\`miele.json\` の拡張で追加できるようにする。
- ブランド素材・ロゴの利用条件は公開前に確認。

### 7.10 会社概要 \`/company/\`

| 項目 | 掲載内容 | 状態 |
|---|---|---|
| 社名 | 株式会社池内商店 | 確定 |
| 代表者 | 代表取締役 池内 伸介 | 確定 |
| 創業 | 明治28年6月 | 確定 |
| 設立 | 昭和51年10月 | 現行サイト記載 |
| 資本金 | 1,200万円 | 現行サイト記載 |
| 本社 | 〒670-0972 兵庫県姫路市手柄1-25 TEL 079-223-0037 FAX 079-224-0703 | 現行サイト記載 |
| 東京支店 | 〒108-0074 東京都港区高輪3-25-20-401 TEL 03-6432-5735 | 呼称「東京支店」確定 |
| 西宮支店 | 〒662-0971 兵庫県西宮市和上町5-7 ホワイエ西宮6階 ／ パネル系 0798-56-9647 ／ ミーレ系 0798-56-9662 | 呼称・電話とも確定（両方掲載） |
| 福島工場 | 福島県双葉郡富岡町（生産体制の強みとして掲載） | 掲載確定。番地・連絡先は要確認 |
| 建設業許可 | 兵庫県知事 般-26 第453165号 | 更新状況は要確認 |
| 事業内容 | 断熱パネル、屋根・瓦・板金、ミーレ家電販売 | 表記は設計側で整理案を提示 |
| 沿革 | 明治28年6月 池内瓦商店創業、昭和51年 設立、昭和60年 移転、昭和63年 ボッシュ代理店、平成元年 神戸支店、平成17年 e-Panel、平成30年 ミーレ | 創業年以外は現行サイト記載 |
| メタルエンジニア | 掲載しない | 確定 |

### 7.11 採用 \`/recruit/\`（専用ページ）
- 採用ページは専用ページとしてしっかり作る（確定）。
- 構成案：
  1. 採用ヒーロー（コピー＋現場・社員写真。写真は仮）
  2. 代表・先輩メッセージ（原稿は要提供 → 仮文）
  3. 池内商店で働く魅力（明治28年創業の歴史、全国の現場、ロボット施工などの先進性、福島工場）
  4. 仕事紹介（施工管理、パネル施工、営業、屋根・瓦・板金 など。職種は要確認）
  5. 数字で見る池内商店（データ差し替え前提）
  6. 募集要項（職種、雇用形態、勤務地、給与、待遇。内容は要提供 → 仮）
  7. 採用FAQ
  8. エントリー（\`/contact/\` の種別「採用」へ）
- 未提供の原稿・写真はプレースホルダーで組み、\`recruit.json\` で差し替えられるようにする。

### 7.12 お問い合わせ \`/contact/\`
- 種別：資料請求／断熱パネル／屋根・瓦・板金／ミーレ／採用／その他。
- 項目：氏名、カナ、会社名、部署、メール、電話、住所、内容、個人情報同意。
- 通知先は**仮設定**（確定方針）。送信先サービス（フォームサービス、サーバーレス関数等）は静的ホスティングに合わせて選び、公開前に確定する。
- 自動返信、スパム対策、送信完了ページ。

### 7.13 プライバシーポリシー \`/privacy/\`
- 池内商店単独の内容にする（w-guard の共同表記は使わない）。ike-mle のポリシーを基に、フォーム・アクセス解析（GA4）の記載を整える。

---

## 8. トップページ ワイヤーフレーム（セクション順）

1. ヘッダー：ロゴ、ナビ（断熱パネル／施工実績／屋根・瓦／ミーレ／会社概要／採用）、資料請求・お問い合わせ、電話
2. ヒーロー：Wguard / e-Panel の製品・ロボット施工（仮画像）。コピー案「パネル工法革命」（要確認）。CTA「製品を見る」「図面・カタログDL」
3. 3事業の図解：断熱パネル・屋根/瓦・ミーレ
4. Wguard の強み：省エネ／安心／高効率／信頼
5. 製品ラインアップ：内装（Wguard・WALL・SGP）／外装（METAL・MOSAIC・P-METAL・ROOF）
6. 施工までの流れ・施工支援（K's ROBOT・バキュームリフト）
7. 施工実績（仮データ）
8. 生産体制：福島工場を含む生産体制の強み（数値は差し替え前提）
9. 屋根・瓦
10. ミーレ（簡潔な紹介）
11. 会社情報・ニュース
12. 採用：専用ページへの導線
13. CTA帯：資料請求・問い合わせ・図面DL・電話
14. フッター

---

## 9. デザイン要件
- キーワード：技術力、信頼、職人技、省エネ、先進性。
- 製品・技術を主役に、金属パネルの質感、直線的な構成、余白を活かした端正なデザイン。
- ブランドカラー・ロゴは提供待ち → \`tokens.css\` の変数で一括変更できるようにする。
- スマートフォン最優先のレスポンシブ。

---

## 10. 非機能要件

| 項目 | 要件 |
|---|---|
| HTTPS | 常時HTTPS。http→https、www有無の統一 |
| 表示速度 | LCP 2.5秒以内目安。画像 WebP/AVIF、遅延読み込み |
| 解析 | GA4、Search Console（公開時に設定） |
| SEO | title/description、構造化データ（Organization, BreadcrumbList）、OGP、sitemap.xml |
| アクセシビリティ | コントラスト、alt、キーボード操作、フォームのラベル |
| リンク | 内部リンク・PDFリンクの切れをチェック |
| 保守 | データファイルの差し替えだけで文言・画像・実績を更新できること |

---

## 11. 仮プレビュー前提のビルド＆デプロイ方針

1. **ドメインは最初に決めない。** 開発中は仮のプレビュー環境で作り込む（確定方針2）。
2. ビルド：\`npm run build\` で静的ファイル（\`dist/\`）を出力。
3. プレビュー環境の候補（いずれも未契約・オーナー承認後に決定）：
   - Cloudflare Pages / Netlify / Vercel などの静的ホスティングのプレビューURL
   - GitHub リポジトリ＋プレビューデプロイ
4. プレビュー環境では **noindex**（\`robots.txt\` と meta robots）にし、必要に応じてアクセス制限をかける。
5. \`astro.config.mjs\` の \`site\` と \`site.json\` のURLはプレビューURLにしておき、公開直前に新ドメインへ変更する。
6. 公開直前：新ドメインを確定・取得・紐づけ、HTTPS を有効化、noindex を解除、旧ドメインからの転送を設定。
7. リポジトリの作成先（GitHub の organization など）はオーナー承認後に決める。

---

## 14. 残る未確定事項（実装はプレースホルダーで先行）

- [ ] 新ドメイン（公開直前に確定）
- [ ] プレビュー環境・ホスティング先・リポジトリの置き場所
- [ ] 最新の施工実績表・写真・ロゴ素材（社内で収集中）
- [ ] 生産体制の最新の数値・表現（「海外メーカーと協力」「国内2拠点・年間約35万㎡」の差し替え）
- [ ] 福島工場の番地・連絡先、紹介文
- [ ] 採用ページの原稿・募集要項・写真
- [ ] 問い合わせフォームの通知先・送信サービス
- [ ] 建設業許可番号の最新状況
- [ ] Wguard の仕様・認定番号の最新情報
- [ ] ヒーローのコピー
- [ ] ミーレのブランド素材利用条件

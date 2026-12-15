# akimasanishida.com

Repository of [akimasanishida.com](https://www.akimasanishida.com).

[Astro](https://astro.build/) と Tailwind CSS で作った静的サイトを、Cloudflare Workers の静的アセット配信で公開しています。

## 必要なもの

- Node.js 22.23 以上（24 を推奨）
- pnpm（バージョンは `package.json` の `packageManager` で固定）

## 開発

```bash
pnpm install  # 依存パッケージを入れる
pnpm dev      # 開発サーバーを起動する（http://localhost:4321）
```

開発サーバーは裏で常駐します。止めるときは `pnpm astro dev stop` を実行します。

## チェック

```bash
pnpm lint   # ESLint（.astro と .ts）
pnpm check  # astro check による型チェック
```

CI（`.github/workflows/check.yml`）では lint、型チェック、ビルドを実行します。

## ビルドとプレビュー

```bash
pnpm build    # dist/ に書き出す
pnpm preview  # wrangler dev で dist/ を本番と同じ方式で配信する
```

`build.format: "file"` にしているので、`/career` は `career.html` として書き出されます。存在しないパスには `404.html` を返します（`wrangler.jsonc` の `not_found_handling`）。

## デプロイ

```bash
pnpm build
pnpm deploy  # wrangler deploy
```

配信先は `wrangler.jsonc` の custom domain（`www.akimasanishida.com`）です。

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| `src/pages/` | 各ページ（ファイルがそのまま URL になる） |
| `src/layouts/` | 共通レイアウト（`<head>` のメタデータ、ナビ、フッター） |
| `src/components/` | 共通コンポーネント |
| `src/data/` | ソフトウェアと 3D 作品の一覧 |
| `src/styles/` | グローバル CSS と Tailwind の設定 |
| `src/scripts/` | スクロールでのフェードインを行うスクリプト |
| `src/assets/` | ビルド時に AVIF / WebP へ変換・リサイズする画像 |
| `public/` | OGP 画像、favicon、SVG アイコン、`robots.txt` などそのまま配信するファイル |

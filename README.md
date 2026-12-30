# 53ningen.com

個人ブログ [53ningen.com](https://53ningen.com/)(ゴミ人間.com)のリポジトリです。記事は 1 本 1 ファイルの Markdown で、[Astro](https://astro.build/) で静的サイトにして GitHub Pages に置きます。

Next.js、Prisma、TiDB、Auth0 で動いていた版は、`legacy-nextjs` のタグに残してあります。

```mermaid
flowchart LR
  MD["app/src/content/<br>記事と docs の Markdown"] --> AS["Astro でビルド<br>(コンテナの中)"]
  AS --> GP["GitHub Pages"]
  GP --> S["53ningen.com"]
```

## フォルダー

- `app/`: サイトのソース
  - `src/content/posts/`: 記事(`<slug>.md`)
  - `src/content/docs/`: docs(`/docs/<パス>` に出る)
  - `src/data/tags.json`、`src/data/categories.json`: タグとカテゴリの番号と名前の対応表
  - `src/markdown/`: 独自の書き方(Mermaid、ツイートの埋め込み、画像の置き場所)のプラグイン
  - `scripts/`: 書き出しと確かめのスクリプト
- `compose.yaml`、`Dockerfile`、`npmrc`: npm をコンテナの中で動かすための設定

## 使い方

npm は Mac で直接動かさず、コンテナの中で動かします。

```bash
docker compose run --rm npm ci
```

```bash
docker compose run --rm build
```

```bash
docker compose up dev
```

`docker compose up dev` で、書きながら `http://127.0.0.1:3100/` で見られます。

## タグとカテゴリ

URL は番号(`/tags/1`、`/categories/2`)です。新しいタグを使うときは、`app/src/data/tags.json` に、いちばん大きい番号の次で足します。対応表に無いタグが記事にあると、ビルドが止まります。

## データベースからの書き出し

Next.js 版のデータベース(TiDB)から、公開中の記事と docs を書き出すスクリプトです。下書きと非公開の記事は書き出しません。接続情報は Mac の `~/.config/53ningen-com/db.env` にあり、リポジトリには入れません。

```bash
set -a; . ~/.config/53ningen-com/db.env; set +a; docker compose run --rm -e DATABASE_URL npm run export
```

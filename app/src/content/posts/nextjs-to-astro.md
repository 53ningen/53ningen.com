---
title: "Next.js から Astro への移行"
date: "2026-12-31T03:00:00+09:00"
category: "Programming"
tags: ["Astro", "Next.js", "WordPress"]
description: "53ningen.com を Next.js + TiDB から Astro + GitHub Pages の静的サイトに移行した際のメモ"
---
- 2021 年に [WordPress から Next.js への移行](/wp-to-nextjs) という記事を書きましたが、このたび Next.js もやめて Astro に移行しました
- ざっくりとした変遷は以下のとおり
  - 2012 年ごろ〜: WordPress（さくら VPS → AWS）
  - 2021 年〜: Next.js の SSG、記事は GitHub リポジトリに置いた Markdown
  - 2023 年〜: Next.js + Amplify、ブラウザから記事を書ける管理画面つき
  - 2025 年〜: Next.js（Vercel）+ Prisma + TiDB + Auth0、管理画面も作り直し
  - 2026 年の大晦日〜: Astro + GitHub Pages、記事は GitHub リポジトリに置いた Markdown
- この記事では移行の流れについて簡単にメモしておきます（半分自分向け）

## そもそもなぜ Next.js をやめたのか

- Next.js の脆弱性が多数発見されている
- 認証をつけたとしても、管理画面をインターネットに晒しておくこと自体がリスク

2021 年の記事の「今後の展望と感想」には以下のように書いていました。

> GitHub リポジトリに記事本文も配置しているのやめたいけど、かといって DynamoDB とかに置くのも大袈裟な気がしてきた？

> 記事作成/管理画面的な厨二病ページを作りたい（勉強も兼ねて）

その後、記事をデータベースに移して管理画面も作りましたが、今回の移行でどちらも使わない構成になりました。

## 移行の方針

- 記事と docs はそのままお引越しする
- 記事の URL は変えない。タグとカテゴリの URL も `/tags/1` のような番号のままにする
- データベース、認証、サーバーを持たない
- main に push したら公開される
- 画像はいまの置き場所から動かさない

## 移行作業

[GitHub リポジトリはこちら](https://github.com/53ningen/53ningen.com)

ちなみに今回の作業は、コードを書くところから DNS の切り替えまで、かなりの部分を Claude にやってもらっています。

### 記事の書き出し

TiDB から記事を取り出し、front matter をつけて Markdown に書き出す Node.js スクリプトを用意しました。記事 362 本と docs 44 本が 1 本 1 ファイルになりました。

本文はもともと Markdown で保存していたので変換は不要。気をつけるところは、DATETIME が UTC で入っているので日本時間に直すことくらいです。

タグとカテゴリは、番号と名前の対応表を JSON で書き出しておきます。URL に番号を使っているので、これがないと `/tags/1` が何のタグなのかわからなくなります。

### Astro の設定

`/<slug>` という URL をそのまま使うため、`<slug>/index.html` ではなく `<slug>.html` の形で書き出します。

```js
export default defineConfig({
  site: 'https://53ningen.com',
  trailingSlash: 'never',
  build: { format: 'file' },
})
```

Markdown まわりで設定したのは以下のようなあたり

- `smartypants: false`: デフォルトでは引用符や `...` が別の文字に置き換えられるので、書いたとおりに出すようにする
- [remark-cjk-friendly](https://github.com/tats-u/markdown-cjk-friendly): `**「強調」**です` のような日本語にくっついた `**` が、CommonMark の決まりでは強調にならないことがある。これを直してくれるプラグイン
- 数式は引き続き remark-math と rehype-katex
- 検索は [Pagefind](https://pagefind.app/)。ビルド時に索引を作り、ブラウザ側だけで検索できるのでサーバーがいらない

### GitHub Pages へのデプロイ

GitHub Actions でビルドし、`actions/upload-pages-artifact` と `actions/deploy-pages` で公開するだけです。ビルドは手元と同じコンテナの中で行います。

### DNS 切り替え

- GitHub でドメインの所有確認をする（Route 53 に TXT レコードを追加）
- GitHub Pages に独自ドメインを設定する
- Route 53 の A と AAAA レコードを GitHub Pages に向ける
- 証明書が発行されるのを待つ
- Enforce HTTPS を有効にする

注意点として、証明書は DNS を向けたあとに発行されるので、それまでの間は https で開くと警告が出ます。今回は 10 分くらいで発行されました。GitHub の案内では最長 24 時間かかることもあるとのことなので、止められないサイトでは別の手を考えたほうがよさそう。

切り替え後は、記事、docs、タグ、カテゴリ、ページ送りの URL 932 件がすべて開けることをスクリプトで確認しました。

## 移行してから見つかった不具合

### 末尾の / で無限リダイレクト

`<slug>.html` の形で書き出していると、GitHub Pages では `/<slug>` は開けますが `/<slug>/` は 404 になります。WordPress のころの URL は末尾に `/` がついていたので、対応が必要です。

GitHub Pages ではサーバー側のリダイレクトを設定できないので、404 ページに `/` を外した URL へ移動するスクリプトを入れました。

```js
if (/.\/+$/.test(location.pathname)) {
  const path = '/' + location.pathname.replace(/^\/+|\/+$/g, '')
  if (path !== '/') location.replace(path + location.search + location.hash)
}
```

ただしこのままだと、`/docs/読書メモ/` のようにフォルダだけがあってページがない URL を開いたときに無限ループします。

1. `/docs/読書メモ/` は 404 なので、スクリプトが `/docs/読書メモ` に移動させる
2. GitHub Pages がフォルダとみなして `/docs/読書メモ/` に 301 でリダイレクトする
3. 1 に戻る

そのため、リダイレクトなしで開けるとわかったときだけ移動するようにしました。

```js
if (path !== '/') {
  fetch(path, { method: 'HEAD', redirect: 'manual' })
    .then((res) => {
      if (res.ok) location.replace(path + location.search + location.hash)
    })
    .catch(() => {})
}
```

### RSS のリンクにも末尾の / がつく

`@astrojs/rss` はデフォルトで記事のリンクの末尾に `/` をつけます。つまり RSS から記事を開くと、いったん 404 ページを経由する状態になっていました。`trailingSlash: false` を指定すれば OK。

### トップページの canonical が /index になる

`build.format: 'file'` のとき、ビルド中の `Astro.url.pathname` は `/index.html` や `/tags.html` といった形になります。ここから `.html` だけを外して canonical を作っていたので、トップページが `https://53ningen.com/index` になっていました。

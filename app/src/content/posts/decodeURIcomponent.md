---
title: "decodeURI と decodeURIComponent の違い"
date: "2025-01-03T19:22:42+09:00"
updated: "2025-01-04T06:16:32+09:00"
category: "Programming"
tags: ["JavaScript"]
description: "長年適当に使ってた decodeURI と decodeURIComponent の違いが気になったので調べておいた"
---
正直今まで decodeURI と decodeURIComponent のどちらを選んでも困る経験がなかったので人間として最悪ですがずっと適当に使っていました。正月でヒマなので調べました。


- リファレンス
  - [decodeURIComponent](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)
  - [decodeURI](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/decodeURI)

# 結論

先に結論だけまとめると関数名のとおり以下のような使い分けとなる

- URL全体をエンコード/デコードするとき: encodeURI/decodeURI
- パス・クエリパラメータをエンコード/デコードするとき: encodeURIComponent/decodeURIComponent


# 挙動の違い

encodeURIComponent で URI 全体をエンコードすると URI の形式を破壊してしまう。ただそれだけ。

```
> encodeURIComponent("http://example.com")
'http%3A%2F%2Fexample.com'

> encodeURI("http://example.com")
'http://example.com'
```

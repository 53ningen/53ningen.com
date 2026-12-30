---
title: "プルリクエストを便利に取得できるアレ"
date: "2016-02-12T21:19:59+09:00"
updated: "2024-12-31T02:54:37+09:00"
category: "Programming"
tags: ["ポエム"]
---
```
vim ~/.gitconfig

# [alias]に以下を突っ込む
  pr = "!sh -c 'git fetch $1 pull/$2/head & git co FETCH_HEAD
' -"

git pr {:remoteの名前} {:PRのid(#xxx)}

```

---
title: "Tailwind チートシート"
date: "2024-02-19T05:37:32+09:00"
updated: "2024-12-31T02:53:29+09:00"
category: "Programming"
tags: ["tailwind"]
description: "よく使う Tailwind の記述についての個人的なメモ"
---
see also: [Tailwind CSS Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)

# レイアウト
## Grid
## レスポンシブなグリッドレイアウト

```ts
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
  <div>item 1</div>
  <div>item 2</div>
  <div>item 3</div>
  <div>item 4</div>
  <div>item 5</div>
</div>
```

## Stack
### 基本的な記述

```ts
<div className="grid gap-2">
  <div>item 1</div>
  <div>item 2</div>
</div>
```

---
title: "sleep in JavaScript"
date: "2018-11-01T15:58:29+09:00"
category: "Programming"
tags: ["JavaScript"]
---
稀によく使うのでメモ

```
const sleep = ms => new Promise(res => setTimeout(res, ms));
const do_sleep = async _ => {
  await sleep(1000);
}
```

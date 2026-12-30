---
title: "class縛り"
date: "2016-03-08T03:32:36+09:00"
category: "Programming"
tags: ["Swift"]
---
```
protocol Fuga: class {}
// struct Aho: Fuga {} => Error
class Aho: Fuga {}

```

という感じで class で縛れる。struct では縛れない。
